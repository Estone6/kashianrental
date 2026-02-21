/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        kcr: {
          bg: "#07070A",
          surface: "#0D0D12",
          gold: "#D4AF37",
          goldSoft: "#E6C76A",
          muted: "#A1A1AA",
          foreground: "#F5F5F5",
          border: "#27272A",
          ring: "rgba(212,175,55,0.35)",
        },
      },
      boxShadow: {
        gold: "0 0 0 1px rgba(212,175,55,0.25), 0 12px 40px rgba(0,0,0,0.55)",
        soft: "0 20px 60px rgba(0,0,0,0.55)",
      },
      backgroundImage: {
        "gold-glow":
          "radial-gradient(600px circle at 20% 10%, rgba(212,175,55,0.22), transparent 55%), radial-gradient(700px circle at 80% 30%, rgba(212,175,55,0.12), transparent 55%)",
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
        display: ["var(--font-display)", "ui-serif", "Georgia"],
        logo: ["var(--font-logo)", "ui-sans-serif", "system-ui"],
      },
    },
  },
  plugins: [],
};
