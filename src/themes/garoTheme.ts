import { baseTheme } from "./baseTheme";

export const garoTheme = {
  ...baseTheme,
  name: "garo",

  // ===== BACKGROUND SYSTEM =====
  background: {
    primary: "#0F1A10",
    secondary: "#1A241A",
    overlayGradient: "to bottom, from-bg-primary/90 to-transparent",
    texture: "leaf-light"
  },

  // ===== TYPOGRAPHY SYSTEM =====
  typography: {
    headingFont: "'Syne', sans-serif",
    bodyFont: "'Outfit', sans-serif",
    headingWeight: "600",
    letterSpacing: "0.02em", // normal
    maxWidth: "620px"
  },

  // ===== SPACING SYSTEM =====
  spacing: {
    sectionPadding: "py-20", // medium-large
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
    type: "slide",
    hoverIntensity: "medium"
  },

  // ===== SURFACE SYSTEM =====
  surface: {
    cardStyle: "bordered",
    shadowIntensity: "soft",
    borderUsage: "thin"
  },

  // ===== COLOR SYSTEM =====
  colors: {
    // Background layers
    bgBase: "#0F1A10",
    bgSection: "#1A241A",
    bgOverlay: "from-bg-primary/90 to-transparent",

    // Text layers
    textPrimary: "#E8F5E9",
    textSecondary: "#A5D6A7",
    textHighlight: "#388E3C", // accent

    // Accent layers
    accent: "#388E3C",
    accentSoft: "#66BB6A",
    accentGlow: "#81C784"
  },

  // ===== LAYOUT SYSTEM =====
  layout: {
    contentWidth: {
      narrow: "max-w-lg",
      medium: "max-w-xl",
      full: "max-w-5xl"
    },
    sectionLayout: {
      imageLeft: "grid grid-cols-1 gap-6 md:grid-cols-2 md:items-center",
      imageRight: "grid grid-cols-1 gap-6 md:grid-cols-2 md:grid-cols-reverse md:items-center",
      fullWidthImage: "flex items-center justify-center",
      gridBlock: "grid gap-6"
    }
  }
};