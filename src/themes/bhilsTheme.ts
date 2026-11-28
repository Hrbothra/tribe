import { baseTheme } from "./baseTheme";

export const bhilsTheme = {
  ...baseTheme,
  name: "bhils",

  colors: {
    bgPrimary: "#1B263B",
    bgSecondary: "#2C3E50",
    textPrimary: "#EDF2F4",
    textSecondary: "#CAD2C5",
    borderColor: "#3E5C76",
    accent: "#0E6655",
  },

  typography: {
    headingFont: "'Syne', sans-serif",
    bodyFont: "'Outfit', sans-serif",
    letterSpacing: "0.04em",
  },

  motion: {
    duration: 0.5,
    ease: "easeOut",
  },

  layout: {
    sectionSpacing: "py-20",
    density: "balanced",
  },

  texture: "geometric",
};