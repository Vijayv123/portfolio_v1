import { personalInfo } from './config/personalInfo.js';
import { applyTheme } from './lib/applyTheme.js';
import { $, el, place } from './lib/dom.js';

import { Navbar, initNavbar } from './components/Navbar.js';
import { SectionJump, initSectionJump } from './components/SectionJump.js';
import { Footer } from './components/Footer.js';
import { WhatsAppButton } from './components/WhatsAppButton.js';

import { HeroSection } from './sections/HeroSection.js';
import { WorksSection } from './sections/WorksSection.js';
import { SkillsSection } from './sections/SkillsSection.js';
import { RoadmapSection } from './sections/RoadmapSection.js';
import { ReviewsSection } from './sections/ReviewsSection.js';
import { ContactSection } from './sections/ContactSection.js';

import { initHeadings, initReveals } from './animations/reveal.js';
import { initWorksCarousel } from './animations/worksCarousel.js';
import { initSkillTree } from './animations/skillTree.js';
import { initPocketTree } from './animations/pocketTree.js';
import { initTimelineRoad } from './animations/timelineRoad.js';
import { initPortal } from './animations/portal.js';
import { initFooterCircuit } from './animations/footerCircuit.js';
import { initPageChrome } from './animations/pageChrome.js';
import { initHeroMotion } from './animations/heroMotion.js';

// Reorder or remove sections here.
const sections = [HeroSection, WorksSection, SkillsSection, RoadmapSection, ReviewsSection, ContactSection];

applyTheme();
document.title = `${personalInfo.name}, developer and entrepreneur`;

const app = $('#app');
const main = $('main') || document.createElement('main');
// the menu and hero are already in the page (see vite.config.js)
app.prepend(
  el('<div id="bar"></div>'), el('<div id="dot"></div>'),
  el('<canvas id="gl"></canvas>'), el('<div id="flash"></div>'),
);
const made = sections.map((make) => make());
[...main.children].forEach((node) => made.includes(node) || node.remove());
place(main, made);
place(app, [Navbar(), main, Footer(), SectionJump(), WhatsAppButton()]);

initHeadings();
initNavbar();
initHeroMotion();
initWorksCarousel();
initSkillTree();
initPocketTree();
initTimelineRoad();
initReveals();
initPortal();
initSectionJump();
initFooterCircuit();
initPageChrome();

// The 3D object only appears after the hero, so its large files wait until the hero has
// loaded and settled, or until the visitor starts to scroll.
let started = false;
function start3d() {
  if (started) return;
  started = true;
  import('./three/heroScene.js')
    .then(({ initHeroScene }) => initHeroScene($('#gl')))
    .catch((e) => console.warn('3D is not available. The page works without it.', e));
}
addEventListener('scroll', start3d, { once: true, passive: true });
if (document.readyState === 'complete') setTimeout(start3d, 2000);
else addEventListener('load', () => setTimeout(start3d, 2000));
