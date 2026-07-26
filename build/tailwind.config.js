/** Precompiled Tailwind build for Wirral Hairdressers.
 *  Mirrors the theme that previously lived in the inline Play-CDN config so the
 *  compiled stylesheet is visually identical. Rebuild with: npm run build
 */
module.exports = {
  content: ["../index.html"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "surface-dim": "#dadada",
        "tertiary-container": "#323230",
        "secondary": "#735a3a",
        "on-secondary-fixed-variant": "#594325",
        "on-primary": "#ffffff",
        "on-secondary": "#ffffff",
        "inverse-on-surface": "#f0f1f1",
        "on-primary-fixed-variant": "#524343",
        "surface-container-high": "#e8e8e8",
        "error-container": "#ffdad6",
        "on-primary-container": "#a99696",
        "on-tertiary-fixed": "#1c1c1a",
        "outline-variant": "#d2c3c3",
        "surface-variant": "#e2e2e2",
        "on-secondary-fixed": "#291801",
        "on-primary-fixed": "#241919",
        "on-tertiary-fixed-variant": "#474744",
        "on-background": "#1a1c1c",
        "surface-container": "#eeeeee",
        "on-error": "#ffffff",
        "inverse-surface": "#2f3131",
        "surface-bright": "#f9f9f9",
        "primary-container": "#3c2f2f",
        "surface-tint": "#6a5b5b",
        "error": "#ba1a1a",
        "background": "#f9f9f9",
        "secondary-container": "#fddab2",
        "surface-container-lowest": "#ffffff",
        "on-secondary-container": "#785e3e",
        "on-tertiary-container": "#9b9a96",
        "tertiary-fixed": "#e5e2de",
        "surface-container-highest": "#e2e2e2",
        "inverse-primary": "#d6c2c1",
        "tertiary": "#1d1d1b",
        "on-tertiary": "#ffffff",
        "primary": "#261a1a",
        "on-surface-variant": "#4e4444",
        "tertiary-fixed-dim": "#c8c6c2",
        "on-surface": "#1a1c1c",
        "secondary-fixed-dim": "#e2c19b",
        "secondary-fixed": "#ffddb6",
        "primary-fixed-dim": "#d6c2c1",
        "primary-fixed": "#f3dedd",
        "surface-container-low": "#f3f3f4",
        "surface": "#f9f9f9",
        "outline": "#807474",
        "on-error-container": "#93000a"
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px"
      },
      spacing: {
        "section-gap": "128px",
        "margin-mobile": "24px",
        "container-max": "1200px",
        "margin-desktop": "64px",
        "gutter": "24px",
        "unit": "8px"
      },
      fontFamily: {
        "headline-sm": ["Libre Caslon Text"],
        "headline-md": ["Libre Caslon Text"],
        "label-sm": ["Hanken Grotesk"],
        "display-lg-mobile": ["Libre Caslon Text"],
        "body-lg": ["Hanken Grotesk"],
        "label-md": ["Hanken Grotesk"],
        "display-lg": ["Libre Caslon Text"],
        "body-md": ["Hanken Grotesk"]
      },
      fontSize: {
        "headline-sm": ["24px", { lineHeight: "1.3", fontWeight: "400" }],
        "headline-md": ["32px", { lineHeight: "1.2", fontWeight: "400" }],
        "label-sm": ["12px", { lineHeight: "1.4", letterSpacing: "0.08em", fontWeight: "500" }],
        "display-lg-mobile": ["40px", { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "400" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "label-md": ["14px", { lineHeight: "1.4", letterSpacing: "0.05em", fontWeight: "600" }],
        "display-lg": ["64px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "1.6", fontWeight: "400" }]
      }
    }
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/container-queries")
  ]
};
