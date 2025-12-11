import type { PortableTextBlock } from "@portabletext/types";

// Sanity image asset type
export interface SanityImage {
  _type: "image";
  asset: {
    _ref: string;
    _type: "reference";
  };
}

// Sanity file asset type (for videos, etc.)
export interface SanityFile {
  _type: "file";
  asset: {
    _ref: string;
    _type: "reference";
  };
}

// SEO Types
export interface SEO {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  canonicalUrl?: string;
  noIndex?: boolean;
  noFollow?: boolean;
}

export interface OpenGraph {
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: SanityImage;
  ogType?: "website" | "article" | "profile";
}

export interface TwitterCard {
  cardType?: "summary" | "summary_large_image";
  twitterHandle?: string;
  twitterImage?: SanityImage;
}

export interface Organization {
  name?: string;
  url?: string;
}

export interface JsonLd {
  personName?: string;
  personJobTitle?: string;
  personDescription?: string;
  personImage?: SanityImage;
  personUrl?: string;
  personEmail?: string;
  sameAs?: string[];
  organizationName?: string;
  organizationUrl?: string;
  knowledgeAreas?: string[];
  alumniOf?: Organization[];
  worksFor?: Organization[];
}

export interface SiteSettings {
  siteTitle: string;
  heroName?: string;
  heroTagline?: string;
  heroQuote: string;
  contactEmail: string;
  copyrightText?: string;
  siteLogo?: SanityImage;
  heroBackgroundImage?: SanityImage;
  heroBackgroundVideo?: SanityFile;
  ctaBackgroundImage?: SanityImage;
  // SEO fields
  seo?: SEO;
  openGraph?: OpenGraph;
  twitterCard?: TwitterCard;
  jsonLd?: JsonLd;
}

export interface About {
  title?: string;
  tagline?: string;
  biography: PortableTextBlock[];
  profileImage?: SanityImage;
}

export interface Service {
  _id: string;
  title: string;
  subtitle?: string;
  description: string;
  icon?: string;
  order: number;
}

export interface Workplace {
  _id: string;
  companyName: string;
  logo?: SanityImage;
  description: string;
  order: number;
}

export interface SpeakingLocation {
  _id: string;
  city: string;
  country: string;
  order: number;
}

export interface AllContent {
  siteSettings: SiteSettings | null;
  about: About | null;
  services: Service[];
  workplaces: Workplace[];
  speakingLocations: SpeakingLocation[];
}
