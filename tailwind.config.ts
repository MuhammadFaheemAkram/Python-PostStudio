import type { Config } from 'tailwindcss';

/**
 * Python-edition design tokens.
 *
 * A warm "engineer's notebook" look: ivory paper with faint registration
 * crosses, deep ink-blue type, Python blue for structure and Python yellow as
 * a highlighter. Like the Flutter edition, content is drawn as rails, rules and
 * trees rather than boxed cards; the warm paper and the yellow make it read as
 * its own series next to the cool blue Flutter posts and the dark Android/iOS ones.
 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        py: {
          // Paper
          paper: '#FAF7F0', // canvas: warm ivory
          panel: '#FFFFFF', // code editor, raised surfaces
          tint: '#FFF6D6', // soft yellow wash (marked rows, selected items)
          grid: '#E4DBC8', // registration crosses on the paper

          // Ink (a deep blue-black family, warmed slightly for the paper)
          navy: '#14273F', // titles
          ink: '#1F2B3A', // body text
          ink2: '#4A5466', // secondary text
          ink3: '#7B8190', // tertiary text, labels
          line: '#C9BFA9', // connectors, rails
          hair: '#E6DECD', // hairlines

          // Python
          blue: '#2F6EA5', // primary accent: structure, highlighted words
          type: '#1F5A8C', // classes and types in code
          gold: '#E2B320', // rails, comment marks, the second accent (strokes only)
          goldInk: '#8A6500', // yellow when it has to be read as text
          marker: '#FFE27A', // the highlighter under a highlighted word

          // Semantic
          coral: '#C2453B', // traps, "before", DELETE
          amber: '#B26B12', // consequences, warnings, PATCH
          green: '#2E7D4F', // fixes, "after", GET
          violet: '#6A4FB8', // numbers in code, a fourth series colour
        },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        display: ['68px', { lineHeight: '1.04', fontWeight: '700', letterSpacing: '-0.025em' }],
        subtitle: ['28px', { lineHeight: '1.34', fontWeight: '400', letterSpacing: '-0.005em' }],
        lead: ['28px', { lineHeight: '1.4', fontWeight: '500' }],
        body: ['25px', { lineHeight: '1.42', fontWeight: '400' }],
        small: ['21px', { lineHeight: '1.38', fontWeight: '500' }],
        label: ['18px', { lineHeight: '1.2', fontWeight: '600', letterSpacing: '0.14em' }],
        quote: ['31px', { lineHeight: '1.32', fontWeight: '600', letterSpacing: '-0.01em' }],
      },
    },
  },
  plugins: [],
} satisfies Config;
