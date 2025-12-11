import { siteSettings } from "./siteSettings";
import { about } from "./about";
import { service } from "./service";
import { workplace } from "./workplace";
import { speakingLocation } from "./speakingLocation";
import { seo, openGraph, twitterCard, jsonLd } from "./seo";

export const schemaTypes = [
  // Object types (must come before document types that use them)
  seo,
  openGraph,
  twitterCard,
  jsonLd,
  // Document types
  siteSettings,
  about,
  service,
  workplace,
  speakingLocation,
];
