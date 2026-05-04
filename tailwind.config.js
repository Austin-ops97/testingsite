/** @type {import('tailwindcss').Config} */
const extension = {
  "colors": {
    "sqyid-bg": "#0d0f0e",
    "sqyid-cta": "#e86c20",
    "sqyid-accent": "#e86c20",
    "sqyid-border": "#2a3028",
    "sqyid-primary": "#f0ede8",
    "sqyid-surface": "#161a18",
    "sqyid-cta-text": "#0a0a0a",
    "sqyid-secondary": "#8a9086",
    "sqyid-surface-alt": "#1e2220",
    "sqyid-accent-light": "#e86c201f"
  },
  "fontFamily": {
    "body": "var(--font-body)",
    "display": "var(--font-display)"
  }
};

module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      ...extension,
      backgroundImage: {
        "gradient-mesh": "var(--gradient-mesh)"
      }
    }
  },
  plugins: []
};
