
import React, {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import type { CSSProperties } from "react";
import type { WorkProject } from "../../data/siteImages";

type WorkSectionProps = {
  projects: WorkProject[];
};

const filters = [
  { label: "All", value: "all" },
  { label: "Branding", value: "branding" },
  { label: "Campaigns", value: "campaigns" },
  { label: "Editorial", value: "editorial" },
  { label: "Product", value: "product" },
  { label: "Social", value: "social" },
  { label: "Spaces", value: "spaces" },
];

const INITIAL_VISIBLE = 10;
const LOAD_MORE = 10;

/* Select at least one project from each category,
   then fill the remaining slots up to 10. */

const getBalancedProjects = (projects: WorkProject[]) => {
  const selected: WorkProject[] = [];
  const selectedIds = new Set<WorkProject["id"]>();

  // First: select one project from every category.
  filters
    .filter((filter) => filter.value !== "all")
    .forEach((filter) => {
      const project = projects.find(
        (item) => item.category === filter.value
      );

      if (project && !selectedIds.has(project.id)) {
        selected.push(project);
        selectedIds.add(project.id);
      }
    });

  // Then: fill remaining slots in original project order.
  projects.forEach((project) => {
    if (selected.length >= INITIAL_VISIBLE) return;

    if (!selectedIds.has(project.id)) {
      selected.push(project);
      selectedIds.add(project.id);
    }
  });

  // Keep all remaining projects available for Explore More.
  const remaining = projects.filter(
    (project) => !selectedIds.has(project.id)
  );

  return [...selected, ...remaining];
};

/* Individual animated project card */

type WorkCardProps = {
  project: WorkProject;
  index: number;
};

const WorkCard = memo(function WorkCard({
  project,
  index,
}: WorkCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);

  const [isVisible, setIsVisible] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Reveal card when it enters the viewport.
  useEffect(() => {
    const element = cardRef.current;

    if (!element) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px 80px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <button
      ref={cardRef}
      type="button"
      className={`wc work-card ${project.size || ""} ${
        isVisible ? "is-visible" : ""
      }`}
      data-c={project.category}
      data-p={project.image.src}
      data-t={project.title}
      aria-label={`View ${project.title}`}
      style={
        {
          "--card-index": index,
        } as CSSProperties
      }
    >
      {/* Image loading background */}
      <span
        className={`work-image-placeholder ${
          imageLoaded ? "is-loaded" : ""
        }`}
        aria-hidden="true"
      />

      {/* Project image */}
      {!imageError && (
        <img
          className={`work-card-image ${
            imageLoaded ? "image-loaded" : ""
          }`}
          src={project.image.src}
          alt={project.image.alt}
          loading={index < 4 ? "eager" : "lazy"}
          fetchPriority={index === 0 ? "high" : "auto"}
          decoding="async"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
        />
      )}

      {/* Graceful image fallback */}
      {imageError && (
        <span
          className="work-image-fallback"
          aria-label="Project image unavailable"
        >
          <span>{project.title}</span>
        </span>
      )}

      {/* Dark image overlay */}
      <span
        className="work-card-shade"
        aria-hidden="true"
      />

      {/* Project information */}
      <span className="cap">
        <span className="work-card-copy">
          <b>{project.title}</b>
          <small>{project.label}</small>
        </span>

        <span
          className="work-card-open"
          aria-hidden="true"
        >
          ↗
        </span>
      </span>

      {/* Hover interaction */}
      <span
        className="work-card-hover-indicator"
        aria-hidden="true"
      >
        Explore Project <span>↗</span>
      </span>
    </button>
  );
});

/* Main Work Section */

const WorkSection = memo(function WorkSection({
  projects,
}: WorkSectionProps) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  // Apply balanced selection only to the All filter.
  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") {
      return getBalancedProjects(projects);
    }

    return projects.filter(
      (project) => project.category === activeFilter
    );
  }, [projects, activeFilter]);

  // Projects currently visible in the gallery.
  const visibleProjects = useMemo(
    () => filteredProjects.slice(0, visibleCount),
    [filteredProjects, visibleCount]
  );

  // Change category and reset pagination.
  const handleFilterChange = useCallback((value: string) => {
    setActiveFilter(value);
    setVisibleCount(INITIAL_VISIBLE);
  }, []);

  // Load the next 10 projects.
  const handleLoadMore = useCallback(() => {
    setVisibleCount((current) =>
      Math.min(current + LOAD_MORE, filteredProjects.length)
    );
  }, [filteredProjects.length]);

  const hasMore = visibleProjects.length < filteredProjects.length;

  return (
    <section id="work" className="work-section">
      <div className="wrap">

        {/* Heading */}
        <div className="work-heading">
          <div className="work-heading-main">
            <span className="eb rv">
              Creative Directions
            </span>

            <h2
              className="rv"
              style={
                {
                  "--d": "0.1s",
                  marginTop: "16px",
                } as CSSProperties
              }
            >
              Ideas, aesthetics
              <br />
              and <em>visual</em> worlds.
            </h2>
          </div>

          <p
            className="work-intro rv"
            style={{ "--d": "0.2s" } as CSSProperties}
          >
            A curated selection of concepts, campaigns and
            visual explorations that inspire our work.
          </p>
        </div>

        {/* Filters */}
        <div className="work-filter-bar rv">
          <div
            className="work-filters"
            role="group"
            aria-label="Filter projects"
          >
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                className={
                  activeFilter === filter.value ? "active" : ""
                }
                aria-pressed={activeFilter === filter.value}
                onClick={() => handleFilterChange(filter.value)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <span className="work-count" aria-live="polite">
            {String(filteredProjects.length).padStart(2, "0")} PROJECTS
          </span>
        </div>

        {/* Gallery */}
        <div className="work-gallery" aria-live="polite">
          {visibleProjects.map((project, index) => (
            <WorkCard
              key={`${activeFilter}-${project.id}`}
              project={project}
              index={index}
            />
          ))}
        </div>

        {/* Load More */}
        {hasMore && (
          <div className="work-load-more">
            <button
              type="button"
              onClick={handleLoadMore}
            >
              <span>Explore more projects</span>

              <span
                className="load-more-arrow"
                aria-hidden="true"
              >
                ↓
              </span>
            </button>

            <span className="load-more-count">
              Showing {visibleProjects.length} of {filteredProjects.length}
            </span>
          </div>
        )}

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <div className="work-empty">
            No projects found in this category.
          </div>
        )}

      </div>
    </section>
  );
});

export default WorkSection;
