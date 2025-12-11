import { createClient } from "next-sanity";

const client = createClient({
  projectId: "iq0y4i34",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
  token: process.env.SANITY_API_WRITE_TOKEN,
});

async function updateContent() {
  // Update Site Settings (Hero content)
  await client.patch("siteSettings").set({
    heroName: "Tom Cochran",
    heroTagline: "Strategic Tech Advisor to CEOs & Boards",
    heroQuote: "Credibility is not something you're given. It's something you earn by listening first, then leading.",
  }).commit();
  console.log("Updated site settings");

  // Update About section
  await client.patch("about").set({
    title: "About Me",
    tagline: "I'm an executive advisor working at the intersection of trust, technology, and transformation. From the White House Situation Room to the boardroom, I help leaders navigate pivotal change with clarity.",
    biography: [
      {
        _key: "bio1",
        _type: "block",
        children: [
          {
            _key: "span1",
            _type: "span",
            marks: [],
            text: "My career has operated at the intersection of technology, government, and media. As a presidential appointee in the Obama White House and U.S. State Department, and later as CTO of The Atlantic, I didn't just witness digital transformation. I led the teams that defined it.",
          },
        ],
        markDefs: [],
        style: "normal",
      },
      {
        _key: "bio2",
        _type: "block",
        children: [
          {
            _key: "span2",
            _type: "span",
            marks: [],
            text: "My foundation is technical: I was the first engineer at the digital firm that powered $1.2 billion in grassroots fundraising for two presidential campaigns. Today, I translate that deep technical fluency into executive strategy, helping organizations bridge the gap between complex systems and human leadership.",
          },
        ],
        markDefs: [],
        style: "normal",
      },
      {
        _key: "bio3",
        _type: "block",
        children: [
          {
            _key: "span3",
            _type: "span",
            marks: [],
            text: "My insights on trust and decision-making appear in the Harvard Business Review and The Washington Post. Currently, I advise a select group of executives managing high-stakes growth and transition.",
          },
        ],
        markDefs: [],
        style: "normal",
      },
    ],
  }).commit();
  console.log("Updated about section");

  // Delete existing services and create new ones
  const existingServices = await client.fetch('*[_type == "service"]._id');
  for (const id of existingServices) {
    await client.delete(id);
  }
  console.log("Deleted existing services");

  // Create services with exact content
  const services = [
    {
      _type: "service",
      title: "Founders in Transition",
      subtitle: "Build trust by leading with humility.",
      description: "I help leaders sharpen their structure, clarify direction, and align teams with purpose. Together, we bring structure and clarity to lead with confidence and integrity.",
      order: 1,
    },
    {
      _type: "service",
      title: "Executives Under Pressure",
      subtitle: "Demonstrate the value of nuanced risk.",
      description: "I help leaders steady their teams, separate urgency from noise, and act decisively. We cut through noise to focus, set priorities, and lead when it matters most.",
      order: 2,
    },
    {
      _type: "service",
      title: "Operators Facing Complexity",
      subtitle: "Use technology to unlock potential.",
      description: "I help leaders cut through clutter, streamline workflows, and adopt better tools. Together, we streamline systems so your team can focus on what matters most.",
      order: 3,
    },
  ];

  for (const service of services) {
    await client.create(service);
  }
  console.log("Created services");

  // Delete existing speaking locations and create new ones
  const existingLocations = await client.fetch('*[_type == "speakingLocation"]._id');
  for (const id of existingLocations) {
    await client.delete(id);
  }
  console.log("Deleted existing speaking locations");

  // Create speaking locations with exact content
  const locations = [
    { _type: "speakingLocation", city: "Tallinn", country: "Estonia", order: 1 },
    { _type: "speakingLocation", city: "Tokyo", country: "Japan", order: 2 },
    { _type: "speakingLocation", city: "Wellington", country: "New Zealand", order: 3 },
    { _type: "speakingLocation", city: "Dublin", country: "Ireland", order: 4 },
    { _type: "speakingLocation", city: "Verona", country: "Italy", order: 5 },
    { _type: "speakingLocation", city: "Biarritz", country: "France", order: 6 },
    { _type: "speakingLocation", city: "Johannesburg", country: "South Africa", order: 7 },
    { _type: "speakingLocation", city: "Dallas", country: "Texas", order: 8 },
  ];

  for (const location of locations) {
    await client.create(location);
  }
  console.log("Created speaking locations");

  // Delete existing workplaces and create new ones
  const existingWorkplaces = await client.fetch('*[_type == "workplace"]._id');
  for (const id of existingWorkplaces) {
    await client.delete(id);
  }
  console.log("Deleted existing workplaces");

  // Create workplaces with exact content
  const workplaces = [
    { _type: "workplace", companyName: "White House", description: "", order: 1 },
    { _type: "workplace", companyName: "U.S. Department of State", description: "", order: 2 },
    { _type: "workplace", companyName: "The Atlantic", description: "", order: 3 },
    { _type: "workplace", companyName: "Blue State Digital", description: "", order: 4 },
    { _type: "workplace", companyName: "Acquia", description: "", order: 5 },
    { _type: "workplace", companyName: "Edelman", description: "", order: 6 },
  ];

  for (const workplace of workplaces) {
    await client.create(workplace);
  }
  console.log("Created workplaces");

  console.log("Content update complete!");
}

updateContent().catch(console.error);
