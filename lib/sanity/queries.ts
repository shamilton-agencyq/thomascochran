import { groq } from "next-sanity";

export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    siteTitle,
    heroName,
    heroTagline,
    heroQuote,
    contactEmail,
    copyrightText,
    siteLogo,
    heroBackgroundImage,
    heroBackgroundVideo,
    ctaBackgroundImage,
    seo {
      metaTitle,
      metaDescription,
      keywords,
      canonicalUrl,
      noIndex,
      noFollow
    },
    openGraph {
      ogTitle,
      ogDescription,
      ogImage,
      ogType
    },
    twitterCard {
      cardType,
      twitterHandle,
      twitterImage
    },
    jsonLd {
      personName,
      personJobTitle,
      personDescription,
      personImage,
      personUrl,
      personEmail,
      sameAs,
      organizationName,
      organizationUrl,
      knowledgeAreas,
      alumniOf[] {
        name,
        url
      },
      worksFor[] {
        name,
        url
      }
    }
  }
`;

export const aboutQuery = groq`
  *[_type == "about"][0] {
    title,
    tagline,
    biography,
    profileImage
  }
`;

export const servicesQuery = groq`
  *[_type == "service"] | order(order asc) {
    _id,
    title,
    subtitle,
    description,
    icon,
    order
  }
`;

export const workplacesQuery = groq`
  *[_type == "workplace"] | order(order asc) {
    _id,
    companyName,
    logo,
    description,
    order
  }
`;

export const speakingLocationsQuery = groq`
  *[_type == "speakingLocation"] | order(order asc) {
    _id,
    city,
    country,
    order
  }
`;

export const allContentQuery = groq`
{
  "siteSettings": *[_type == "siteSettings"][0] {
    siteTitle,
    heroName,
    heroTagline,
    heroQuote,
    contactEmail,
    copyrightText,
    siteLogo,
    heroBackgroundImage,
    heroBackgroundVideo,
    ctaBackgroundImage,
    seo {
      metaTitle,
      metaDescription,
      keywords,
      canonicalUrl,
      noIndex,
      noFollow
    },
    openGraph {
      ogTitle,
      ogDescription,
      ogImage,
      ogType
    },
    twitterCard {
      cardType,
      twitterHandle,
      twitterImage
    },
    jsonLd {
      personName,
      personJobTitle,
      personDescription,
      personImage,
      personUrl,
      personEmail,
      sameAs,
      organizationName,
      organizationUrl,
      knowledgeAreas,
      alumniOf[] {
        name,
        url
      },
      worksFor[] {
        name,
        url
      }
    }
  },
  "about": *[_type == "about"][0] {
    title,
    tagline,
    biography,
    profileImage
  },
  "services": *[_type == "service"] | order(order asc) {
    _id,
    title,
    subtitle,
    description,
    icon,
    order
  },
  "workplaces": *[_type == "workplace"] | order(order asc) {
    _id,
    companyName,
    logo,
    description,
    order
  },
  "speakingLocations": *[_type == "speakingLocation"] | order(order asc) {
    _id,
    city,
    country,
    order
  }
}
`;
