// The design system. Change a value here and the whole site (3D included) follows.
export const theme = {
  colors: {
    primary: '#0a66ff',
    secondary: '#8b5cf6',
    accent: '#37c8ff',
    background: '#f6f9ff',
    backgroundGlow: '#dbe6ff',
    text: '#0a1650',
    mutedText: '#3d4770',
    error: '#b4233c',
  },
  fonts: {
    stylesheet: 'https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Plus+Jakarta+Sans:ital,wght@0,500;0,800;1,800&family=Manrope:wght@400;600&display=swap',
    heading: "'Plus Jakarta Sans', system-ui, sans-serif",
    body: "Manrope, system-ui, sans-serif",
    serif: "'Instrument Serif', Georgia, serif",
  },
  fontSizes: {
    body: '16px',
    hero: 'clamp(3.6rem, min(7.4vw, 14vh), 7.4rem)',
    heading: 'clamp(2.3rem, 6vw, 5rem)',
  },
  sectionSpacing: '70px',
  sectionSide: '7vw',
  radius: { small: '12px', card: '28px', pill: '99px' },
  shadows: {
    card: '0 30px 60px #1a0b4d40',
    soft: '0 10px 30px #0a165026',
    hover: '0 40px 80px #0a66ff33',
  },
  glass: { background: '#ffffffd0', blur: '12px' },
};
