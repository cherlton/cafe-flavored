import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          base: '#EDE6DB',
          baseAlt: '#E4DACB',
          blurredPhotoOverlay: '#C9BBA6',
        },
        surface: {
          card: '#FBF8F3',
          cardAlt: '#F4EEE4',
          glass: 'rgba(255, 255, 255, 0.55)',
        },
        text: {
          primary: '#2B1B12',
          secondary: '#6B5C4E',
          muted: '#9C8E7E',
          onDark: '#F5EFE5',
        },
        brand: {
          espresso: '#3B2314',
          coffeeBrown: '#5C3A22',
          terracotta: '#8B4A2B',
          cta: '#6E2E1E',
          ctaHover: '#5A2417',
          gold: '#C6923F',
          caramel: '#D9A662',
        },
        accent: {
          priceChipBg: '#3B2314',
          priceChipText: '#F5EFE5',
          iconCircleBg: '#F0E7D8',
          dividerLine: '#D8CBB6',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'Fraunces', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      fontSize: {
        // typography.scale mapping
        heroHeadline: ['60px', { lineHeight: '1.1', fontWeight: '600', letterSpacing: '-0.02em' }],
        sectionHeading: ['28px', { lineHeight: '1.25', fontWeight: '600', letterSpacing: '-0.01em' }],
        cardTitle: ['19px', { lineHeight: '1.3', fontWeight: '600' }],
        bodyText: ['14.5px', { lineHeight: '1.6', fontWeight: '400' }],
        labelText: ['11.5px', { letterSpacing: '0.06em', fontWeight: '500' }],
        priceText: ['14px', { fontWeight: '600' }],
        buttonText: ['13.5px', { letterSpacing: '0.03em', fontWeight: '500' }],
      },
      spacing: {
        // layout.spacingScale
        '4px': '4px',
        '8px': '8px',
        '12px': '12px',
        '16px': '16px',
        '24px': '24px',
        '32px': '32px',
        '48px': '48px',
        '64px': '64px',
        '96px': '96px',
      },
      boxShadow: {
        soft: '0 4px 20px rgba(59, 35, 20, 0.10)',
        medium: '0 8px 30px rgba(59, 35, 20, 0.18)',
        cardLift: '0 12px 40px rgba(59, 35, 20, 0.22)',
      },
    },
  },
  plugins: [],
}

export default config
