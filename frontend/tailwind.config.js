/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Refined neutral obsidian-zinc & subtle blue SaaS palette
        canvas: '#09090B',
        surface: '#0E0F12',
        card: '#111216',
        'card-hover': '#16181D',
        brandPrimary: '#2563EB',
        brandSecondary: '#3B82F6',
        brandCyan: '#38BDF8',
        darkBg: '#09090B',
        darkSurface: '#0E0F12',
        darkCard: '#111216',
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        glass: '0 1px 2px rgba(0, 0, 0, 0.35), 0 8px 24px -12px rgba(0, 0, 0, 0.6)',
        panel: '0 1px 0 0 rgba(255, 255, 255, 0.04) inset, 0 12px 32px -12px rgba(0, 0, 0, 0.55)',
        subtle: '0 1px 2px 0 rgba(0, 0, 0, 0.3)',
        glowIndigo: '0 1px 2px 0 rgba(0, 0, 0, 0.4)',
        glowCyan: '0 1px 2px 0 rgba(0, 0, 0, 0.4)',
      },
      borderRadius: {
        DEFAULT: '0.375rem',
      },
    },
  },
  plugins: [],
}
