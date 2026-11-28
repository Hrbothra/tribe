import { baseTheme } from "./baseTheme";

export const bondaTheme = {
  ...baseTheme,
  name: "bonda",

  // ===== BACKGROUND SYSTEM =====
  background: {
    primary: "#1C0A0A",
    secondary: "#2A0F0F",
    overlayGradient: "to bottom, from-bg-primary/90 to-transparent",
    texture: "grain-dark"
  },

  // ===== TYPOGRAPHY SYSTEM =====
  typography: {
    headingFont: "'Syne', sans-serif",
    bodyFont: "'Outfit', sans-serif",
    headingWeight: "800",
    letterSpacing: "0.05em", // wide
    maxWidth: "650px"
  },

  // ===== SPACING SYSTEM =====
  spacing: {
    sectionPadding: "py-24", // large
    verticalSpacing: "space-y-16",
    density: "compact"
  },

  // ===== MOTION SYSTEM =====
  motion: {
    duration: {
      fast: 0.3,
      medium: 0.4,
      slow: 0.6
    },
    type: "fade",
    hoverIntensity: "subtle"
  },

  // ===== SURFACE SYSTEM =====
  surface: {
    cardStyle: "elevated",
    shadowIntensity: "soft",
    borderUsage: "highlighted"
  },

  // ===== COLOR SYSTEM =====
  colors: {
    // Background layers
    bgBase: "#1C0A0A",
    bgSection: "#2A0F0F",
    bgOverlay: "from-bg-primary/90 to-transparent",

    // Text layers
    textPrimary: "#FDEDED",
    textSecondary: "#D6BABA",
    textHighlight: "#7F1D1D", // accent

    // Accent layers
    accent: "#7F1D1D",
    accentSoft: "#9E3B3B",
    accentGlow: "#BE4B4B"
  },

  // ===== LAYOUT SYSTEM =====
  layout: {
    contentWidth: {
      narrow: "max-w-lg",
      medium: "max-w-xl",
      full: "max-w-4xl"
    },
    sectionLayout: {
      imageLeft: "grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center",
      imageRight: "grid grid-cols-1 gap-8 md:grid-cols-2 md:grid-cols-reverse md:items-center",
      fullWidthImage: "flex items-center justify-center",
      gridBlock: "grid gap-8"
    }
  }
};