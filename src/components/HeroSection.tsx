"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { blurDataUrl, heroImage, site } from "@/lib/content";

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-base"
      aria-label="Hero"
    >
      <Image
        src={heroImage.src}
        alt={heroImage.alt}
        fill
        priority
        placeholder="blur"
        blurDataURL={blurDataUrl}
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-base/55" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-gutter pb-24 pt-32">
        <motion.div
          className="max-w-4xl"
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-6 text-sm uppercase text-accent">{site.location}</p>
          <h1 className="font-display text-6xl leading-none text-ink text-balance sm:text-7xl md:text-8xl lg:text-9xl">
            {site.name}
          </h1>
          <p className="mt-8 max-w-xl text-xl leading-8 text-muted md:text-2xl">
            {site.tagline}
          </p>
        </motion.div>
      </div>

      <a
        href="#work"
        className="absolute bottom-8 left-1/2 z-10 inline-flex -translate-x-1/2 flex-col items-center gap-3 text-xs text-muted transition-colors duration-300 hover:text-ink"
        aria-label="Scroll to portfolio"
      >
        <span>Scroll</span>
        <motion.span
          aria-hidden="true"
          animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex h-9 w-9 items-center justify-center rounded-pill border border-line bg-base/70"
        >
          <ArrowDown size={15} />
        </motion.span>
      </a>
    </section>
  );
}
