import { baseTheme } from "./baseTheme";

export const kalingaTheme = {
  ...baseTheme,
  name: "kalinga",

  colors: {
    bgPrimary: "#0A1A2A",
    bgSecondary: "#142A3A",
    textPrimary: "#E6F0FA",
    textSecondary: "#B0C4DE",
    borderColor: "#284A6A",
    accent: "#1E90FF",
  },

  typography: {
    headingFont: "'Syne', sans-serif",
    bodyFont: "'Outfit', sans-serif",
    letterSpacing: "0.02em",
  },

  motion: {
    duration: 0.5,
    ease: "easeOut",
  },

  layout: {
    sectionSpacing: "py-20",
    density: "moderate",
  },

  texture: "wave",
};