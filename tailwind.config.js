/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f2f5ff",
          100: "#e6ebff",
          200: "#c4ccff",
          300: "#9aa9ff",
          400: "#6d82ff",
          500: "#425dff",
          600: "#2c45e6",
          700: "#1f339e",
          800: "#1a2b7a",
          900: "#101a47"
        },
        accent: {
          50: "#ecfdf5",
          100: "#d1fae5",
          200: "#a7f3d0",
          300: "#6ee7b7",
          400: "#34d399",
          500: "#10b981",
          600: "#059669",
          700: "#047857",
          800: "#065f46",
          900: "#064e3b"
        },
        dark: "#0a0e27"
      },
      backgroundImage: {
        'gradient-mesh': "radial-gradient(120% 120% at 10% 20%, rgba(66,93,255,0.35), transparent 60%), radial-gradient(140% 120% at 90% 10%, rgba(16,185,129,0.35), transparent 60%), radial-gradient(140% 160% at 50% 80%, rgba(99,102,241,0.35), transparent 70%)"
      },
      fontFamily: {
        display: ["'Poppins'", "var(--font-sans)", "system-ui"],
        body: ["'Inter'", "var(--font-sans)", "system-ui"],
      },
      boxShadow: {
        glass: "0 20px 45px -20px rgba(66,93,255,0.65)",
      }
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
};
