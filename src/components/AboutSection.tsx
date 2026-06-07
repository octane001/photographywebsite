import Image from "next/image";
import { aboutImage, blurDataUrl, site, stats } from "@/lib/content";
import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 bg-cream py-section">
      <div className="mx-auto grid max-w-7xl gap-12 px-gutter lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20">
        <FadeIn>
          <div className="relative aspect-[4/5] overflow-hidden bg-base">
            <Image
              src={aboutImage.src}
              alt={aboutImage.alt}
              fill
              placeholder="blur"
              blurDataURL={blurDataUrl}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <SectionHeading
            eyebrow="About"
            title={`Based in ${site.location}, working wherever the story is.`}
          />

          <div className="mt-8 max-w-prose space-y-5 text-lg leading-8 text-muted">
            <p>
              I photograph people in the small in-between moments: a hand finding
              another hand, late afternoon light on a face, the breath before a
              room starts laughing.
            </p>
            <p>
              My work blends editorial calm with documentary instinct, so your
              photographs and films feel considered, warm, and unmistakably yours.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-3 divide-x divide-line border-y border-line py-7">
            {stats.map((stat) => (
              <div key={stat.label} className="px-4 first:pl-0 last:pr-0">
                <p className="font-display text-4xl leading-none text-ink md:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
