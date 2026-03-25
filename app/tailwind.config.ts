import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    // Yeh line sabse important hai! Yeh aapke 'app' folder ki CSS read karegi
    "./app/**/*.{js,ts,jsx,tsx,mdx}", 
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "tertiary": "#745b00",
        "surface-container-low": "#f2f3fa",
        "on-error-container": "#93000a",
        "surface-bright": "#f9f9ff",
        "on-surface": "#191c20",
        "inverse-surface": "#2e3036",
        "surface-container-highest": "#e1e2e9",
        "secondary": "#36637f",
        "background": "#f9f9ff",
        "surface-variant": "#e1e2e9",
        "error-container": "#ffdad6",
        "error": "#ba1a1a",
        "on-secondary-container": "#35627d",
        "on-background": "#191c20",
        "tertiary-fixed": "#ffe08b",
        "surface-tint": "#365da5",
        "inverse-primary": "#aec6ff",
        "surface-container-high": "#e7e8ef",
        "primary-container": "#053a81",
        "secondary-fixed": "#c6e7ff",
        "on-tertiary": "#ffffff",
        "secondary-fixed-dim": "#9fcceb",
        "on-primary-container": "#83a7f4",
        "on-error": "#ffffff",
        "primary-fixed": "#d8e2ff",
        "outline-variant": "#c3c6d2",
        "on-tertiary-fixed-variant": "#584400",
        "on-primary-fixed-variant": "#18448b",
        "on-secondary-fixed": "#001e2e",
        "surface-container-lowest": "#ffffff",
        "surface": "#f9f9ff",
        "surface-container": "#ededf4",
        "on-primary-fixed": "#001a42",
        "tertiary-fixed-dim": "#f1c100",
        "surface-dim": "#d9dae0",
        "primary-fixed-dim": "#aec6ff",
        "on-secondary": "#ffffff",
        "tertiary-container": "#d0a600",
        "secondary-container": "#b0ddfd",
        "on-tertiary-container": "#4f3d00",
        "outline": "#747782",
        "on-surface-variant": "#434751",
        "on-secondary-fixed-variant": "#1a4b66",
        "on-primary": "#ffffff",
        "on-tertiary-fixed": "#241a00",
        "primary": "#002559",
        "inverse-on-surface": "#eff0f7"
      },
      fontFamily: {
        headline: ["Plus Jakarta Sans", "sans-serif"],
        body: ["Inter", "sans-serif"],
        label: ["Space Grotesk", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "1rem", 
        "lg": "2rem", 
        "xl": "3rem", 
        "full": "9999px"
      },
    },
  },
  plugins: [],
};
export default config;