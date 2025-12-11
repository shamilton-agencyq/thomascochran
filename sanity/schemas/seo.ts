import { defineType, defineField } from "sanity";

export const seo = defineType({
  name: "seo",
  title: "SEO Settings",
  type: "object",
  fields: [
    defineField({
      name: "metaTitle",
      title: "Meta Title",
      type: "string",
      description: "Title for search engines and browser tabs (50-60 characters recommended)",
      validation: (Rule) => Rule.max(70).warning("Keep under 70 characters for best display"),
    }),
    defineField({
      name: "metaDescription",
      title: "Meta Description",
      type: "text",
      rows: 3,
      description: "Description for search engines (150-160 characters recommended)",
      validation: (Rule) => Rule.max(170).warning("Keep under 170 characters for best display"),
    }),
    defineField({
      name: "keywords",
      title: "Keywords",
      type: "array",
      of: [{ type: "string" }],
      options: {
        layout: "tags",
      },
      description: "Keywords for SEO (used sparingly by modern search engines)",
    }),
    defineField({
      name: "canonicalUrl",
      title: "Canonical URL",
      type: "url",
      description: "The canonical URL for this page (leave blank to use default)",
    }),
    defineField({
      name: "noIndex",
      title: "No Index",
      type: "boolean",
      description: "Hide this page from search engines",
      initialValue: false,
    }),
    defineField({
      name: "noFollow",
      title: "No Follow",
      type: "boolean",
      description: "Tell search engines not to follow links on this page",
      initialValue: false,
    }),
  ],
});

export const openGraph = defineType({
  name: "openGraph",
  title: "Open Graph / Social Sharing",
  type: "object",
  fields: [
    defineField({
      name: "ogTitle",
      title: "OG Title",
      type: "string",
      description: "Title for social media sharing (defaults to meta title if not set)",
    }),
    defineField({
      name: "ogDescription",
      title: "OG Description",
      type: "text",
      rows: 3,
      description: "Description for social media sharing (defaults to meta description if not set)",
    }),
    defineField({
      name: "ogImage",
      title: "OG Image",
      type: "image",
      description: "Image for social media sharing (1200x630px recommended for best display)",
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "ogType",
      title: "OG Type",
      type: "string",
      options: {
        list: [
          { title: "Website", value: "website" },
          { title: "Article", value: "article" },
          { title: "Profile", value: "profile" },
        ],
      },
      initialValue: "website",
    }),
  ],
});

export const twitterCard = defineType({
  name: "twitterCard",
  title: "Twitter Card",
  type: "object",
  fields: [
    defineField({
      name: "cardType",
      title: "Card Type",
      type: "string",
      options: {
        list: [
          { title: "Summary", value: "summary" },
          { title: "Summary Large Image", value: "summary_large_image" },
        ],
      },
      initialValue: "summary_large_image",
    }),
    defineField({
      name: "twitterHandle",
      title: "Twitter Handle",
      type: "string",
      description: "Twitter @username (without the @)",
    }),
    defineField({
      name: "twitterImage",
      title: "Twitter Image",
      type: "image",
      description: "Image for Twitter cards (falls back to OG image if not set)",
      options: {
        hotspot: true,
      },
    }),
  ],
});

export const jsonLd = defineType({
  name: "jsonLd",
  title: "JSON-LD / Structured Data",
  type: "object",
  fields: [
    defineField({
      name: "personName",
      title: "Person Name",
      type: "string",
      description: "Full name for Person schema",
    }),
    defineField({
      name: "personJobTitle",
      title: "Job Title",
      type: "string",
      description: "Professional title (e.g., 'Executive Advisor')",
    }),
    defineField({
      name: "personDescription",
      title: "Person Description",
      type: "text",
      rows: 3,
      description: "Brief biography for structured data",
    }),
    defineField({
      name: "personImage",
      title: "Person Image",
      type: "image",
      description: "Professional photo for structured data",
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "personUrl",
      title: "Person URL",
      type: "url",
      description: "Personal website URL",
    }),
    defineField({
      name: "personEmail",
      title: "Contact Email",
      type: "string",
      description: "Contact email for structured data",
    }),
    defineField({
      name: "sameAs",
      title: "Social Profiles",
      type: "array",
      of: [{ type: "url" }],
      description: "Links to social media profiles (LinkedIn, Twitter, etc.)",
    }),
    defineField({
      name: "organizationName",
      title: "Organization Name",
      type: "string",
      description: "Company or organization name (if applicable)",
    }),
    defineField({
      name: "organizationUrl",
      title: "Organization URL",
      type: "url",
      description: "Organization website URL",
    }),
    defineField({
      name: "knowledgeAreas",
      title: "Areas of Knowledge/Expertise",
      type: "array",
      of: [{ type: "string" }],
      options: {
        layout: "tags",
      },
      description: "Areas of expertise for the knowsAbout field",
    }),
    defineField({
      name: "alumniOf",
      title: "Education / Alumni Of",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "name",
              title: "Institution Name",
              type: "string",
            }),
            defineField({
              name: "url",
              title: "Institution URL",
              type: "url",
            }),
          ],
        },
      ],
      description: "Educational institutions",
    }),
    defineField({
      name: "worksFor",
      title: "Current Employer / Works For",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "name",
              title: "Organization Name",
              type: "string",
            }),
            defineField({
              name: "url",
              title: "Organization URL",
              type: "url",
            }),
          ],
        },
      ],
      description: "Current organizations",
    }),
  ],
});
