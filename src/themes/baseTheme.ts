export const baseTheme = {
  name: "base",

  // ===== BACKGROUND SYSTEM =====
  background: {
    primary: "#020617",          // --bg-primary
    secondary: "#0F172A",        // --bg-secondary
    overlayGradient: "to bottom, from-bg-primary/90 to-transparent", // for image overlays
    texture: "none"              // CSS class for texture overlay
  },

  // ===== TYPOGRAPHY SYSTEM =====
  typography: {
    headingFont: "'Syne', sans-serif",
    bodyFont: "'Outfit', sans-serif",
    headingWeight: "700",        // 600, 700, or 800
    letterSpacing: "0",          // tight: -0.025em, normal: 0, wide: 0.025em
    maxWidth: "600px"            // max width for paragraph containers
  },

  // ===== SPACING SYSTEM =====
  spacing: {
    sectionPadding: "py-16",     // e.g., py-8 (compact), py-16 (default), py-24 (large)
    verticalSpacing: "space-y-12", // space between elements in a section
    density: "comfortable"       // tight, comfortable, relaxed
  },

  // ===== MOTION SYSTEM =====
  motion: {
    duration: {
      fast: 0.3,
      medium: 0.5,
      slow: 0.8
    },
    type: "fade",                // fade, slide, sharp-cut
    hoverIntensity: "subtle"     // subtle, strong
  },

  // ===== SURFACE SYSTEM =====
  surface: {
    cardStyle: "elevated",       // flat, bordered, elevated
    shadowIntensity: "soft",     // none, soft, strong
    borderUsage: "thin"          // none, thin, highlighted
  },

  // ===== COLOR SYSTEM =====
  colors: {
    // Background layers
    bgBase: "#020617",           // base background
    bgSection: "#0F172A",        // section background (alternate)
    bgOverlay: "bg-primary/90",  // overlay gradient for images (will be used in gradient)

    // Text layers
    textPrimary: "#E2E8F0",      // primary text
    textSecondary: "#94A3B8",    // secondary text (muted)
    textHighlight: "#F59E0B",    // highlight text (accent usage)

    // Accent layers
    accent: "#F59E0B",           // main accent (buttons, highlights)
    accentSoft: "#FBBF24",       // soft accent (background tints)
    accentGlow: "#FCD34D"        // glow color (for hover effects)
  },

  // ===== LAYOUT SYSTEM =====
  layout: {
    // Content width variants
    contentWidth: {
      narrow: "max-w-xl",
      medium: "max-w-2xl",
      full: "max-w-6xl"
    },
    // Section layout variants
    sectionLayout: {
      imageLeft: "grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center",
      imageRight: "grid grid-cols-1 gap-8 md:grid-cols-2 md:grid-cols-reverse md:items-center",
      fullWidthImage: "flex items-center justify-center",
      gridBlock: "grid gap-6"
    }
  }
};