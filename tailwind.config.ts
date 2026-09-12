import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#070B12",
        surface: {
          DEFAULT: "#0F172A",
          elevated: "#152037",
          border: "#1E293B",
          subtle: "#0D1322",
        },
        brand: {
          gold: "#D97706",
          amber: "#F59E0B",
          wheat: "#FDE68A",
          navy: "#0E1A2F",
          emerald: "#10B981",
          cyan: "#06B6D4",
          indigo: "#6366F1",
          crimson: "#EF4444",
        },
        provenance: {
          verified: "#10B981",
          derived: "#0EA5E9",
          demo: "#F59E0B",
          ai: "#8B5CF6",
          user: "#EC4899",
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
        editorial: ["var(--font-serif)", "Georgia", "serif"],
      },
      animation: {
        'pulse-subtle': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
};
export default config;
