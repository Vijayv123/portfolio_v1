# Vijay portfolio

## Run it
Needs Node.js 18 or newer.

    npm install
    npm run dev       # preview while editing
    npm run build     # creates dist/, the folder you publish

Opening dist/index.html by double-click will not work; use `npm run preview`.

## What to edit
| I want to change | File in src/ |
|---|---|
| Name, roles, intro, about text | config/personalInfo.js |
| Email, WhatsApp, LinkedIn, GitHub, Instagram | config/socialLinks.js |
| Projects, and their entry in the hero ribbon (`ribbon`) | config/projects.js |
| Hero portrait, circles, orbit, floating icons | config/heroDesign.js |
| Hero badge, buttons and stats, roadmap milestones, reviews, headings | config/content.js |
| Skills tree: skills, frameworks, AI, what I build | config/skills.js |
| Menu, its icons, Let’s Connect button | config/navigation.js |
| Colours, fonts, spacing, radius, shadows, glass | config/theme.js |
| Turn animations on or off, speed, intensity | config/animations.js |
| 3D object sizes, symbols, lights | config/scene.js |
| Replace the 3D object | three/buildSculpture.js |
| Order or remove sections | main.js |
| Redesign one section | sections/<Name>Section.js and styles/sections/<name>.css |

Images go in `public/images/`; refer to them as `images/file.jpg`.
Project `thumbnail` (card): 720 x 600. `banner` (project page): 1600 x 900. Save as .webp to keep loading fast.

## Folders
- config/      content and settings
- sections/    one file per page section
- components/  reusable pieces
- animations/  scroll and hover behaviour
- three/       the 3D scene
- services/    contact form sending
- styles/      theme, global, typography, animations, one file per section

## Contact form
Messages go to the Formspree address in `src/config/contactForm.js`, and Formspree
emails them to you. To use another form, change the address there and build again.
If it is empty, the form opens the visitor's email app. It sends JSON with
name, email, subject and message. "Message sent" appears only if the service
answers with success. Everything in `.env` ends up in the public site, so only
use keys meant to be public.

## Publishing later (GitHub Pages)
Publish the contents of `dist/`, not the source folder.

## Before publishing
- The Softmentum code link is hidden because the repository is private. Once it is public, remove `githubPrivate: true` in config/projects.js.
- Add your Instagram link in config/socialLinks.js to show its icon.
- A phone number on a public site is visible to everyone.
- Add real reviews to `testimonials` in config/content.js. Until then the section shows your own "How I work" statements.
- Check the hero stats and the spelling of project names.
