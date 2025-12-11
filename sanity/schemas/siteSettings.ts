import { defineType, defineField } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  groups: [
    { name: "general", title: "General", default: true },
    { name: "hero", title: "Hero Section" },
    { name: "seo", title: "SEO" },
    { name: "openGraph", title: "Social Sharing" },
    { name: "jsonLd", title: "Structured Data" },
  ],
  fields: [
    defineField({
      name: "siteTitle",
      title: "Site Title",
      type: "string",
      validation: (Rule) => Rule.required(),
      group: "general",
    }),
    defineField({
      name: "heroName",
      title: "Hero Name",
      type: "string",
      description: "Name displayed in the hero section (e.g., 'Tom Cochran')",
      group: "hero",
    }),
    defineField({
      name: "heroTagline",
      title: "Hero Tagline",
      type: "string",
      description: "Tagline below the name (e.g., 'Strategic Tech Advisor to CEOs & Boards')",
      group: "hero",
    }),
    defineField({
      name: "heroQuote",
      title: "Hero Quote",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required(),
      group: "hero",
    }),
    defineField({
      name: "contactEmail",
      title: "Contact Email",
      type: "string",
      validation: (Rule) => Rule.required().email(),
      group: "general",
    }),
    defineField({
      name: "copyrightText",
      title: "Copyright Text",
      type: "string",
      group: "general",
    }),
    defineField({
      name: "siteLogo",
      title: "Site Logo",
      type: "image",
      options: {
        hotspot: true,
      },
      group: "general",
    }),
    defineField({
      name: "heroBackgroundImage",
      title: "Hero Background Image",
      type: "image",
      description: "Optional background image for the hero section",
      options: {
        hotspot: true,
      },
      group: "hero",
    }),
    defineField({
      name: "heroBackgroundVideo",
      title: "Hero Background Video",
      type: "file",
      description: "Optional background video for the hero section (MP4)",
      options: {
        accept: "video/mp4",
      },
      group: "hero",
    }),
    defineField({
      name: "ctaBackgroundImage",
      title: "CTA Background Image",
      type: "image",
      description: "Optional background image for the Call to Action section",
      options: {
        hotspot: true,
      },
      group: "hero",
    }),
    // SEO Fields
    defineField({
      name: "seo",
      title: "SEO Settings",
      type: "seo",
      group: "seo",
    }),
    // Open Graph / Social Sharing
    defineField({
      name: "openGraph",
      title: "Open Graph / Social Sharing",
      type: "openGraph",
      group: "openGraph",
    }),
    // Twitter Card
    defineField({
      name: "twitterCard",
      title: "Twitter Card",
      type: "twitterCard",
      group: "openGraph",
    }),
    // JSON-LD Structured Data
    defineField({
      name: "jsonLd",
      title: "JSON-LD / Structured Data",
      type: "jsonLd",
      group: "jsonLd",
    }),
  ],
  preview: {
    select: {
      title: "siteTitle",
    },
  },
});
