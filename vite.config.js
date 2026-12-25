import { defineConfig } from 'vite';
import { theme } from './src/config/theme.js';
import { navbarHtml } from './src/components/Navbar.js';
import { heroHtml } from './src/sections/HeroSection.js';
import { portraitSources } from './src/components/PortraitStage.js';
import { themeCss } from './src/lib/themeVars.js';

// The menu and the whole hero are part of the page itself, so they appear together
// without waiting for any script.
const heroInHtml = {
  name: 'hero-in-html',
  transformIndexHtml: (html) => ({
    html: html.replace('<div id="app"></div>', () => `<div id="app">${navbarHtml()}<main>${heroHtml()}</main></div>`),
    // the portrait starts downloading first, so it arrives with the text
    tags: [{ tag: 'link', attrs: { rel: 'preload', as: 'image', imagesrcset: portraitSources.srcset, imagesizes: portraitSources.sizes, fetchpriority: 'high' }, injectTo: 'head-prepend' }],
  }),
};

// Writes colours and fonts from theme.js into index.html, so the first paint
// is already styled and does not wait for JavaScript.
const themeInHtml = {
  name: 'theme-in-html',
  transformIndexHtml: () => [
    { tag: 'style', children: themeCss(), injectTo: 'head-prepend' },
    { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' }, injectTo: 'head-prepend' },
    { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true }, injectTo: 'head-prepend' },
    // media=print loads the fonts without holding up the page
    { tag: 'link', attrs: { rel: 'stylesheet', href: theme.fonts.stylesheet, media: 'print', onload: "this.media='all'" }, injectTo: 'head' },
  ],
};

// base './' lets the built site work from any folder, including GitHub Pages.
export default defineConfig({
  base: './',
  plugins: [themeInHtml, heroInHtml],
  build: { chunkSizeWarningLimit: 700 },
  server: { warmup: { clientFiles: ['./src/main.js'] } },
});
