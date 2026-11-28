import { baseTheme } from "./baseTheme";

export const santhalTheme = {
  ...baseTheme,
  name: "santhal",

  // ===== BACKGROUND SYSTEM =====
  background: {
    primary: "#1A1F1A",
    secondary: "#232B23",
    overlayGradient: "to bottom, from-bg-primary/90 to-transparent",
    texture: "tribal-pattern"
  },

  // ===== TYPOGRAPHY SYSTEM =====
  typography: {
    headingFont: "'Syne', sans-serif",
    bodyFont: "'Outfit', sans-serif",
    headingWeight: "600",
    letterSpacing: "0.03em", // normal-wide
    maxWidth: "580px"
  },

  // ===== SPACING SYSTEM =====
  spacing: {
    sectionPadding: "py-22", // medium-large
    verticalSpacing: "space-y-14",
    density: "moderate"
  },

  // ===== MOTION SYSTEM =====
  motion: {
    duration: {
      fast: 0.35,
      medium: 0.5,
      slow: 0.7
    },
    type: "fade",
    hoverIntensity: "medium"
  },

  // ===== SURFACE SYSTEM =====
  surface: {
    cardStyle: "flat",
    shadowIntensity: "none",
    borderUsage: "thin"
  },

  // ===== COLOR SYSTEM =====
  colors: {
    // Background layers
    bgBase: "#1A1F1A",
    bgSection: "#232B23",
    bgOverlay: "from-bg-primary/90 to-transparent",

    // Text layers
    textPrimary: "#F0F4F0",
    textSecondary: "#C8D6C8",
    textHighlight: "#4CAF50", // accent

    // Accent layers
    accent: "#4CAF50",
    accentSoft: "#81C784",
    accentGlow: "#A5D6A7"
  },

  // ===== LAYOUT SYSTEM =====
  layout: {
    contentWidth: {
      narrow: "max-w-lg",
      medium: "max-w-xl",
      full: "max-w-4xl"
    },
    sectionLayout: {
      imageLeft: "grid grid-cols-1 gap-6 md:grid-cols-2 md:items-center",
      imageRight: "grid grid-cols-1 gap-6 md:grid-cols-2 md:grid-cols-reverse md:items-center",
      fullWidthImage: "flex items-center justify-center",
      gridBlock: "grid gap-6"
    }
  }
};