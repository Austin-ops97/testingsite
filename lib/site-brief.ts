import type { DesignBrief } from "./design-brief-types";

export const siteBrief: DesignBrief = {
  "stack": "next",
  "intake": {
    "tagline": "Drive qualified product signups and demo requests from enterprise prospects",
    "industry": "construction",
    "avoidances": "Internal build — no fabricated testimonials, stats, or contact data beyond structured_entities.; Operator supplied structured_entities — use verbatim for contact, hours, services, and social links.",
    "audienceAge": "all-ages",
    "description": "SQYID is a software platform designed for technical evaluators and procurement teams comparing enterprise tools. The platform streamlines product evaluation with clear narrative structure, integrated social proof, and conversion-optimized user flows.",
    "primaryGoal": "leads",
    "businessName": "SQYID",
    "personalities": [
      "technical"
    ],
    "hasBrandColors": true,
    "targetAudience": "Technical evaluators, procurement managers, and economic buyers at mid-to-enterprise companies who need to assess, compare, and justify software purchases. These users value clear product narratives, verifiable social proof, and efficient evaluation processes.",
    "colorPreferences": "Deep neutral base (#0f172a) with a single electric accent (#6366f1). Max two colors — whitespace is the third element."
  },
  "palette": {
    "bg": "#0d0f0e",
    "cta": "#e86c20",
    "mode": "dark",
    "error": "#ef4444",
    "accent": "#e86c20",
    "border": "#2a3028",
    "ctaText": "#0a0a0a",
    "primary": "#f0ede8",
    "success": "#22c55e",
    "surface": "#161a18",
    "warning": "#f59e0b",
    "secondary": "#8a9086",
    "accentGlow": "#e86c2040",
    "surfaceAlt": "#1e2220",
    "accentLight": "#e86c201f",
    "gradientMesh": "radial-gradient(ellipse 80% 60% at 20% 10%, #e86c2014 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 80%, #2a30284d 0%, transparent 60%), #0d0f0e"
  },
  "clientId": "cmoqvrvvx0000lx0wzudbtznh",
  "fontPair": {
    "id": "bold-industrial",
    "bodyFont": {
      "family": "IBM Plex Sans",
      "weights": [
        "400",
        "500"
      ],
      "variable": "--font-body",
      "googleImport": "IBM_Plex_Sans"
    },
    "displayFont": {
      "family": "Bebas Neue",
      "weights": [
        "400"
      ],
      "variable": "--font-display",
      "googleImport": "Bebas_Neue"
    },
    "personality": [
      "bold",
      "construction",
      "auto",
      "industrial",
      "fitness",
      "home-services"
    ],
    "sampleHeadline": "WE BUILD. YOU WIN."
  },
  "siteType": "marketing",
  "colorMode": "dark",
  "mustHaves": [
    "expandable feature comparison matrix on product pages",
    "evaluation checklist component with progress tracking",
    "technical specification cards with hover-reveal details",
    "procurement timeline stepper showing evaluation phases",
    "contact form specifically for demo requests"
  ],
  "avoidances": [
    "do not use generic software screenshots or laptop mockups",
    "do not pair Bebas Neue with another display font in headers",
    "do not use orange CTAs everywhere — reserve accent for conversion moments",
    "do not create fake customer logos or testimonials",
    "do not use construction imagery — this is software for construction industry buyers"
  ],
  "generatedAt": "2026-05-04T07:32:34.933Z",
  "businessName": "SQYID",
  "cssVariables": ":root {\n  /* Palette */\n  --color-bg: #0d0f0e;\n  --color-surface: #161a18;\n  --color-surface-alt: #1e2220;\n  --color-border: #2a3028;\n  --color-primary: #f0ede8;\n  --color-secondary: #8a9086;\n  --color-accent: #e86c20;\n  --color-accent-light: #e86c201f;\n  --color-accent-glow: #e86c2040;\n  --color-cta: #e86c20;\n  --color-cta-text: #0a0a0a;\n  --color-success: #22c55e;\n  --color-warning: #f59e0b;\n  --color-error: #ef4444;\n\n  /* Gradient mesh (used as the hero background) */\n  --gradient-mesh: radial-gradient(ellipse 80% 60% at 20% 10%, #e86c2014 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 80%, #2a30284d 0%, transparent 60%), #0d0f0e;\n\n  /* Typography */\n  --font-display: \"Bebas Neue\", serif;\n  --font-body: \"IBM Plex Sans\", sans-serif;\n\n  /* Spacing scale */\n  --space-xs: 0.5rem;\n  --space-sm: 1rem;\n  --space-md: 1.5rem;\n  --space-lg: 2.5rem;\n  --space-xl: 4rem;\n  --space-2xl: 6rem;\n  --space-3xl: 8rem;\n\n  /* Border radius */\n  --radius-sm: 0.375rem;\n  --radius-md: 0.625rem;\n  --radius-lg: 1rem;\n  --radius-xl: 1.5rem;\n  --radius-full: 9999px;\n\n  /* Shadows */\n  --shadow-card: 0 4px 24px rgba(0,0,0,0.12), 0 1px 4px rgba(0,0,0,0.08);\n  --shadow-elevated: 0 12px 48px rgba(0,0,0,0.2), 0 4px 16px rgba(0,0,0,0.12);\n  --shadow-glow: 0 0 32px #e86c2040;\n\n  /* Transitions */\n  --transition-fast: 0.15s ease;\n  --transition-base: 0.25s ease;\n  --transition-slow: 0.4s ease;\n}",
  "layoutProfile": {
    "cardStyle": "filled",
    "ctaVariant": "split",
    "heroVariant": "split-left",
    "useAsymmetry": false,
    "footerColumns": 3,
    "sectionSpacing": "generous",
    "useDiagonalDividers": true,
    "useBackgroundTexture": true
  },
  "visionAnalysis": {
    "logoHasText": false,
    "moodSignals": [],
    "styleSignals": [],
    "contrastLevel": "medium",
    "backgroundType": "light",
    "dominantColors": [],
    "confidenceScore": 0,
    "logoDescription": "No logo provided",
    "colorTemperature": "neutral",
    "suggestedColorMode": "auto"
  },
  "designNarrative": "Raw industrial architecture with exposed grid systems and technical diagrams that mirror how procurement teams dissect software stacks. The Bebas Neue headlines cut through dense evaluation criteria like stamped steel specifications, while IBM Plex Sans delivers technical documentation in readable chunks. Signature treatment: comparison tables that expand vertically with hover states, mimicking the way evaluators drill into feature matrices.",
  "animationProfile": {
    "marquee": false,
    "hoverGlow": false,
    "intensity": "moderate",
    "cursorCustom": false,
    "scrollReveal": true,
    "hoverElevation": true,
    "pageLoadReveal": true,
    "counterAnimation": true,
    "transitionDuration": "0.25s"
  },
  "componentVariants": {
    "cta": "split",
    "hero": "split-left",
    "featureGrid": "filled",
    "testimonial": "quote-card",
    "processTimeline": "numbered-vertical"
  },
  "tailwindExtension": {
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
  },
  "accentUsageGuidance": "The orange accent (#e86c20) appears exclusively on primary conversion actions (demo requests, trial starts, contact forms) and active states in comparison tools. Never use it for decorative elements, icons, or secondary buttons. For non-conversion emphasis, use lighter shades of the surface color (#161a18) or pure white text. The accent should feel scarce and purposeful — when procurement teams see orange, they know it leads to the next step in their evaluation process."
};
