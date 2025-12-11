import Image from "next/image";
import type { SanityImage } from "@/lib/sanity/types";
import { urlFor } from "@/lib/sanity/client";

interface HeroProps {
  name?: string;
  tagline?: string;
  quote?: string;
  backgroundImage?: SanityImage;
}

export function Hero({ name, tagline, quote, backgroundImage }: HeroProps) {
  const defaultName = "Tom Cochran";
  const defaultTagline = "Strategic Tech Advisor to CEOs & Boards";
  const defaultQuote =
    "Credibility is not something you're given. It's something you earn by listening first, then leading.";

  const hasBackground = !!backgroundImage;

  return (
    <section className="relative py-20 md:py-32 lg:py-40 overflow-hidden">
      {/* Background Image */}
      {backgroundImage && (
        <Image
          src={urlFor(backgroundImage).width(1920).quality(85).url()}
          alt=""
          fill
          priority
          className="object-cover"
        />
      )}

      {/* Overlay for readability */}
      {hasBackground && (
        <div className="absolute inset-0 bg-black/50" />
      )}

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl text-left">
          {/* Name */}
          <p className={`text-lg md:text-xl lg:text-2xl mb-2 ${hasBackground ? "text-white/90" : "text-muted-foreground"}`}>
            {name || defaultName}
          </p>

          {/* Tagline */}
          <p className={`text-lg md:text-xl lg:text-2xl mb-6 ${hasBackground ? "text-white/90" : "text-muted-foreground"}`}>
            {tagline || defaultTagline}
          </p>

          {/* Line Separator */}
          <div className={`w-24 h-1 mb-8 ${hasBackground ? "bg-white/60" : "bg-primary"}`} />

          {/* Quote */}
          <blockquote className="relative">
            <h1 className={`font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight ${hasBackground ? "text-white" : "text-foreground"}`}>
              &ldquo;{quote || defaultQuote}&rdquo;
            </h1>
          </blockquote>
        </div>
      </div>
    </section>
  );
}
