import type { JsonLd as JsonLdType, SanityImage } from "@/lib/sanity/types";
import { urlFor } from "@/lib/sanity/client";

interface JsonLdProps {
  data?: JsonLdType;
  siteUrl: string;
}

interface PersonSchema {
  "@context": "https://schema.org";
  "@type": "Person";
  name?: string;
  jobTitle?: string;
  description?: string;
  image?: string;
  url?: string;
  email?: string;
  sameAs?: string[];
  knowsAbout?: string[];
  alumniOf?: Array<{
    "@type": "Organization";
    name: string;
    url?: string;
  }>;
  worksFor?: Array<{
    "@type": "Organization";
    name: string;
    url?: string;
  }>;
}

interface WebSiteSchema {
  "@context": "https://schema.org";
  "@type": "WebSite";
  name?: string;
  url: string;
  description?: string;
  author?: {
    "@type": "Person";
    name: string;
  };
}

function getImageUrl(image: SanityImage | undefined): string | undefined {
  if (!image) return undefined;
  return urlFor(image).width(800).height(800).url();
}

export function JsonLd({ data, siteUrl }: JsonLdProps) {
  if (!data) return null;

  const schemas: (PersonSchema | WebSiteSchema)[] = [];

  // Person Schema
  if (data.personName) {
    const personSchema: PersonSchema = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: data.personName,
      jobTitle: data.personJobTitle,
      description: data.personDescription,
      image: getImageUrl(data.personImage),
      url: data.personUrl || siteUrl,
      email: data.personEmail,
      sameAs: data.sameAs?.filter(Boolean),
      knowsAbout: data.knowledgeAreas?.filter(Boolean),
    };

    // Add alumni information
    if (data.alumniOf && data.alumniOf.length > 0) {
      personSchema.alumniOf = data.alumniOf
        .filter((org) => org.name)
        .map((org) => ({
          "@type": "Organization" as const,
          name: org.name!,
          url: org.url,
        }));
    }

    // Add works for information
    if (data.worksFor && data.worksFor.length > 0) {
      personSchema.worksFor = data.worksFor
        .filter((org) => org.name)
        .map((org) => ({
          "@type": "Organization" as const,
          name: org.name!,
          url: org.url,
        }));
    }

    // Clean undefined values
    const cleanPersonSchema = Object.fromEntries(
      Object.entries(personSchema).filter(
        ([, value]) =>
          value !== undefined &&
          value !== null &&
          !(Array.isArray(value) && value.length === 0)
      )
    ) as PersonSchema;

    schemas.push(cleanPersonSchema);
  }

  // WebSite Schema
  const websiteSchema: WebSiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    url: siteUrl,
    name: data.personName ? `${data.personName} - ${data.personJobTitle || ""}`.trim() : undefined,
    description: data.personDescription,
    author: data.personName
      ? {
          "@type": "Person",
          name: data.personName,
        }
      : undefined,
  };

  // Clean undefined values
  const cleanWebsiteSchema = Object.fromEntries(
    Object.entries(websiteSchema).filter(
      ([, value]) => value !== undefined && value !== null
    )
  ) as WebSiteSchema;

  schemas.push(cleanWebsiteSchema);

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema, null, 0),
          }}
        />
      ))}
    </>
  );
}
