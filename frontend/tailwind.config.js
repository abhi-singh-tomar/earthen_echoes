/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
    './src/**/*.{js,jsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "var(--color-border)", /* primary-20 */
        input: "var(--color-input)", /* warm-white */
        ring: "var(--color-ring)", /* warm-ochre */
        background: "var(--color-background)", /* warm-white */
        foreground: "var(--color-foreground)", /* rich-brown */
        primary: {
          DEFAULT: "var(--color-primary)", /* warm-ochre */
          foreground: "var(--color-primary-foreground)", /* white */
        },
        secondary: {
          DEFAULT: "var(--color-secondary)", /* forest-green */
          foreground: "var(--color-secondary-foreground)", /* white */
        },
        destructive: {
          DEFAULT: "var(--color-destructive)", /* earthy-red-brown */
          foreground: "var(--color-destructive-foreground)", /* white */
        },
        muted: {
          DEFAULT: "var(--color-muted)", /* subtle-depth */
          foreground: "var(--color-muted-foreground)", /* text-secondary */
        },
        accent: {
          DEFAULT: "var(--color-accent)", /* golden-highlight */
          foreground: "var(--color-accent-foreground)", /* rich-brown */
        },
        popover: {
          DEFAULT: "var(--color-popover)", /* subtle-depth */
          foreground: "var(--color-popover-foreground)", /* rich-brown */
        },
        card: {
          DEFAULT: "var(--color-card)", /* subtle-depth */
          foreground: "var(--color-card-foreground)", /* rich-brown */
        },
        success: {
          DEFAULT: "var(--color-success)", /* natural-green */
          foreground: "var(--color-success-foreground)", /* white */
        },
        warning: {
          DEFAULT: "var(--color-warning)", /* warm-amber */
          foreground: "var(--color-warning-foreground)", /* rich-brown */
        },
        error: {
          DEFAULT: "var(--color-error)", /* earthy-red-brown */
          foreground: "var(--color-error-foreground)", /* white */
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "serif"], /* crimson-text */
        body: ["var(--font-body)", "sans-serif"], /* inter */
        sans: ["var(--font-body)", "sans-serif"], /* inter */
        serif: ["var(--font-heading)", "serif"], /* crimson-text */
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      spacing: {
        '13': '3.25rem', /* golden-ratio-spacing */
        '21': '5.25rem', /* golden-ratio-spacing */
        '34': '8.5rem', /* golden-ratio-spacing */
        '55': '13.75rem', /* golden-ratio-spacing */
      },
      boxShadow: {
        'warm': 'var(--shadow-warm)', /* warm-shadow */
        'soft': 'var(--shadow-soft)', /* soft-shadow */
        'organic': '0 4px 20px rgba(139, 69, 19, 0.15)', /* organic-shadow */
      },
      animation: {
        'gentle-bounce': 'gentle-bounce 2s infinite',
        'draw-in': 'draw-in 0.5s ease-out forwards',
        'fade-up': 'fade-up 0.6s ease-out forwards',
        'pulse-warm': 'pulse-warm 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        'gentle-bounce': {
          '0%, 20%, 53%, 80%, 100%': {
            transform: 'translate3d(0, 0, 0)',
          },
          '40%, 43%': {
            transform: 'translate3d(0, -8px, 0)',
          },
          '70%': {
            transform: 'translate3d(0, -4px, 0)',
          },
          '90%': {
            transform: 'translate3d(0, -2px, 0)',
          },
        },
        'draw-in': {
          from: {
            'stroke-dasharray': '1000',
            'stroke-dashoffset': '1000',
          },
          to: {
            'stroke-dasharray': '1000',
            'stroke-dashoffset': '0',
          },
        },
        'fade-up': {
          from: {
            opacity: '0',
            transform: 'translateY(30px)',
          },
          to: {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        'pulse-warm': {
          '0%, 100%': {
            opacity: '1',
          },
          '50%': {
            opacity: '0.7',
          },
        },
      },
      backdropBlur: {
        'xs': '2px',
      },
      transitionTimingFunction: {
        'organic': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)', /* organic-easing */
      },
      gridTemplateColumns: {
        'organic': '1fr 1.2fr 0.8fr', /* organic-grid */
        'hero-split': '3fr 2fr', /* hero-layout */
        'product-grid': 'repeat(auto-fit, minmax(280px, 1fr))', /* product-grid */
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
  ],
}