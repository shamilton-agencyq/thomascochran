import { createClient } from "next-sanity";

const client = createClient({
  projectId: "iq0y4i34",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
  token: process.env.SANITY_API_WRITE_TOKEN,
});

const descriptions: Record<string, string> = {
  "White House": "Oversaw WhiteHouse.gov and co-created 'We the People,' the petition site that helped millions engage with government.",
  "U.S. Department of State": "Led a 140-person team and $40M digital effort to modernize U.S. diplomacy, expand outreach, and build global trust.",
  "The Atlantic": "Led digital transformation as CTO of The Atlantic and Quartz, reshaping platforms, teams, and audience strategy.",
  "Blue State Digital": "Built the original tech stack enabling $1.2B in donations across major presidential campaigns.",
  "Acquia": "Led a $25M business unit driving digital transformation for federal agencies, nonprofits, and global enterprises.",
  "Edelman": "Oversaw $20M P&L and led integrated marketing ops to modernize client strategy, content, and communications.",
};

async function fixDescriptions() {
  const workplaces = await client.fetch('*[_type == "workplace"] { _id, companyName }');
  
  for (const workplace of workplaces) {
    const description = descriptions[workplace.companyName];
    if (description) {
      await client.patch(workplace._id).set({
        description: description,
      }).commit();
      console.log(`Updated description for ${workplace.companyName}`);
    }
  }
  
  console.log("Done!");
}

fixDescriptions().catch(console.error);
