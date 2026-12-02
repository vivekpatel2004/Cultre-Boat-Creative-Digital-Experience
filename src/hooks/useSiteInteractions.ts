import { useEffect } from "react";
import { getWrappedSlideIndex } from "../features/hero/hero.logic";
import { matchesWorkCategory } from "../features/work/work.logic";
import { getNextTheme, isThemeMode } from "../features/theme/theme.logic";
import { buildContactMailto, validateContactMessage } from "../features/contact/contact.logic";

/** Owns the interactions shared by the independently editable page sections. */
export function useSiteInteractions() {
  useEffect(() => {
    const $ = <T extends Element = HTMLElement>(
      selector: string,
      root: ParentNode = document,
    ) => root.querySelector<T>(selector);
    const $$ = <T extends Element = HTMLElement>(
      selector: string,
      root: ParentNode = document,
    ) => Array.from(root.querySelectorAll<T>(selector));
    const root = document.documentElement;
    const header = $("#hd");
    const sheet = $("#sh");
    const menuButton = $("#bg");
    const overlay = $("#cv");
    const progress = $("#pg");
    const topButton = $("#tp");
    const hero = $("#hero");
    const lightbox = $("#lb");
    let currentPage = "home";
    let pendingSection: string | null = null;
    let slideIndex = 0;
    let visibleWork: HTMLElement[] = [];
    let lightboxIndex = 0;
    let dragged = false;
    let dragStartX = 0;
    let dragStartScroll = 0;
    let movedDuringDrag = false;
    let touchStartX = 0;

    const setMenu = (open: boolean) => {
      sheet?.classList.toggle("on", open);
      menuButton?.classList.toggle("x", open);
      menuButton?.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    };

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (isIntersecting) {
            target.classList.add("in");
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.12 },
    );

    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          const el = target as HTMLElement;
          if (el.dataset.counted === "true") return;
          el.dataset.counted = "true";
          const total = Number(el.dataset.n || 0);
          const start = performance.now();
          const frame = (now: number) => {
            const p = Math.min((now - start) / 1600, 1);
            el.textContent = `${Math.round(total * (1 - Math.pow(1 - p, 4)))}${p >= 1 ? "+" : ""}`;
            if (p < 1) requestAnimationFrame(frame);
          };
          requestAnimationFrame(frame);
          observer.unobserve(el);
        });
      },
      { threshold: 0.6 },
    );

    const observePage = (page: HTMLElement | null) => {
      if (!page) return;
      $$(".rv", page).forEach((el) => {
        el.classList.remove("in");
        revealObserver.observe(el);
      });
      $$("[data-n]", page).forEach((el) => {
        (el as HTMLElement).dataset.counted = "false";
        el.textContent = "0";
        counterObserver.observe(el);
      });
    };

    const route = () => {
      currentPage = location.hash === "#about" ? "about" : "home";
      $$(".page").forEach((page) =>
        page.classList.toggle("on", page.id === currentPage),
      );
      $$<HTMLElement>("[data-nav]").forEach((link) =>
        link.classList.toggle("cur", link.dataset.nav === currentPage),
      );
      setMenu(false);
      observePage($("#" + currentPage));
      const target = pendingSection ? $("#" + pendingSection) : null;
      pendingSection = null;
      window.setTimeout(
        () => target?.scrollIntoView({ behavior: "smooth" }),
        target ? 80 : 0,
      );
      if (!target) window.scrollTo(0, 0);
      window.setTimeout(onScroll, 60);
    };

    const onScroll = () => {
      const max = root.scrollHeight - window.innerHeight;
      if (progress)
        (progress as HTMLElement).style.transform =
          `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      topButton?.classList.toggle("show", window.scrollY > 700);
      header?.classList.toggle("solid", window.scrollY > 60);
      const processSteps = $$(".s");
      let last = 0;
      processSteps.forEach((step) => {
        const top = step.getBoundingClientRect().top;
        step.classList.toggle("on", top < window.innerHeight * 0.6);
        if (top < window.innerHeight * 0.6)
          last = (step as HTMLElement).offsetTop + 14;
      });
      const fill = $("#fl") as HTMLElement | null;
      if (fill) fill.style.height = `${last}px`;
      const aboutWords = $("#wd");
      const parallax = $("#par") as HTMLElement | null;
      if (currentPage === "about" && aboutWords && parallax) {
        const rect = aboutWords.getBoundingClientRect();
        const amount = Math.max(
          0,
          Math.min(
            1,
            (window.innerHeight * 0.85 - rect.top) /
              (rect.height + window.innerHeight * 0.25),
          ),
        );
        $$("span", aboutWords).forEach((word, i, words) =>
          word.classList.toggle("on", i / words.length < amount * 1.05),
        );
        parallax.style.transform = `translateY(${Math.max(-40, Math.min(40, (parallax.getBoundingClientRect().top - window.innerHeight / 3) * -0.05))}px)`;
      }
    };

    const setSlide = (next: number) => {
      const slides = $$(".sl", hero || document);
      const texts = $$(".st", hero || document);
      const thumbs = $$(".th", hero || document);
      if (!slides.length) return;

      slideIndex = getWrappedSlideIndex(next, slides.length);

      // Remove active classes first so the CSS animations restart on every slide.
      slides.forEach((el) => el.classList.remove("on"));
      texts.forEach((el) => el.classList.remove("on"));
      thumbs.forEach((el) => el.classList.remove("on"));

      // Force a layout pass before activating the next slide.
      if (hero) void (hero as HTMLElement).offsetWidth;

      slides[slideIndex].classList.add("on");
      texts[slideIndex]?.classList.add("on");
      thumbs[slideIndex]?.classList.add("on");

      const counter = $("#ci");
      if (counter) counter.textContent = `0${slideIndex + 1}`;
    };

    const workTrack = $("#trk") as HTMLElement | null;
    const workCards = $$(".wc", workTrack || document) as HTMLElement[];
    visibleWork = workCards;
    const updateWorkProgress = () => {
      if (!workTrack) return;
      const max = workTrack.scrollWidth - workTrack.clientWidth;
      const fill = $("#wpi") as HTMLElement | null;
      if (fill)
        fill.style.width = `${20 + (max > 0 ? workTrack.scrollLeft / max : 0) * 80}%`;
    };
   
const showLightbox = (index: number) => {
  if (!visibleWork.length || !lightbox) return;

  lightboxIndex = (index + visibleWork.length) % visibleWork.length;

  const card = visibleWork[lightboxIndex];
  const image = $("#lbi") as HTMLElement | null;
  const title = $("#lbt");

  if (image) {
    const imageSrc = card.dataset.p || "";

    image.style.backgroundImage = imageSrc
      ? `url("${imageSrc}")`
      : "none";

    image.style.backgroundSize = "contain";
    image.style.backgroundPosition = "center";
    image.style.backgroundRepeat = "no-repeat";
  }

  if (title) {
    title.textContent = card.dataset.t || "";
  }
};

    const closeLightbox = () => {
      lightbox?.classList.remove("on");
      document.body.style.overflow = "";
    };

    const onClick = (event: Event) => {
      const target = event.target as HTMLElement;
      const menuToggle = target.closest("#bg");
      if (menuToggle) {
        setMenu(!sheet?.classList.contains("on"));
        return;
      }
      if (target.closest("#tp")) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const nav = target.closest<HTMLAnchorElement>("a[data-s]");
      if (nav) {
        const id = nav.dataset.s;

        if (!id) return;

        // Keep section navigation on the Home page. From About, first
        // switch to Home and let route() scroll to the requested section.
        event.preventDefault();
        setMenu(false);

        if (currentPage !== "home") {
          pendingSection = id;
          if (location.hash !== "#home") {
            location.hash = "#home";
          } else {
            route();
          }
          return;
        }

        const section = $("#" + id);
        if (section) {
          section.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }
      const thumb = target.closest<HTMLElement>(".th");
      if (thumb) {
        setSlide($$<HTMLElement>(".th", hero || document).indexOf(thumb));
        return;
      }
      if (target.closest("#hp")) {
        setSlide(slideIndex - 1);
        return;
      }
      if (target.closest("#hn")) {
        setSlide(slideIndex + 1);
        return;
      }
      const service = target.closest<HTMLElement>(".p");
      if (service) {
        $$(".p").forEach((card) => {
          card.classList.toggle("on", card === service);
          card.setAttribute("aria-expanded", String(card === service));
        });
        return;
      }
      const filter = target.closest<HTMLButtonElement>(".fc button");
      if (filter) {
        $$(".fc button").forEach((b) => b.classList.toggle("on", b === filter));
        workCards.forEach((card) =>
          card.classList.toggle(
            "off",
            !matchesWorkCategory(card.dataset.c, filter.dataset.c),
          ),
        );
        visibleWork = workCards.filter(
          (card) => !card.classList.contains("off"),
        );
        if (workTrack) workTrack.scrollLeft = 0;
        updateWorkProgress();
        return;
      }
      if (target.closest("#wl")) {
        workTrack?.scrollBy({
          left: -((workCards[0]?.offsetWidth || 300) + 16),
          behavior: "smooth",
        });
        return;
      }
      if (target.closest("#wr")) {
        workTrack?.scrollBy({
          left: (workCards[0]?.offsetWidth || 300) + 16,
          behavior: "smooth",
        });
        return;
      }
      const work = target.closest<HTMLElement>(".wc");
      if (work) {
        if (movedDuringDrag) {
          movedDuringDrag = false;
          return;
        }
        visibleWork = workCards.filter(
          (card) => !card.classList.contains("off"),
        );
        showLightbox(visibleWork.indexOf(work));
        lightbox?.classList.add("on");
        document.body.style.overflow = "hidden";
        $("#lbx")?.focus();
        return;
      }
      if (target.closest("#lbx")) {
        closeLightbox();
        return;
      }
      if (target.closest("#lbp")) {
        showLightbox(lightboxIndex - 1);
        return;
      }
      if (target.closest("#lbn")) {
        showLightbox(lightboxIndex + 1);
        return;
      }
      const interest = target.closest(".ints button");
      if (interest) interest.classList.toggle("on");
    };

    const onSubmit = (event: Event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement) || form.id !== "cf") return;
      event.preventDefault();
      const name = $("#fn", form) as HTMLInputElement | null;
      const email = $("#fe", form) as HTMLInputElement | null;
      const message = $("#fm", form) as HTMLTextAreaElement | null;
      const validation = validateContactMessage({
        name: name?.value || "",
        email: email?.value || "",
        message: message?.value || "",
        interests: [],
      });
      const validName = !!name && validation.name;
      const validEmail = !!email && validation.email;
      const validMessage = !!message && validation.message;
      name?.parentElement?.classList.toggle("bad", !validName);
      email?.parentElement?.classList.toggle("bad", !validEmail);
      message?.parentElement?.classList.toggle("bad", !validMessage);
      if (!validName || !validEmail || !validMessage) return;
      const interests =
        $$(".ints .on", form)
          .map((el) => el.textContent?.trim())
          .filter(Boolean)
          .join(", ") || "Not specified";
      const mailto = buildContactMailto(
        {
          name: name!.value,
          email: email!.value,
          message: message!.value,
          interests: interests === "Not specified" ? [] : interests.split(", "),
        },
        "sanya@cultreboat.com",
      );
      form.classList.add("sent");
      const mailLink = $("#mt") as HTMLAnchorElement | null;
      if (mailLink) mailLink.href = mailto;
      window.location.href = mailto;
    };

    const onPointerDown = (event: PointerEvent) => {
      if (!workTrack || event.pointerType !== "mouse") return;
      dragged = true;
      movedDuringDrag = false;
      dragStartX = event.clientX;
      dragStartScroll = workTrack.scrollLeft;
      workTrack.classList.add("dg");
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!dragged || !workTrack) return;
      const delta = event.clientX - dragStartX;
      if (Math.abs(delta) > 5) movedDuringDrag = true;
      workTrack.scrollLeft = dragStartScroll - delta;
    };
    const onPointerUp = () => {
      dragged = false;
      workTrack?.classList.remove("dg");
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (lightbox?.classList.contains("on")) {
        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowLeft") showLightbox(lightboxIndex - 1);
        if (event.key === "ArrowRight") showLightbox(lightboxIndex + 1);
      } else if (
        currentPage === "home" &&
        !/INPUT|TEXTAREA/.test(
          (document.activeElement as HTMLElement)?.tagName || "",
        )
      ) {
        if (event.key === "ArrowLeft" && window.scrollY < window.innerHeight)
          setSlide(slideIndex - 1);
        if (event.key === "ArrowRight" && window.scrollY < window.innerHeight)
          setSlide(slideIndex + 1);
      }
    };
    const onHashChange = () => {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !overlay
      ) {
        route();
        return;
      }
      overlay.className = "cv go";
      window.setTimeout(() => {
        route();
        overlay.className = "cv out";
        window.setTimeout(() => {
          if (overlay) overlay.className = "cv";
        }, 650);
      }, 580);
    };
    const onMouseOver = (event: Event) => {
      const target = event.target as HTMLElement;
      const service = target.closest<HTMLElement>(".p");
      if (
        service &&
        window.matchMedia("(hover:hover) and (min-width:901px)").matches
      ) {
        $$(".p").forEach((card) =>
          card.classList.toggle("on", card === service),
        );
      }
      const crew = target.closest<HTMLElement>("#cr li");
      if (crew) {
        const preview = $("#pv");
        if (preview) {
          preview.classList.add("on");
          if (crew.dataset.p) preview.classList.add(crew.dataset.p);
        }
      }
    };
    const onMouseMove = (event: MouseEvent) => {
      const crew = (event.target as HTMLElement).closest("#cr li");
      const preview = $("#pv") as HTMLElement | null;
      if (crew && preview)
        preview.style.transform = `translate(${event.clientX + 30}px,${event.clientY - 140}px)`;
    };
    const onMouseOut = (event: Event) => {
      const target = event.target as HTMLElement;
      const crew = target.closest<HTMLElement>("#cr li");
      const nextTarget = (event as MouseEvent).relatedTarget as Node | null;
      if (crew && (!nextTarget || !crew.contains(nextTarget)))
        $("#pv")?.classList.remove("on");
    };
    const onAnimationEnd = (event: AnimationEvent) => {
      if (
        (event.target as HTMLElement).closest(".th") &&
        (event.target as HTMLElement).tagName === "I"
      )
        setSlide(slideIndex + 1);
    };
    const onLightboxBackdrop = (event: Event) => {
      if (event.target === lightbox) closeLightbox();
    };
    const onVisibilityChange = () =>
      hero?.classList.toggle("pz", document.hidden);
    const onTouchStart = (event: TouchEvent) => {
      if (hero) touchStartX = event.touches[0]?.clientX || 0;
    };
    const onTouchEnd = (event: TouchEvent) => {
      const delta = (event.changedTouches[0]?.clientX || 0) - touchStartX;
      if (hero && Math.abs(delta) > 50)
        setSlide(slideIndex + (delta < 0 ? 1 : -1));
    };

    // Theme preference is persisted independently from page state.
    try {
      const savedTheme = localStorage.getItem("cb-theme");
      if (savedTheme) root.dataset.theme = savedTheme;
    } catch {
      /* storage may be unavailable */
    }
    const toggleTheme = () => {
      const current =
        root.dataset.theme ||
        (window.matchMedia("(prefers-color-scheme:light)").matches
          ? "light"
          : "dark");
      const normalizedCurrent = isThemeMode(current) ? current : "dark";
      const next = getNextTheme(normalizedCurrent);
      root.dataset.theme = next;
      try {
        localStorage.setItem("cb-theme", next);
      } catch {
        /* storage may be unavailable */
      }
    };
    const themeButton = $("#tg");
    themeButton?.addEventListener("click", toggleTheme);

    document.addEventListener("click", onClick);
    document.addEventListener("submit", onSubmit);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseout", onMouseOut);
    document.addEventListener("animationend", onAnimationEnd);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onHashChange);
    workTrack?.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    document.addEventListener("visibilitychange", onVisibilityChange);
    hero?.addEventListener("touchstart", onTouchStart, { passive: true });
    hero?.addEventListener("touchend", onTouchEnd);
    workTrack?.addEventListener("scroll", updateWorkProgress, {
      passive: true,
    });
    lightbox?.addEventListener("click", onLightboxBackdrop);
    // Always initialize the hero on its first slide after a page load.
    setSlide(0);
    route();
    observePage($("#contact"));
    updateWorkProgress();

    return () => {
      revealObserver.disconnect();
      counterObserver.disconnect();
      document.removeEventListener("click", onClick);
      document.removeEventListener("submit", onSubmit);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseout", onMouseOut);
      document.removeEventListener("animationend", onAnimationEnd);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onHashChange);
      workTrack?.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      hero?.removeEventListener("touchstart", onTouchStart);
      hero?.removeEventListener("touchend", onTouchEnd);
      workTrack?.removeEventListener("scroll", updateWorkProgress);
      themeButton?.removeEventListener("click", toggleTheme);
      lightbox?.removeEventListener("click", onLightboxBackdrop);
    };
  }, []);
}
