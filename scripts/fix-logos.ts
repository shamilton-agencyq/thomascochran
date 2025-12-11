import { createClient } from "next-sanity";

const client = createClient({
  projectId: "iq0y4i34",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
  token: process.env.SANITY_API_WRITE_TOKEN,
});

const logoMapping: Record<string, string> = {
  "White House": "image-594a59c61e7ad3064db9aa751e5713e7dd551ea1-300x209-png",
  "U.S. Department of State": "image-77bf0a1b1f0f5b22237a3cbde12df85cb84efb50-1024x1024-png",
  "The Atlantic": "image-bb0fd0aef5595f1460d7b1e2556389aaf54c2e92-342x120-png",
  "Blue State Digital": "image-e575285e3fc09fb9bcffb85758f80f9efbaec316-300x115-png",
  "Acquia": "image-00606930fc66182044651d42a2b0ddc053e90880-1024x220-png",
  "Edelman": "image-d978e5b945bd1bc013a733e0608fc67fc5e0d8c1-859x573-png",
};

async function fixLogos() {
  const workplaces = await client.fetch('*[_type == "workplace"] { _id, companyName }');
  
  for (const workplace of workplaces) {
    const assetId = logoMapping[workplace.companyName];
    if (assetId) {
      await client.patch(workplace._id).set({
        logo: {
          _type: "image",
          asset: {
            _type: "reference",
            _ref: assetId,
          },
        },
      }).commit();
      console.log(`Updated logo for ${workplace.companyName}`);
    }
  }
  
  console.log("Done!");
}

fixLogos().catch(console.error);
