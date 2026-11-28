import { baseTheme } from "./baseTheme";

export const todaTheme = {
  ...baseTheme,
  name: "toda",

  colors: {
    bgPrimary: "#0D0D0D",
    bgSecondary: "#1A1A1A",
    textPrimary: "#E0E0E0",
    textSecondary: "#B0B0B0",
    borderColor: "#2A2A2A",
    accent: "#FFD700",
  },

  typography: {
    headingFont: "'Syne', sans-serif",
    bodyFont: "'Outfit', sans-serif",
    letterSpacing: "0",
  },

  motion: {
    duration: 0.6,
    ease: "easeOut",
  },

  layout: {
    sectionSpacing: "py-18",
    density: "relaxed",
  },

  texture: "none",
};