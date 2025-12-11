import { createClient } from "@sanity/client";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "iq0y4i34";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!token) {
  console.error("SANITY_API_WRITE_TOKEN is required");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: "2024-01-01",
  useCdn: false,
});

async function populateSEO() {
  console.log("Populating SEO, Open Graph, Twitter Card, and JSON-LD data...\n");

  const seoData = {
    // SEO Settings
    seo: {
      _type: "seo",
      metaTitle: "Tom Cochran | Executive Advisor on Trust, Technology & Transformation",
      metaDescription:
        "Executive advisor to CEOs and boards. Former White House and State Department appointee, CTO of The Atlantic. Helping leaders navigate high-stakes growth and digital transformation.",
      keywords: [
        "executive advisor",
        "technology strategy",
        "digital transformation",
        "leadership consulting",
        "CTO advisory",
        "board advisor",
        "White House technology",
        "The Atlantic CTO",
        "trust building",
        "organizational change",
      ],
      noIndex: false,
      noFollow: false,
    },

    // Open Graph / Social Sharing
    openGraph: {
      _type: "openGraph",
      ogTitle: "Tom Cochran | Strategic Tech Advisor to CEOs & Boards",
      ogDescription:
        "From the White House Situation Room to the boardroom. Executive advisor helping leaders navigate trust, technology, and transformation at pivotal moments.",
      ogType: "website",
    },

    // Twitter Card
    twitterCard: {
      _type: "twitterCard",
      cardType: "summary_large_image",
      twitterHandle: "tomcochran",
    },

    // JSON-LD Structured Data
    jsonLd: {
      _type: "jsonLd",
      personName: "Tom Cochran",
      personJobTitle: "Executive Advisor & Technology Strategist",
      personDescription:
        "Executive advisor working at the intersection of trust, technology, and transformation. Former Obama White House and State Department appointee, CTO of The Atlantic and Quartz. Advises CEOs and boards on high-stakes growth, digital transformation, and organizational change. Insights published in Harvard Business Review and The Washington Post.",
      personUrl: "https://thomascochran.com",
      personEmail: "hello@thomascochran.com",
      sameAs: [
        "https://www.linkedin.com/in/tomcochran/",
        "https://twitter.com/tomcochran",
      ],
      knowledgeAreas: [
        "Digital Transformation",
        "Technology Strategy",
        "Executive Leadership",
        "Organizational Change Management",
        "Trust Building",
        "Government Technology",
        "Media Technology",
        "Crisis Leadership",
        "Team Building",
        "Strategic Communications",
      ],
      worksFor: [
        {
          _key: "cochran-consulting",
          name: "Cochran Consulting, LLC",
          url: "https://thomascochran.com",
        },
      ],
      alumniOf: [
        {
          _key: "white-house",
          name: "Executive Office of the President (White House)",
          url: "https://www.whitehouse.gov",
        },
        {
          _key: "state-dept",
          name: "U.S. Department of State",
          url: "https://www.state.gov",
        },
        {
          _key: "the-atlantic",
          name: "The Atlantic",
          url: "https://www.theatlantic.com",
        },
      ],
    },
  };

  try {
    const result = await client
      .patch("siteSettings")
      .set(seoData)
      .commit();

    console.log("✓ SEO data populated successfully!\n");
    console.log("Updated fields:");
    console.log("  - SEO: Meta title, description, keywords");
    console.log("  - Open Graph: Title, description, type");
    console.log("  - Twitter Card: Card type, handle");
    console.log("  - JSON-LD: Person schema with full structured data\n");
    console.log("Document revision:", result._rev);
  } catch (error) {
    console.error("Error populating SEO data:", error);
    process.exit(1);
  }
}

populateSEO();
