import Image from "next/image";
import type { Workplace } from "@/lib/sanity/types";

interface WhereIveWorkedProps {
  workplaces?: Workplace[];
  urlFor?: (source: unknown) => { url: () => string };
}

const defaultWorkplaces = [
  {
    _id: "1",
    companyName: "White House",
    description:
      "WhiteHouse.gov oversight and 'We the People' petition platform creation",
    logo: "/images/logos/white-house.png",
    order: 1,
  },
  {
    _id: "2",
    companyName: "U.S. State Department",
    description: "Led 140-person team, $40M digital modernization effort",
    logo: "/images/logos/state-department.png",
    order: 2,
  },
  {
    _id: "3",
    companyName: "The Atlantic",
    description: "CTO driving digital transformation",
    logo: "/images/logos/the-atlantic.png",
    order: 3,
  },
  {
    _id: "4",
    companyName: "Blue State Digital",
    description: "Built tech enabling $1.2B in campaign donations",
    logo: "/images/logos/blue-state-digital.png",
    order: 4,
  },
  {
    _id: "5",
    companyName: "Acquia",
    description: "Led $25M business unit for federal and enterprise clients",
    logo: "/images/logos/acquia.png",
    order: 5,
  },
  {
    _id: "6",
    companyName: "Edelman",
    description: "Oversaw $20M P&L in integrated marketing operations",
    logo: "/images/logos/edelman.png",
    order: 6,
  },
];

export function WhereIveWorked({ workplaces, urlFor }: WhereIveWorkedProps) {
  const displayWorkplaces =
    workplaces && workplaces.length > 0 ? workplaces : defaultWorkplaces;

  return (
    <section id="experience" className="py-16 md:py-24 bg-muted/50">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-12 text-center">
          Where I&apos;ve Worked
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {displayWorkplaces.map((workplace) => {
            const logoUrl =
              workplace.logo && urlFor
                ? typeof workplace.logo === "string"
                  ? workplace.logo
                  : urlFor(workplace.logo).url()
                : (workplace as { logo?: string }).logo || "";

            return (
              <div
                key={workplace._id}
                className="flex flex-col items-center text-center group border border-gray-300 p-4"
              >
                <div className="w-full aspect-[3/2] relative mb-4 flex items-center justify-center p-4">
                  {logoUrl && (
                    <Image
                      src={logoUrl}
                      alt={workplace.companyName}
                      fill
                      className="object-contain p-4"
                    />
                  )}
                </div>
                <h3 className="font-serif font-semibold text-lg mb-2">
                  {workplace.companyName}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {workplace.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
