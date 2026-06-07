import { CalendarCheck, Check } from "lucide-react";
import { services } from "@/lib/content";
import { cn } from "@/lib/utils";
import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";

export function ServicesSection() {
  return (
    <section id="pricing" className="scroll-mt-20 bg-base py-section">
      <div className="mx-auto max-w-7xl px-gutter">
        <FadeIn>
          <SectionHeading
            eyebrow="Services & Pricing"
            title="Simple packages, thoughtfully made."
            description="Choose a starting point, then we can shape the session around the rhythm of your day."
            align="center"
          />
        </FadeIn>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {services.map((service, index) => (
            <FadeIn key={service.name} delay={index * 0.08}>
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-card border bg-paper p-7",
                  service.highlighted
                    ? "border-accent"
                    : "border-line"
                )}
              >
                {service.highlighted ? (
                  <p className="absolute right-5 top-5 rounded-pill bg-accentSoft px-3 py-1 text-xs text-accent">
                    Most Popular
                  </p>
                ) : null}

                <h3 className="font-display text-3xl leading-tight text-ink">
                  {service.name}
                </h3>
                <p className="mt-4 min-h-24 text-base leading-7 text-muted">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-3 text-sm text-muted">
                  {service.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-col gap-5 border-t border-line pt-6">
                  <p className="font-display text-4xl leading-none text-ink">
                    {service.price}
                  </p>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 rounded-pill bg-accent px-5 py-3 text-sm text-paper transition-colors duration-300 hover:bg-accent/90"
                  >
                    <CalendarCheck size={16} aria-hidden="true" />
                    Book This
                  </a>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
