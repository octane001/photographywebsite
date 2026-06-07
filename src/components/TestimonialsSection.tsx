import { Star } from "lucide-react";
import { testimonials } from "@/lib/content";
import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";

export function TestimonialsSection() {
  return (
    <section className="bg-cream py-section" aria-label="Testimonials">
      <div className="mx-auto max-w-7xl px-gutter">
        <FadeIn>
          <SectionHeading
            eyebrow="Notes"
            title="Kind words from people in front of the lens."
          />
        </FadeIn>

        <div className="mt-12 flex snap-x gap-5 overflow-x-auto pb-4 no-scrollbar">
          {testimonials.map((testimonial, index) => (
            <FadeIn
              key={testimonial.name}
              delay={index * 0.08}
              className="min-w-[86%] snap-start sm:min-w-[31rem] lg:min-w-[36rem]"
            >
              <figure className="h-full border-l border-accent bg-base/45 px-8 py-7">
                <div className="font-display text-6xl leading-none text-accent">
                  “
                </div>
                <blockquote className="mt-1 text-xl leading-9 text-ink text-balance">
                  {testimonial.quote}
                </blockquote>
                <figcaption className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="font-medium text-ink">{testimonial.name}</p>
                    <p className="mt-1 text-sm text-muted">
                      {testimonial.detail}
                    </p>
                  </div>
                  <div className="flex text-accent" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        size={16}
                        fill="currentColor"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
