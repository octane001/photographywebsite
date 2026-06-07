"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useMemo, useState } from "react";
import {
  blurDataUrl,
  portfolioFilters,
  portfolioItems,
  type PortfolioFilter
} from "@/lib/content";
import { cn } from "@/lib/utils";
import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";

const spanClasses = {
  standard: "min-h-[280px] sm:min-h-[340px]",
  wide: "min-h-[280px] sm:col-span-2 sm:min-h-[340px]",
  tall: "min-h-[420px] sm:row-span-2 sm:min-h-[620px]"
} as const;

export function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>("All");

  const filteredItems = useMemo(() => {
    if (activeFilter === "All") {
      return portfolioItems;
    }

    return portfolioItems.filter((item) => item.tags.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section id="work" className="scroll-mt-20 bg-base py-section">
      <div className="mx-auto max-w-7xl px-gutter">
        <FadeIn>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Work"
              title="A quiet frame for every story."
              description="Editorial portraits, intimate celebrations, and cinematic films shaped by natural light and patient observation."
            />

            <div
              className="flex gap-2 overflow-x-auto pb-1 no-scrollbar"
              aria-label="Portfolio filters"
            >
              {portfolioFilters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={cn(
                    "whitespace-nowrap rounded-pill border px-5 py-2 text-sm transition-colors duration-300",
                    activeFilter === filter
                      ? "border-accent bg-accentSoft text-ink"
                      : "border-line bg-transparent text-muted hover:border-stone hover:text-ink"
                  )}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </FadeIn>

        <motion.div
          layout
          className="mt-14 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.article
                layout
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 18 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "group relative overflow-hidden bg-cream",
                  spanClasses[item.span]
                )}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  placeholder="blur"
                  blurDataURL={blurDataUrl}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-soft group-hover:scale-[1.035]"
                />
                <div className="absolute inset-0 bg-accent/0 transition-colors duration-500 group-hover:bg-accent/20" />
                <div className="absolute inset-x-0 bottom-0 translate-y-3 p-6 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="inline-flex flex-col bg-base/90 px-4 py-3 backdrop-blur-sm">
                    <span className="font-display text-2xl leading-tight text-ink">
                      {item.title}
                    </span>
                    <span className="mt-1 text-sm text-muted">{item.category}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
