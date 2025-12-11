import { createClient } from "@sanity/client";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "iq0y4i34",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2024-01-01",
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});

// Image URLs from thomascochran.com
const imageUrls = {
  siteLogo: "https://thomascochran.com/wp-content/uploads/2025/07/cropped-S.webp",
  whitehouse: "https://thomascochran.com/wp-content/uploads/2025/07/US-WhiteHouse-Logo.svg_-300x209.png",
  stateDept: "https://thomascochran.com/wp-content/uploads/2025/07/U.S._Department_of_State_official_seal.svg-1024x1024.png",
  atlantic: "https://thomascochran.com/wp-content/uploads/2025/07/The_Atlantic_magazine_logo.svg.png",
  blueState: "https://thomascochran.com/wp-content/uploads/2025/07/Blue_State_Digital_Logo-300x115.png",
  acquia: "https://thomascochran.com/wp-content/uploads/2025/07/Acquia_logo.svg-1024x220.png",
  edelman: "https://thomascochran.com/wp-content/uploads/2025/07/Edelman-logo.png",
  // Background images
  heroBackground: "https://thomascochran.com/wp-content/uploads/2025/07/53166109861_3e80e041d0_o.jpg",
  aboutBackground: "https://thomascochran.com/wp-content/uploads/2025/07/19466728_1788545514770327_3684159693522349133_o.jpg",
  whiteHousePhoto: "https://thomascochran.com/wp-content/uploads/2025/07/P041912PS-0300-scaled.jpg",
};

// Video URLs
const videoUrls = {
  speakingVideo: "https://thomascochran.com/wp-content/uploads/2025/07/Tom-Cochran-Speaking.mp4",
};

async function uploadVideoFromUrl(url: string, filename: string): Promise<{ _type: "file"; asset: { _type: "reference"; _ref: string } }> {
  console.log(`    Downloading video ${filename}...`);

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.statusText}`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  const contentType = response.headers.get("content-type") || "video/mp4";

  console.log(`    Uploading video ${filename} to Sanity...`);
  const asset = await client.assets.upload("file", buffer, {
    filename,
    contentType,
  });

  return {
    _type: "file",
    asset: {
      _type: "reference",
      _ref: asset._id,
    },
  };
}

async function uploadImageFromUrl(url: string, filename: string): Promise<{ _type: "image"; asset: { _type: "reference"; _ref: string } }> {
  console.log(`    Downloading ${filename}...`);

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.statusText}`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  const contentType = response.headers.get("content-type") || "image/png";

  console.log(`    Uploading ${filename} to Sanity...`);
  const asset = await client.assets.upload("image", buffer, {
    filename,
    contentType,
  });

  return {
    _type: "image",
    asset: {
      _type: "reference",
      _ref: asset._id,
    },
  };
}

async function migrateContent() {
  console.log("Starting content migration (matching thomascochran.com)...\n");

  // Upload site logo
  console.log("Uploading site logo...");
  const siteLogo = await uploadImageFromUrl(imageUrls.siteLogo, "site-logo.webp");
  console.log("  ✓ Site logo uploaded\n");

  // Upload hero background image
  console.log("Uploading hero background image...");
  const heroBackgroundImage = await uploadImageFromUrl(imageUrls.heroBackground, "hero-background.jpg");
  console.log("  ✓ Hero background uploaded\n");

  // Upload speaking video
  console.log("Uploading speaking video...");
  const speakingVideo = await uploadVideoFromUrl(videoUrls.speakingVideo, "tom-cochran-speaking.mp4");
  console.log("  ✓ Speaking video uploaded\n");

  // Upload CTA background image (White House photo)
  console.log("Uploading CTA background image...");
  const ctaBackgroundImage = await uploadImageFromUrl(imageUrls.whiteHousePhoto, "whitehouse-photo.jpg");
  console.log("  ✓ CTA background uploaded\n");

  // 1. Site Settings - matching live site exactly
  console.log("Creating Site Settings...");
  await client.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    siteTitle: "Tom Cochran | Advisor on Trust, Tech & Transformation",
    heroName: "Tom Cochran",
    heroTagline: "Strategic Tech Advisor to CEOs & Boards",
    heroQuote: "Credibility is not something you're given. It's something you earn by listening first, then leading.",
    contactEmail: "hello@thomascochran.com",
    copyrightText: "© 2025 Cochran Consulting, LLC.",
    siteLogo,
    heroBackgroundImage,
    heroBackgroundVideo: speakingVideo,
    ctaBackgroundImage,
  });
  console.log("✓ Site Settings created\n");

  // 2. About - matching live site exactly (NO profile image)
  console.log("Creating About section...");
  await client.createOrReplace({
    _id: "about",
    _type: "about",
    title: "About Me",
    biography: [
      {
        _type: "block",
        _key: "bio1",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "span1",
            text: "My career has operated at the intersection of technology, government, and media. As a presidential appointee in the Obama White House and U.S. State Department, and later as CTO of The Atlantic, I didn't just witness digital transformation. I led the teams that defined it.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "bio2",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "span2",
            text: "My foundation is technical: I was the first engineer at the digital firm that powered $1.2 billion in grassroots fundraising for two presidential campaigns. Today, I translate that deep technical fluency into executive strategy, helping organizations bridge the gap between complex systems and human leadership.",
            marks: [],
          },
        ],
      },
      {
        _type: "block",
        _key: "bio3",
        style: "normal",
        markDefs: [],
        children: [
          {
            _type: "span",
            _key: "span3",
            text: "My insights on trust and decision-making appear in the Harvard Business Review and The Washington Post. Currently, I advise a select group of executives managing high-stakes growth and transition.",
            marks: [],
          },
        ],
      },
    ],
    // NO profileImage - live site doesn't have one
  });
  console.log("✓ About section created\n");

  // 3. Services (Who I Work With)
  console.log("Creating Services...");
  const services = [
    {
      _id: "service-founders",
      _type: "service",
      title: "Founders in Transition",
      description:
        "Build trust by leading with humility; sharpen structure, clarify direction, and align teams with purpose.",
      icon: "rocket",
      order: 1,
    },
    {
      _id: "service-executives",
      _type: "service",
      title: "Executives Under Pressure",
      description:
        "Demonstrate the value of nuanced risk; steady teams, separate urgency from noise, and lead decisively.",
      icon: "briefcase",
      order: 2,
    },
    {
      _id: "service-operators",
      _type: "service",
      title: "Operators Facing Complexity",
      description:
        "Use technology to unlock potential; streamline workflows and adopt better tools.",
      icon: "cog",
      order: 3,
    },
  ];

  for (const service of services) {
    await client.createOrReplace(service);
    console.log(`  ✓ ${service.title}`);
  }
  console.log("");

  // 4. Workplaces (Where I've Worked) - with logos
  console.log("Creating Workplaces with logos...");

  const workplacesData = [
    {
      _id: "workplace-whitehouse",
      companyName: "White House",
      description: 'Oversaw WhiteHouse.gov and co-created "We the People" petition site',
      order: 1,
      imageUrl: imageUrls.whitehouse,
      imageFilename: "whitehouse-logo.png",
    },
    {
      _id: "workplace-state-dept",
      companyName: "U.S. Department of State",
      description: "Led 140-person team, $40M digital effort modernizing U.S. diplomacy",
      order: 2,
      imageUrl: imageUrls.stateDept,
      imageFilename: "state-dept-logo.png",
    },
    {
      _id: "workplace-atlantic",
      companyName: "The Atlantic",
      description: "Led digital transformation as CTO; reshaped platforms, teams, and audience strategy",
      order: 3,
      imageUrl: imageUrls.atlantic,
      imageFilename: "atlantic-logo.png",
    },
    {
      _id: "workplace-bluestate",
      companyName: "Blue State Digital",
      description: "Built tech stack enabling $1.2B in donations for presidential campaigns",
      order: 4,
      imageUrl: imageUrls.blueState,
      imageFilename: "bluestate-logo.png",
    },
    {
      _id: "workplace-acquia",
      companyName: "Acquia",
      description: "Led $25M business unit driving digital transformation for federal agencies and enterprises",
      order: 5,
      imageUrl: imageUrls.acquia,
      imageFilename: "acquia-logo.png",
    },
    {
      _id: "workplace-edelman",
      companyName: "Edelman",
      description: "Oversaw $20M P&L; led integrated marketing operations modernization",
      order: 6,
      imageUrl: imageUrls.edelman,
      imageFilename: "edelman-logo.png",
    },
  ];

  for (const wp of workplacesData) {
    console.log(`  Processing ${wp.companyName}...`);
    const logo = await uploadImageFromUrl(wp.imageUrl, wp.imageFilename);

    await client.createOrReplace({
      _id: wp._id,
      _type: "workplace",
      companyName: wp.companyName,
      description: wp.description,
      order: wp.order,
      logo,
    });
    console.log(`  ✓ ${wp.companyName}`);
  }
  console.log("");

  // 5. Speaking Locations
  console.log("Creating Speaking Locations...");
  const locations = [
    { city: "Tallinn", country: "Estonia", order: 1 },
    { city: "Tokyo", country: "Japan", order: 2 },
    { city: "Wellington", country: "New Zealand", order: 3 },
    { city: "Dublin", country: "Ireland", order: 4 },
    { city: "Verona", country: "Italy", order: 5 },
    { city: "Biarritz", country: "France", order: 6 },
    { city: "Johannesburg", country: "South Africa", order: 7 },
    { city: "Dallas", country: "USA", order: 8 },
  ];

  for (const loc of locations) {
    await client.createOrReplace({
      _id: `speaking-${loc.city.toLowerCase()}`,
      _type: "speakingLocation",
      ...loc,
    });
    console.log(`  ✓ ${loc.city}, ${loc.country}`);
  }

  console.log("\n✅ Migration complete - matching thomascochran.com!");
  console.log("\nContent migrated:");
  console.log("  - Site logo");
  console.log("  - Hero: Name, tagline, quote (clean background)");
  console.log("  - About: 3 paragraphs of biography (no image)");
  console.log("  - 3 Services");
  console.log("  - 6 Workplaces with logos");
  console.log("  - 8 Speaking Locations");
  console.log("\nVisit http://localhost:3000 to verify parity with live site.");
}

migrateContent().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
