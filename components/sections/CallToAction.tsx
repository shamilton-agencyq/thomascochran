import Image from "next/image";
import { Button } from "@/components/ui/button";
import type { SanityImage } from "@/lib/sanity/types";
import { urlFor } from "@/lib/sanity/client";

interface CallToActionProps {
  contactEmail?: string;
  backgroundImage?: SanityImage;
}

export function CallToAction({
  contactEmail = "hello@thomascochran.com",
  backgroundImage,
}: CallToActionProps) {
  const hasBackground = !!backgroundImage;

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background Image */}
      {backgroundImage && (
        <Image
          src={urlFor(backgroundImage).width(1920).quality(85).url()}
          alt=""
          fill
          className="object-cover"
        />
      )}

      {/* Overlay for readability */}
      {hasBackground && (
        <div className="absolute inset-0 bg-black/60" />
      )}

      <div className={`container mx-auto px-4 md:px-6 text-center relative z-10`}>
        <h2 className={`font-serif text-3xl md:text-4xl font-semibold mb-6 ${hasBackground ? "text-white" : "text-foreground"}`}>
          Let&apos;s Start a Conversation
        </h2>
        <p className={`text-lg mb-8 max-w-2xl mx-auto ${hasBackground ? "text-white/80" : "text-muted-foreground"}`}>
          I take on a limited number of advisory and speaking engagements each year. If you&apos;re facing a key decision or preparing for change, feel free to reach out.
        </p>
        <Button asChild size="lg" className="text-lg px-10 py-6 rounded-md">
          <a href={`mailto:${contactEmail}`}>
            Get In Touch
          </a>
        </Button>
      </div>
    </section>
  );
}
