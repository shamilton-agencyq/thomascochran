import { client, urlFor } from "@/lib/sanity/client";
import { allContentQuery } from "@/lib/sanity/queries";
import type { AllContent } from "@/lib/sanity/types";
import {
  Header,
  Hero,
  About,
  WhoIWorkWith,
  WhereIveWorked,
  WhereIveSpoken,
  CallToAction,
  Footer,
} from "@/components/sections";
import { JsonLd } from "@/components/JsonLd";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://thomascochran.com";

export const revalidate = 60; // ISR: revalidate every 60 seconds

async function getContent(): Promise<AllContent> {
  try {
    const content = await client.fetch<AllContent>(allContentQuery);
    return content;
  } catch (error) {
    console.error("Error fetching content from Sanity:", error);
    return {
      siteSettings: null,
      about: null,
      services: [],
      workplaces: [],
      speakingLocations: [],
    };
  }
}

export default async function Home() {
  const content = await getContent();
  const { siteSettings, about, services, workplaces, speakingLocations } = content;

  const siteLogo = siteSettings?.siteLogo
    ? urlFor(siteSettings.siteLogo).width(80).url()
    : "/images/site-logo.webp";

  return (
    <>
      <JsonLd data={siteSettings?.jsonLd} siteUrl={SITE_URL} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded"
      >
        Skip to main content
      </a>
      <Header
        siteLogo={siteLogo}
        siteTitle={siteSettings?.siteTitle}
        contactEmail={siteSettings?.contactEmail}
      />
      <main id="main">
        <Hero
          name={siteSettings?.heroName}
          tagline={siteSettings?.heroTagline}
          quote={siteSettings?.heroQuote}
          backgroundImage={siteSettings?.heroBackgroundImage}
        />
        <About
          title={about?.title}
          tagline={about?.tagline}
          biography={about?.biography}
          profileImage={about?.profileImage}
        />
        <WhoIWorkWith services={services} />
        <WhereIveWorked
          workplaces={workplaces}
          urlFor={(source) => urlFor(source as Parameters<typeof urlFor>[0])}
        />
        <WhereIveSpoken locations={speakingLocations} speakingVideo={siteSettings?.heroBackgroundVideo} />
        <CallToAction contactEmail={siteSettings?.contactEmail} backgroundImage={siteSettings?.ctaBackgroundImage} />
      </main>
      <Footer copyrightText={siteSettings?.copyrightText} />
    </>
  );
}
