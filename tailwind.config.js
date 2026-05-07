/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#ffffff",
        surface: "#ffffff",
        surface2: "#f4f4f5",   // zinc-100 — subtle off-white for inset blocks
        surface3: "#fafafa",   // zinc-50 — even subtler
        border: "#e4e4e7",
        muted: "#71717a",
        text: "#18181b",
        accent: "#ea580c",     // orange-600 — brand
        accentSoft: "#fff7ed", // orange-50 — soft tint
        success: "#16a34a",    // green-600 — done / on-track
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(234,88,12,0.2), 0 8px 32px -8px rgba(234,88,12,0.18)",
      },
    },
  },
  plugins: [],
};
