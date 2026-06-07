export const designTokens = {
  colors: {
    base: "#FAFAF8",
    cream: "#F5F3EF",
    paper: "#FFFFFF",
    ink: "#2B2926",
    muted: "#746D64",
    stone: "#D8D1C8",
    line: "#E8E2DA",
    accent: "#8A9A7B",
    accentSoft: "#EEF2E8"
  },
  spacing: {
    section: "clamp(5rem, 9vw, 8.5rem)",
    gutter: "clamp(1.25rem, 4vw, 4rem)",
    prose: "42rem"
  },
  radius: {
    card: "8px",
    pill: "999px"
  },
  fonts: {
    display: "Playfair Display",
    body: "Figtree"
  }
} as const;

export type DesignTokens = typeof designTokens;
