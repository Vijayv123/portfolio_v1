/*
  Animates the sculpture behind the sections after the hero. It appears behind the
  projects, zooms towards the Skills section, then fades behind later sections.
  The hero itself does not use it (see components/PortraitStage.js).
*/
import * as THREE from 'three';
import { animations } from '../config/animations.js';
import { scene as cfg } from '../config/scene.js';
import { theme } from '../config/theme.js';
import { $, clamp, sectionTop } from '../lib/dom.js';
import { motionOn, pointer, reducedMotion } from '../lib/motion.js';
import { buildSculpture, loadEnvironment } from './buildSculpture.js';
import { createParticles } from './particles.js';

export async function initHeroScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  const world = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.z = 12;
  world.environment = await loadEnvironment(renderer);
  world.add(new THREE.HemisphereLight(new THREE.Color(cfg.lights.sky), new THREE.Color(cfg.lights.ground), 0.6));
  const s = buildSculpture();
  world.add(s.art);
  const dust = animations.particles.enabled ? createParticles(animations.particles.count, theme.colors.primary) : null;
  if (dust) world.add(dust);

  // each motion has its own on/off and speed
  const amount = (a, key = 'speed') => (motionOn(a.enabled) ? a[key] * animations.intensity : 0);
  const rotate = amount(animations.heroRotation), orbit = amount(animations.orbit);
  const cubeSpeed = motionOn(animations.cubes.enabled) ? animations.cubes.speed : 0;
  const cubeReach = amount(animations.cubes, 'distance');
  const parallax = amount(animations.parallax, 'strength');

  let scrolled = 0, sx = 0, sy = 0;

  function draw(ms) {
    // nothing to see behind the hero, the Skills tree, the contact section or an open project, so do no work there
    const heroEnd = $('#home')?.getBoundingClientRect().bottom ?? 0;
    const hidden = heroEnd > innerHeight * 0.5 || sectionTop('contact') < innerHeight * 0.7
      || (sectionTop('skills') < innerHeight * 0.35 && sectionTop('roadmap') > innerHeight * 0.6);
    if (hidden) canvas.style.opacity = 0;
    if (hidden || $('#project')?.open) return;
    const t = ms * animations.speed;
    const hero = $('#home')?.offsetHeight || innerHeight;
    scrolled += (Math.min(1, scrollY / (hero * 0.85)) - scrolled) * (reducedMotion ? 1 : 0.07);
    const e = scrolled * scrolled * (3 - 2 * scrolled);
    const small = innerWidth < 760;
    const halfWidth = 4.37 * camera.aspect;
    const scale = small ? 0.4 : Math.min(0.95, camera.aspect / 1.8);
    const skills = sectionTop('skills') / innerHeight;
    const zoom = !motionOn(animations.timeline.flash) || skills < 0.45 ? 0 : clamp((1.35 - skills) / 0.7);

    s.art.position.set(small ? 0 : halfWidth * (0.43 + 0.07 * e), small ? -2.95 - e : 0.55 - 1.3 * e, 0);
    s.art.scale.setScalar(scale * (1 - 0.25 * e) * (1 + zoom * 3));
    s.art.position.x *= 1 - zoom;
    s.art.position.y *= 1 - zoom;

    sx += (pointer.x * parallax - sx) * 0.05;
    sy += (pointer.y * parallax - sy) * 0.05;
    s.float.position.set(sx * 0.35, Math.sin(t * 0.001) * 0.14 * rotate - sy * 0.25, 0);
    s.float.rotation.set(sy * 0.3, sx * 0.45, -0.25 * e);
    s.lamp.position.set(Math.cos(t * 0.0008) * 4, Math.sin(t * 0.0011) * 2, 3);

    s.core.rotation.y = Math.sin(t * 0.0006) * 0.35 * rotate + e * Math.PI * 2;
    s.ring.rotation.set(1.15 + Math.sin(t * 0.0005) * 0.16 * orbit, 0.45 + Math.cos(t * 0.0004) * 0.2 * orbit, 0.15 + t * 0.00025 * orbit + e * 2);
    s.orbit.rotation.z = -t * 0.00012 * orbit;
    const beadAt = t * 0.0009 * orbit, r = cfg.orbit.radius;
    s.bead.position.set(Math.cos(beadAt) * r, Math.sin(beadAt) * r, 0);

    s.cubes.forEach((cube, i) => {
      const spread = 1 + e * 0.3;
      const a = t * (0.0006 + i * 0.00023) * cubeSpeed + i * 2;
      const { x, y } = cube.userData;
      cube.position.set(x * spread + Math.cos(a) * 0.28 * cubeReach + sx * (i + 1) * 0.3,
        y * spread + Math.sin(a * 1.4) * 0.32 * cubeReach - sy * (i + 1) * 0.2, 0.5 + Math.sin(a) * 0.6 * cubeReach);
      cube.rotation.set(Math.sin(a * 0.8) * 0.35, Math.sin(a * 0.6) * 0.55, Math.sin(a * 0.5) * 0.12);
    });
    s.base.position.y = -3.1 - e * 5;
    if (dust && motionOn(true)) {
      dust.rotation.y = t * 0.00002 * animations.particles.speed;
      dust.position.y = Math.sin(t * 0.0002 * animations.particles.speed) * 0.4;
    }

    // fade behind sections where text and cards need to be readable
    canvas.style.opacity = zoom ? 0.35 + 0.65 * zoom
      : skills < 0.45 ? 0.14
      : sectionTop('reviews') < innerHeight * 0.6 ? 0.18
      : sectionTop('works') < innerHeight * 0.5 ? 0.2 : 1;
    renderer.render(world, camera);
  }

  function fit() {
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    if (reducedMotion) draw(0);
  }
  addEventListener('resize', fit);
  fit();
  if (reducedMotion) addEventListener('scroll', () => draw(0), { passive: true });
  else requestAnimationFrame(function loop(ms) { draw(ms); requestAnimationFrame(loop); });
}
