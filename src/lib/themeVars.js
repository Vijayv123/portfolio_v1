import { theme } from '../config/theme.js';
import { animations } from '../config/animations.js';

/** theme.js as CSS custom properties. vite.config.js writes these into index.html. */
export function themeCss() {
  const { colors: c, fonts, fontSizes, radius, shadows, glass } = theme;
  const vars = {
    primary: c.primary, secondary: c.secondary, accent: c.accent, bg: c.background, glow: c.backgroundGlow,
    ink: c.text, mute: c.mutedText, error: c.error,
    'font-heading': fonts.heading, 'font-body': fonts.body, 'font-serif': fonts.serif,
    'size-body': fontSizes.body, 'size-hero': fontSizes.hero, 'size-heading': fontSizes.heading,
    'space-section': theme.sectionSpacing, 'space-side': theme.sectionSide,
    'radius-small': radius.small, 'radius-card': radius.card, 'radius-pill': radius.pill,
    'shadow-card': shadows.card, 'shadow-soft': shadows.soft, 'shadow-hover': shadows.hover,
    'glass-bg': glass.background, 'glass-blur': glass.blur,
    speed: animations.speed || 1, 'hero-in': `${animations.heroEntrance.enabled ? animations.heroEntrance.durationMs : 0}ms`, intensity: animations.intensity, 'portal-speed': animations.portal.speed || 1,
  };
  return `:root{${Object.entries(vars).map(([k, v]) => `--${k}:${v}`).join(';')}}`;
}
