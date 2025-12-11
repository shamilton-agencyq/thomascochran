import type { Service } from "@/lib/sanity/types";

interface WhoIWorkWithProps {
  services?: Service[];
}

const defaultServices: Service[] = [
  {
    _id: "1",
    title: "Founders in Transition",
    subtitle: "Build trust by leading with humility",
    description:
      "Sharpen structure, clarify direction, and align teams with purpose.",
    icon: "users",
    order: 1,
  },
  {
    _id: "2",
    title: "Executives Under Pressure",
    subtitle: "Demonstrate the value of nuanced risk",
    description:
      "Steady teams, separate urgency from noise, and lead decisively.",
    icon: "briefcase",
    order: 2,
  },
  {
    _id: "3",
    title: "Operators Facing Complexity",
    subtitle: "Use technology to unlock potential",
    description:
      "Streamline workflows and adopt better tools.",
    icon: "cog",
    order: 3,
  },
];

export function WhoIWorkWith({ services }: WhoIWorkWithProps) {
  const displayServices = services && services.length > 0 ? services : defaultServices;

  return (
    <section id="services" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-12 text-center">
          Who I Work With
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {displayServices.map((service) => (
            <div
              key={service._id}
              className="border border-gray-300 p-6 flex flex-col"
            >
              <h3 className="font-serif text-xl font-semibold text-foreground">
                {service.title}
              </h3>
              <div className="w-8 h-0.5 bg-blue-600 my-4" />
              {service.subtitle && (
                <p className="font-semibold text-foreground mb-3">
                  {service.subtitle}
                </p>
              )}
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
