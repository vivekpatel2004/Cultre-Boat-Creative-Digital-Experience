export type SiteImage = {
  src: string;
  alt: string;
  loading?: "eager" | "lazy";
  priority?: boolean;
};

export type WorkProject = {
  id: string;
  title: string;
  category:
    | "branding"
    | "campaigns"
    | "editorial"
    | "product"
    | "social"
    | "spaces";
  label: string;
  size: "tall" | "medium" | "small";
  image: SiteImage;
};

const siteImages = {
  settings: {
    workImageRatio: "4 / 5",
    imageQuality: "high",
    lazyLoad: true,
  },

  // HERO SECTION — keep these files in public/assets/
  hero: [
    {
      src: "/assets/embedded-00.jpg",
      alt: "Brand storytelling",
      loading: "eager",
      priority: true,
    },
    {
      src: "/assets/embedded-01.jpg",
      alt: "Creative concept and partnership",
      loading: "lazy",
    },
    {
      src: "/assets/embedded-02.jpg",
      alt: "Production and creative crew",
      loading: "lazy",
    },
  ] satisfies SiteImage[],

  // ABOUT SECTION
  about: {
    src: "/assets/embedded-03.jpg",
    alt: "Cultre Boat creative artwork",
    loading: "lazy",
  } satisfies SiteImage,

  // SERVICES SECTION
  services: {
    design: {
      src: "/assets/embedded-03.jpg",
      alt: "Design and brand identity",
      loading: "lazy",
    },
    pr: {
      src: "/assets/embedded-04.jpg",
      alt: "PR and editorial campaign",
      loading: "lazy",
    },
    social: {
      src: "/assets/embedded-05.jpg",
      alt: "Social media and fashion campaign",
      loading: "lazy",
    },
  } satisfies Record<string, SiteImage>,

  // WORK SECTION — 60 IMAGES, 10 IN EACH CATEGORY FOLDER
  // Keep the paths and filenames in sync with public/assets/work/
  work: [
    {
      id: "branding-01",
      title: "Brand Identity",
      category: "branding",
      label: "Branding",
      size: "tall",
      image: {
        src: "/assets/work/branding/branding-01.jpg",
        alt: "Branding \u2014 Brand Identity",
        loading: "lazy",
      },
    },
    {
      id: "branding-02",
      title: "Visual Language",
      category: "branding",
      label: "Branding",
      size: "medium",
      image: {
        src: "/assets/work/branding/branding-02.jpg",
        alt: "Branding \u2014 Visual Language",
        loading: "lazy",
      },
    },
    {
      id: "branding-03",
      title: "Signature Mark",
      category: "branding",
      label: "Branding",
      size: "small",
      image: {
        src: "/assets/work/branding/branding-03.jpg",
        alt: "Branding \u2014 Signature Mark",
        loading: "lazy",
      },
    },
    {
      id: "branding-04",
      title: "Packaging Study",
      category: "branding",
      label: "Branding",
      size: "medium",
      image: {
        src: "/assets/work/branding/branding-04.jpg",
        alt: "Branding \u2014 Packaging Study",
        loading: "lazy",
      },
    },
    {
      id: "branding-05",
      title: "Studio Identity",
      category: "branding",
      label: "Branding",
      size: "tall",
      image: {
        src: "/assets/work/branding/branding-05.jpg",
        alt: "Branding \u2014 Studio Identity",
        loading: "lazy",
      },
    },
    {
      id: "branding-06",
      title: "Brand Materials",
      category: "branding",
      label: "Branding",
      size: "small",
      image: {
        src: "/assets/work/branding/branding-06.jpg",
        alt: "Branding \u2014 Brand Materials",
        loading: "lazy",
      },
    },
    {
      id: "branding-07",
      title: "Botanical Identity",
      category: "branding",
      label: "Branding",
      size: "medium",
      image: {
        src: "/assets/work/branding/branding-07.jpg",
        alt: "Branding \u2014 Botanical Identity",
        loading: "lazy",
      },
    },
    {
      id: "branding-08",
      title: "Luxury Branding",
      category: "branding",
      label: "Branding",
      size: "tall",
      image: {
        src: "/assets/work/branding/branding-08.jpg",
        alt: "Branding \u2014 Luxury Branding",
        loading: "lazy",
      },
    },
    {
      id: "branding-09",
      title: "Minimal Forms",
      category: "branding",
      label: "Branding",
      size: "medium",
      image: {
        src: "/assets/work/branding/branding-09.jpg",
        alt: "Branding \u2014 Minimal Forms",
        loading: "lazy",
      },
    },
    {
      id: "branding-10",
      title: "Brand Details",
      category: "branding",
      label: "Branding",
      size: "small",
      image: {
        src: "/assets/work/branding/branding-10.jpg",
        alt: "Branding \u2014 Brand Details",
        loading: "lazy",
      },
    },
    {
      id: "campaigns-01",
      title: "Campaign Light",
      category: "campaigns",
      label: "Campaigns",
      size: "tall",
      image: {
        src: "/assets/work/campaigns/campaigns-01.jpg",
        alt: "Campaigns \u2014 Campaign Light",
        loading: "lazy",
      },
    },
    {
      id: "campaigns-02",
      title: "Motion Story",
      category: "campaigns",
      label: "Campaigns",
      size: "medium",
      image: {
        src: "/assets/work/campaigns/campaigns-02.jpg",
        alt: "Campaigns \u2014 Motion Story",
        loading: "lazy",
      },
    },
    {
      id: "campaigns-03",
      title: "Seasonal Campaign",
      category: "campaigns",
      label: "Campaigns",
      size: "small",
      image: {
        src: "/assets/work/campaigns/campaigns-03.jpg",
        alt: "Campaigns \u2014 Seasonal Campaign",
        loading: "lazy",
      },
    },
    {
      id: "campaigns-04",
      title: "Color Study",
      category: "campaigns",
      label: "Campaigns",
      size: "medium",
      image: {
        src: "/assets/work/campaigns/campaigns-04.jpg",
        alt: "Campaigns \u2014 Color Study",
        loading: "lazy",
      },
    },
    {
      id: "campaigns-05",
      title: "Campaign Portrait",
      category: "campaigns",
      label: "Campaigns",
      size: "tall",
      image: {
        src: "/assets/work/campaigns/campaigns-05.jpg",
        alt: "Campaigns \u2014 Campaign Portrait",
        loading: "lazy",
      },
    },
    {
      id: "campaigns-06",
      title: "Creative Launch",
      category: "campaigns",
      label: "Campaigns",
      size: "small",
      image: {
        src: "/assets/work/campaigns/campaigns-06.jpg",
        alt: "Campaigns \u2014 Creative Launch",
        loading: "lazy",
      },
    },
    {
      id: "campaigns-07",
      title: "Visual Campaign",
      category: "campaigns",
      label: "Campaigns",
      size: "medium",
      image: {
        src: "/assets/work/campaigns/campaigns-07.jpg",
        alt: "Campaigns \u2014 Visual Campaign",
        loading: "lazy",
      },
    },
    {
      id: "campaigns-08",
      title: "Editorial Campaign",
      category: "campaigns",
      label: "Campaigns",
      size: "tall",
      image: {
        src: "/assets/work/campaigns/campaigns-08.jpg",
        alt: "Campaigns \u2014 Editorial Campaign",
        loading: "lazy",
      },
    },
    {
      id: "campaigns-09",
      title: "Campaign Mood",
      category: "campaigns",
      label: "Campaigns",
      size: "medium",
      image: {
        src: "/assets/work/campaigns/campaigns-09.jpg",
        alt: "Campaigns \u2014 Campaign Mood",
        loading: "lazy",
      },
    },
    {
      id: "campaigns-10",
      title: "Brand Film",
      category: "campaigns",
      label: "Campaigns",
      size: "small",
      image: {
        src: "/assets/work/campaigns/campaigns-10.jpg",
        alt: "Campaigns \u2014 Brand Film",
        loading: "lazy",
      },
    },
    {
      id: "editorial-01",
      title: "Editorial Portrait",
      category: "editorial",
      label: "Editorial",
      size: "tall",
      image: {
        src: "/assets/work/editorial/editorial-01.jpg",
        alt: "Editorial \u2014 Editorial Portrait",
        loading: "lazy",
      },
    },
    {
      id: "editorial-02",
      title: "Culture Journal",
      category: "editorial",
      label: "Editorial",
      size: "medium",
      image: {
        src: "/assets/work/editorial/editorial-02.jpg",
        alt: "Editorial \u2014 Culture Journal",
        loading: "lazy",
      },
    },
    {
      id: "editorial-03",
      title: "Fashion Story",
      category: "editorial",
      label: "Editorial",
      size: "small",
      image: {
        src: "/assets/work/editorial/editorial-03.jpg",
        alt: "Editorial \u2014 Fashion Story",
        loading: "lazy",
      },
    },
    {
      id: "editorial-04",
      title: "Quiet Moments",
      category: "editorial",
      label: "Editorial",
      size: "medium",
      image: {
        src: "/assets/work/editorial/editorial-04.jpg",
        alt: "Editorial \u2014 Quiet Moments",
        loading: "lazy",
      },
    },
    {
      id: "editorial-05",
      title: "Modern Muse",
      category: "editorial",
      label: "Editorial",
      size: "tall",
      image: {
        src: "/assets/work/editorial/editorial-05.jpg",
        alt: "Editorial \u2014 Modern Muse",
        loading: "lazy",
      },
    },
    {
      id: "editorial-06",
      title: "Studio Feature",
      category: "editorial",
      label: "Editorial",
      size: "small",
      image: {
        src: "/assets/work/editorial/editorial-06.jpg",
        alt: "Editorial \u2014 Studio Feature",
        loading: "lazy",
      },
    },
    {
      id: "editorial-07",
      title: "Printed Matter",
      category: "editorial",
      label: "Editorial",
      size: "medium",
      image: {
        src: "/assets/work/editorial/editorial-07.jpg",
        alt: "Editorial \u2014 Printed Matter",
        loading: "lazy",
      },
    },
    {
      id: "editorial-08",
      title: "Editorial Mood",
      category: "editorial",
      label: "Editorial",
      size: "tall",
      image: {
        src: "/assets/work/editorial/editorial-08.jpg",
        alt: "Editorial \u2014 Editorial Mood",
        loading: "lazy",
      },
    },
    {
      id: "editorial-09",
      title: "Portrait Study",
      category: "editorial",
      label: "Editorial",
      size: "medium",
      image: {
        src: "/assets/work/editorial/editorial-09.jpg",
        alt: "Editorial \u2014 Portrait Study",
        loading: "lazy",
      },
    },
    {
      id: "editorial-10",
      title: "Visual Essay",
      category: "editorial",
      label: "Editorial",
      size: "small",
      image: {
        src: "/assets/work/editorial/editorial-10.jpg",
        alt: "Editorial \u2014 Visual Essay",
        loading: "lazy",
      },
    },
    {
      id: "product-01",
      title: "Product Still Life",
      category: "product",
      label: "Product",
      size: "tall",
      image: {
        src: "/assets/work/product/product-01.jpg",
        alt: "Product \u2014 Product Still Life",
        loading: "lazy",
      },
    },
    {
      id: "product-02",
      title: "Scent Story",
      category: "product",
      label: "Product",
      size: "medium",
      image: {
        src: "/assets/work/product/product-02.jpg",
        alt: "Product \u2014 Scent Story",
        loading: "lazy",
      },
    },
    {
      id: "product-03",
      title: "Object Study",
      category: "product",
      label: "Product",
      size: "small",
      image: {
        src: "/assets/work/product/product-03.jpg",
        alt: "Product \u2014 Object Study",
        loading: "lazy",
      },
    },
    {
      id: "product-04",
      title: "Timepiece Detail",
      category: "product",
      label: "Product",
      size: "medium",
      image: {
        src: "/assets/work/product/product-04.jpg",
        alt: "Product \u2014 Timepiece Detail",
        loading: "lazy",
      },
    },
    {
      id: "product-05",
      title: "Everyday Object",
      category: "product",
      label: "Product",
      size: "tall",
      image: {
        src: "/assets/work/product/product-05.jpg",
        alt: "Product \u2014 Everyday Object",
        loading: "lazy",
      },
    },
    {
      id: "product-06",
      title: "Product Form",
      category: "product",
      label: "Product",
      size: "small",
      image: {
        src: "/assets/work/product/product-06.jpg",
        alt: "Product \u2014 Product Form",
        loading: "lazy",
      },
    },
    {
      id: "product-07",
      title: "Sculptural Object",
      category: "product",
      label: "Product",
      size: "medium",
      image: {
        src: "/assets/work/product/product-07.jpg",
        alt: "Product \u2014 Sculptural Object",
        loading: "lazy",
      },
    },
    {
      id: "product-08",
      title: "Material Study",
      category: "product",
      label: "Product",
      size: "tall",
      image: {
        src: "/assets/work/product/product-08.jpg",
        alt: "Product \u2014 Material Study",
        loading: "lazy",
      },
    },
    {
      id: "product-09",
      title: "Design Object",
      category: "product",
      label: "Product",
      size: "medium",
      image: {
        src: "/assets/work/product/product-09.jpg",
        alt: "Product \u2014 Design Object",
        loading: "lazy",
      },
    },
    {
      id: "product-10",
      title: "Product Close-up",
      category: "product",
      label: "Product",
      size: "small",
      image: {
        src: "/assets/work/product/product-10.jpg",
        alt: "Product \u2014 Product Close-up",
        loading: "lazy",
      },
    },
    {
      id: "social-01",
      title: "Social World",
      category: "social",
      label: "Social",
      size: "tall",
      image: {
        src: "/assets/work/social/social-01.jpg",
        alt: "Social \u2014 Social World",
        loading: "lazy",
      },
    },
    {
      id: "social-02",
      title: "Everyday Moments",
      category: "social",
      label: "Social",
      size: "medium",
      image: {
        src: "/assets/work/social/social-02.jpg",
        alt: "Social \u2014 Everyday Moments",
        loading: "lazy",
      },
    },
    {
      id: "social-03",
      title: "Digital Culture",
      category: "social",
      label: "Social",
      size: "small",
      image: {
        src: "/assets/work/social/social-03.jpg",
        alt: "Social \u2014 Digital Culture",
        loading: "lazy",
      },
    },
    {
      id: "social-04",
      title: "Lifestyle Story",
      category: "social",
      label: "Social",
      size: "medium",
      image: {
        src: "/assets/work/social/social-04.jpg",
        alt: "Social \u2014 Lifestyle Story",
        loading: "lazy",
      },
    },
    {
      id: "social-05",
      title: "Creator Mood",
      category: "social",
      label: "Social",
      size: "tall",
      image: {
        src: "/assets/work/social/social-05.jpg",
        alt: "Social \u2014 Creator Mood",
        loading: "lazy",
      },
    },
    {
      id: "social-06",
      title: "Color in Motion",
      category: "social",
      label: "Social",
      size: "small",
      image: {
        src: "/assets/work/social/social-06.jpg",
        alt: "Social \u2014 Color in Motion",
        loading: "lazy",
      },
    },
    {
      id: "social-07",
      title: "Community Story",
      category: "social",
      label: "Social",
      size: "medium",
      image: {
        src: "/assets/work/social/social-07.jpg",
        alt: "Social \u2014 Community Story",
        loading: "lazy",
      },
    },
    {
      id: "social-08",
      title: "Social Portrait",
      category: "social",
      label: "Social",
      size: "tall",
      image: {
        src: "/assets/work/social/social-08.jpg",
        alt: "Social \u2014 Social Portrait",
        loading: "lazy",
      },
    },
    {
      id: "social-09",
      title: "Daily Ritual",
      category: "social",
      label: "Social",
      size: "medium",
      image: {
        src: "/assets/work/social/social-09.jpg",
        alt: "Social \u2014 Daily Ritual",
        loading: "lazy",
      },
    },
    {
      id: "social-10",
      title: "Travel Moments",
      category: "social",
      label: "Social",
      size: "small",
      image: {
        src: "/assets/work/social/social-10.jpg",
        alt: "Social \u2014 Travel Moments",
        loading: "lazy",
      },
    },
    {
      id: "spaces-01",
      title: "Modern Retreat",
      category: "spaces",
      label: "Spaces",
      size: "tall",
      image: {
        src: "/assets/work/spaces/spaces-01.jpg",
        alt: "Spaces \u2014 Modern Retreat",
        loading: "lazy",
      },
    },
    {
      id: "spaces-02",
      title: "Natural Forms",
      category: "spaces",
      label: "Spaces",
      size: "medium",
      image: {
        src: "/assets/work/spaces/spaces-02.jpg",
        alt: "Spaces \u2014 Natural Forms",
        loading: "lazy",
      },
    },
    {
      id: "spaces-03",
      title: "Quiet Interior",
      category: "spaces",
      label: "Spaces",
      size: "small",
      image: {
        src: "/assets/work/spaces/spaces-03.jpg",
        alt: "Spaces \u2014 Quiet Interior",
        loading: "lazy",
      },
    },
    {
      id: "spaces-04",
      title: "Sculptural Space",
      category: "spaces",
      label: "Spaces",
      size: "medium",
      image: {
        src: "/assets/work/spaces/spaces-04.jpg",
        alt: "Spaces \u2014 Sculptural Space",
        loading: "lazy",
      },
    },
    {
      id: "spaces-05",
      title: "Warm Hospitality",
      category: "spaces",
      label: "Spaces",
      size: "tall",
      image: {
        src: "/assets/work/spaces/spaces-05.jpg",
        alt: "Spaces \u2014 Warm Hospitality",
        loading: "lazy",
      },
    },
    {
      id: "spaces-06",
      title: "Coastal Living",
      category: "spaces",
      label: "Spaces",
      size: "small",
      image: {
        src: "/assets/work/spaces/spaces-06.jpg",
        alt: "Spaces \u2014 Coastal Living",
        loading: "lazy",
      },
    },
    {
      id: "spaces-07",
      title: "Architectural Detail",
      category: "spaces",
      label: "Spaces",
      size: "medium",
      image: {
        src: "/assets/work/spaces/spaces-07.jpg",
        alt: "Spaces \u2014 Architectural Detail",
        loading: "lazy",
      },
    },
    {
      id: "spaces-08",
      title: "Open Courtyard",
      category: "spaces",
      label: "Spaces",
      size: "tall",
      image: {
        src: "/assets/work/spaces/spaces-08.jpg",
        alt: "Spaces \u2014 Open Courtyard",
        loading: "lazy",
      },
    },
    {
      id: "spaces-09",
      title: "Gathering Space",
      category: "spaces",
      label: "Spaces",
      size: "medium",
      image: {
        src: "/assets/work/spaces/spaces-09.jpg",
        alt: "Spaces \u2014 Gathering Space",
        loading: "lazy",
      },
    },
    {
      id: "spaces-10",
      title: "Material Mood",
      category: "spaces",
      label: "Spaces",
      size: "small",
      image: {
        src: "/assets/work/spaces/spaces-10.jpg",
        alt: "Spaces \u2014 Material Mood",
        loading: "lazy",
      },
    },
  ] satisfies WorkProject[],
};

export default siteImages;
