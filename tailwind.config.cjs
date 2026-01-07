/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}", "./ui/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        background: "var(--color-background)",
        bgMain: "#000000",
        card: "var(--color-card)",
        box: "var(--color-box)",
        boxOutline: "var(--color-box-outline)",
        border: "var(--color-border)",
        logoAccent: "#E5C68D",
        greenAccent: "#6EE7B7",
        redAccent: "#EF4444",
        textMuted: "#A1A1A1",
        textPrimary: "#FFFFFF",
      },
      fontFamily: {
        fira: ["var(--font-fira)"],
        "fira-semibold": ["var(--font-fira-semibold)"],
        "fira-bold": ["var(--font-fira-bold)"],
      },
      fontSize: {
        // New defaults
        small: ["12px", "16px"], // tiny
        "small-medium": ["14px", "20px"],
        medium: ["17px", "22px"],
        "medium-large": ["19px", "26px"],
        large: ["24px", "30px"],
        "huge": ["32px", "36px"],
        "very-huge": ["45px", "55px"],
        title: ["60px", "75px"], // huge,

        // Legacy aliases for compatibility
        normal: ["15px", "22px"],
        heading: ["22px", "30px"],
      },
    },
  },
  plugins: [],
};

