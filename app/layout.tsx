import type { Metadata } from "next";
import { Roboto_Slab, Ubuntu } from "next/font/google";
import "./globals.css";
import { client, urlFor } from "@/lib/sanity/client";
import { siteSettingsQuery } from "@/lib/sanity/queries";
import type { SiteSettings } from "@/lib/sanity/types";

const robotoSlab = Roboto_Slab({
  variable: "--font-roboto-slab",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const ubuntu = Ubuntu({
  variable: "--font-ubuntu",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://thomascochran.com";

async function getSiteSettings(): Promise<SiteSettings | null> {
  try {
    return await client.fetch<SiteSettings>(siteSettingsQuery);
  } catch (error) {
    console.error("Error fetching site settings for metadata:", error);
    return null;
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();

  // Fallback values
  const defaultTitle = "Tom Cochran | Executive Advisor";
  const defaultDescription =
    "Executive advisor working at the intersection of trust, technology, and transformation. Former White House and State Department appointee, CTO of The Atlantic.";

  // Get SEO values from Sanity or use defaults
  const title = settings?.seo?.metaTitle || settings?.siteTitle || defaultTitle;
  const description = settings?.seo?.metaDescription || defaultDescription;
  const keywords = settings?.seo?.keywords || [];
  const canonicalUrl = settings?.seo?.canonicalUrl || SITE_URL;
  const noIndex = settings?.seo?.noIndex ?? false;
  const noFollow = settings?.seo?.noFollow ?? false;

  // Open Graph values
  const ogTitle = settings?.openGraph?.ogTitle || title;
  const ogDescription = settings?.openGraph?.ogDescription || description;
  const ogType = settings?.openGraph?.ogType || "website";
  const ogImage = settings?.openGraph?.ogImage
    ? urlFor(settings.openGraph.ogImage).width(1200).height(630).url()
    : null;

  // Twitter Card values
  const twitterCard = settings?.twitterCard?.cardType || "summary_large_image";
  const twitterHandle = settings?.twitterCard?.twitterHandle;
  const twitterImage = settings?.twitterCard?.twitterImage
    ? urlFor(settings.twitterCard.twitterImage).width(1200).height(630).url()
    : ogImage;

  return {
    title,
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    authors: settings?.jsonLd?.personName
      ? [{ name: settings.jsonLd.personName }]
      : undefined,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      type: ogType,
      url: canonicalUrl,
      siteName: settings?.siteTitle || defaultTitle,
      images: ogImage
        ? [
            {
              url: ogImage,
              width: 1200,
              height: 630,
              alt: ogTitle,
            },
          ]
        : undefined,
    },
    twitter: {
      card: twitterCard,
      title: ogTitle,
      description: ogDescription,
      creator: twitterHandle ? `@${twitterHandle}` : undefined,
      images: twitterImage ? [twitterImage] : undefined,
    },
    robots: {
      index: !noIndex,
      follow: !noFollow,
      googleBot: {
        index: !noIndex,
        follow: !noFollow,
      },
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${robotoSlab.variable} ${ubuntu.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
