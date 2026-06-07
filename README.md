# Aryan Mehta Editorial Portfolio

A modern, minimal, light-themed personal website for a photographer and videographer. Built with Next.js 14 App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide icons, and Unsplash placeholder imagery.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Project Structure

```text
src/app
  globals.css         Global styles and smooth scrolling
  layout.tsx          Metadata and Google font setup
  page.tsx            Single-page section composition

src/components
  NavBar.tsx
  HeroSection.tsx
  PortfolioSection.tsx
  AboutSection.tsx
  ServicesSection.tsx
  TestimonialsSection.tsx
  ContactSection.tsx
  Footer.tsx
  FadeIn.tsx
  SectionHeading.tsx

src/lib
  content.ts          Names, links, images, packages, testimonials
  design-tokens.ts    Colors, font names, spacing, radius tokens
  utils.ts            Small className helper
```

## Swap Real Content

Update `src/lib/content.ts` for the photographer name, tagline, location, contact links, package details, testimonials, and all imagery. Portfolio images are remote Unsplash URLs; replace each `src` with either another remote image URL or a local image path.

For local images, place files in `public/images`, then use paths such as `/images/wedding-01.jpg` in `src/lib/content.ts`.

## Adjust The Visual System

Edit `src/lib/design-tokens.ts` to change the palette, spacing, radii, or font names. The current accent is muted sage green (`#8A9A7B`) against warm editorial whites and creams.

Fonts are configured in `src/app/layout.tsx` with `Playfair Display` for display type and `Figtree` for body text.

## Sections

- Full-viewport image-led hero with anchor navigation
- Filterable portfolio grid with animated image reveals
- About split layout with portrait and stats
- Three service packages with one highlighted option
- Horizontal testimonial strip
- Booking form with WhatsApp, Instagram, and YouTube links
- Minimal footer
