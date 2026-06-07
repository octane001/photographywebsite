"use client";

import { FormEvent, useState } from "react";
import { Instagram, MessageCircle, Send, Youtube } from "lucide-react";
import { site } from "@/lib/content";
import { FadeIn } from "./FadeIn";
import { SectionHeading } from "./SectionHeading";

const inputClass =
  "w-full border-0 border-b border-line bg-transparent px-0 py-4 text-base text-ink outline-none transition-colors duration-300 placeholder:text-muted/70 focus:border-accent";

export function ContactSection() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <section id="contact" className="scroll-mt-20 bg-base py-section">
      <div className="mx-auto grid max-w-7xl gap-12 px-gutter lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <FadeIn>
          <SectionHeading
            eyebrow="Contact"
            title="Tell me what you are planning."
            description="For weddings, portraits, events, and brand films, share a few details and I will reply with availability and next steps."
          />

          <div className="mt-10 space-y-5 text-muted">
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-pill border border-accent bg-accentSoft px-5 py-3 text-sm text-ink transition-colors duration-300 hover:bg-base"
            >
              <MessageCircle size={17} aria-hidden="true" />
              WhatsApp Aryan
            </a>

            <div className="flex items-center gap-4">
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-pill border border-line text-muted transition-colors duration-300 hover:border-accent hover:text-accent"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={site.youtube}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-pill border border-line text-muted transition-colors duration-300 hover:border-accent hover:text-accent"
                aria-label="YouTube"
              >
                <Youtube size={19} />
              </a>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <form className="grid gap-6" onSubmit={handleSubmit}>
            <div className="grid gap-6 sm:grid-cols-2">
              <label>
                <span className="text-sm text-muted">Name</span>
                <input
                  className={inputClass}
                  type="text"
                  name="name"
                  placeholder="Your name"
                  required
                />
              </label>
              <label>
                <span className="text-sm text-muted">Email</span>
                <input
                  className={inputClass}
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                />
              </label>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <label>
                <span className="text-sm text-muted">Event Type</span>
                <select className={inputClass} name="eventType" required>
                  <option value="">Select one</option>
                  <option>Wedding</option>
                  <option>Portraits</option>
                  <option>Brand Film</option>
                  <option>Event</option>
                  <option>Other</option>
                </select>
              </label>
              <label>
                <span className="text-sm text-muted">Date</span>
                <input className={inputClass} type="date" name="date" required />
              </label>
            </div>

            <label>
              <span className="text-sm text-muted">Message</span>
              <textarea
                className={`${inputClass} min-h-36 resize-y`}
                name="message"
                placeholder="A few details about the shoot"
                required
              />
            </label>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-pill bg-accent px-6 py-3 text-sm text-paper transition-colors duration-300 hover:bg-accent/90"
              >
                <Send size={16} aria-hidden="true" />
                Send Inquiry
              </button>
              {sent ? (
                <p className="text-sm text-accent">
                  Thank you. Aryan will reply soon.
                </p>
              ) : null}
            </div>
          </form>
        </FadeIn>
      </div>
    </section>
  );
}
