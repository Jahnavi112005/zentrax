export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#081120",
        teal: "#14b8a6",
        ink: "#d7e5f4",
        sand: "#f8f1e4",
        gold: "#b68d56",
        cream: "#fff8ec"
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Cormorant Garamond", "serif"]
      },
      boxShadow: {
        glass: "0 20px 80px rgba(15, 23, 42, 0.35)"
      },
      backgroundImage: {
        hero: "radial-gradient(circle at top left, rgba(20,184,166,0.20), transparent 30%), radial-gradient(circle at top right, rgba(56,189,248,0.18), transparent 20%), linear-gradient(135deg, rgba(8,17,32,1), rgba(15,23,42,0.95))",
        luxe: "linear-gradient(180deg, rgba(255,255,255,0.96) 0%, rgba(248,241,228,0.98) 52%, rgba(244,228,197,0.96) 100%)"
      }
    }
  },
  plugins: []
};
