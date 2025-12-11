import type { SpeakingLocation, SanityFile } from "@/lib/sanity/types";
import { fileUrl } from "@/lib/sanity/client";

interface WhereIveSpokenProps {
  locations?: SpeakingLocation[];
  speakingVideo?: SanityFile;
}

const defaultLocations: SpeakingLocation[] = [
  { _id: "1", city: "Tallinn", country: "Estonia", order: 1 },
  { _id: "2", city: "Tokyo", country: "Japan", order: 2 },
  { _id: "3", city: "Wellington", country: "New Zealand", order: 3 },
  { _id: "4", city: "Dublin", country: "Ireland", order: 4 },
  { _id: "5", city: "Verona", country: "Italy", order: 5 },
  { _id: "6", city: "Biarritz", country: "France", order: 6 },
  { _id: "7", city: "Johannesburg", country: "South Africa", order: 7 },
  { _id: "8", city: "Dallas", country: "USA", order: 8 },
];

// Event details for each location (matching live site)
const eventDetails: Record<string, string> = {
  Tallinn: "Public Diplomacy in a Digital World, Estonian Ministry of Foreign Affairs",
  Tokyo: "ad:tech Tokyo, keynote speaker",
  Wellington: "New Zealand Parliament, private briefing",
  Dublin: "Dublin Tech Summit",
  Verona: "The Wine Industry of the Future, Italy's Wine Business Forum",
  Biarritz: "iMedia Brand Summit, keynote speaker",
  Johannesburg: "Digital Transformation Congress, IT News Africa",
  Dallas: "ISG Digital Business Summit, Information Services Group",
};

export function WhereIveSpoken({ locations, speakingVideo }: WhereIveSpokenProps) {
  const displayLocations =
    locations && locations.length > 0 ? locations : defaultLocations;

  const videoSrc = speakingVideo ? fileUrl(speakingVideo) : null;

  return (
    <section id="speaking" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-6">
            Where I&apos;ve Spoken
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Over the past decade, I&apos;ve spoken in more than 20 countries at events ranging from private briefings at the New Zealand Parliament to global stages like ad:tech Tokyo, the Dublin Tech Summit, and Estonia&apos;s Ministry of Foreign Affairs. If you&apos;re organizing a gathering and want to explore these themes, feel free to reach out.
          </p>
        </div>

        {/* Two-column layout: Video + Locations */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto items-start">
          {/* Video Column */}
          {videoSrc && (
            <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              >
                <source src={videoSrc} type="video/mp4" />
              </video>
            </div>
          )}

          {/* Locations List Column */}
          <div className="space-y-3">
            {displayLocations.map((location) => (
              <div key={location._id} className="text-muted-foreground">
                <span className="font-semibold text-foreground">{location.city}, {location.country}</span>
                {eventDetails[location.city] && (
                  <span className="text-muted-foreground"> — <em>{eventDetails[location.city]}</em></span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
