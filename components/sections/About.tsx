import Image from "next/image";
import { PortableText } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/types";
import type { SanityImage } from "@/lib/sanity/types";
import { urlFor } from "@/lib/sanity/client";

interface AboutProps {
  title?: string;
  tagline?: string;
  biography?: PortableTextBlock[];
  profileImage?: SanityImage;
}

const defaultTagline = "Credibility is not something you're given. It's something you earn by listening first, then leading.";

const defaultBiography = `Tom Cochran is an executive advisor working at the intersection of trust, technology, and transformation. His career spans technology, government, and media roles including presidential appointee in the Obama White House and U.S. State Department, plus CTO of The Atlantic. He was the first engineer at a digital firm powering $1.2 billion in grassroots fundraising for two presidential campaigns. His insights appear in Harvard Business Review and The Washington Post. He currently advises executives managing high-stakes growth and transition.`;

export function About({ title = "About Me", tagline, biography, profileImage }: AboutProps) {
  const hasImage = !!profileImage;
  const displayTagline = tagline || defaultTagline;

  return (
    <section id="about" className="py-16 md:py-24 bg-muted/50">
      <div className="container mx-auto px-4 md:px-6">
        {hasImage ? (
          // Split layout with image on left, stacked content on right
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start max-w-6xl mx-auto">
            <div className="relative aspect-[4/5] md:aspect-[3/4] rounded-lg overflow-hidden">
              <Image
                src={urlFor(profileImage).width(800).quality(85).url()}
                alt={title}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col">
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold mb-6">
                {title}
              </h2>
              <p className="text-xl md:text-2xl font-semibold text-foreground mb-8 leading-relaxed">
                {displayTagline}
              </p>
              <div className="prose prose-lg prose-slate text-muted-foreground leading-relaxed space-y-4">
                {biography ? (
                  <PortableText value={biography} />
                ) : (
                  <p>{defaultBiography}</p>
                )}
              </div>
            </div>
          </div>
        ) : (
          // Centered text-only layout with stacked structure
          <div className="mx-auto max-w-3xl">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold mb-6 text-center">
              {title}
            </h2>
            <p className="text-xl md:text-2xl font-semibold text-foreground mb-8 text-center leading-relaxed">
              {displayTagline}
            </p>
            <div className="prose prose-lg prose-slate mx-auto text-muted-foreground leading-relaxed">
              {biography ? (
                <PortableText value={biography} />
              ) : (
                <p>{defaultBiography}</p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
