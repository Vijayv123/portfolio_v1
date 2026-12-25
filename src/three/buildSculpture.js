// Creates the meshes. To replace the 3D object, change this file and keep the returned names.
import * as THREE from 'three';
import { scene as cfg } from '../config/scene.js';
import { theme } from '../config/theme.js';
import { glass, slab, label } from './shapes.js';

export function buildSculpture() {
  const { primary, secondary, accent, backgroundGlow } = theme.colors;
  const mix = (hex, amount) => new THREE.Color(hex).lerp(new THREE.Color('#ffffff'), amount);
  const art = new THREE.Group(), float = new THREE.Group(), base = new THREE.Group();
  art.add(float, base);

  const core = slab(6, cfg.core.radius, cfg.core.depth, glass(cfg.core.color || mix(primary, 0.15), 0.9));
  core.add(label(cfg.core.label, 2, 0.56));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(cfg.ring.radius, cfg.ring.thickness, 32, 160), glass(mix(primary, 0.65), 0.8));
  ring.scale.z = 0.6;
  const orbit = new THREE.Mesh(new THREE.TorusGeometry(cfg.orbit.radius, 0.012, 8, 160), glass(mix(primary, 0.35), 0.6));
  orbit.rotation.set(1.3, -0.2, 0);
  const bead = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 20), new THREE.MeshBasicMaterial({ color: accent }));
  orbit.add(bead);
  const lamp = new THREE.PointLight(new THREE.Color(cfg.lights.lamp || secondary), 1.6, 14);
  const cubes = cfg.cubes.map((c) => {
    const cube = slab(4, 0.62, 0.3, glass(mix(primary, 0.4), 0.75));
    cube.add(label(c.label, 0.8, 0.3));
    cube.userData = { x: c.x, y: c.y };
    return cube;
  });
  float.add(core, ring, orbit, lamp, ...cubes);

  if (cfg.pedestal.enabled) {
    [[2.5, 0.45, 0, mix(backgroundGlow, 0)], [1.8, 0.25, 0.35, mix(primary, 0.75)]].forEach(([r, h, y, color]) => {
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 64), glass(color, 0.9));
      disc.position.y = y;
      base.add(disc);
    });
    const glow = new THREE.Mesh(new THREE.TorusGeometry(2.52, 0.035, 8, 100), new THREE.MeshBasicMaterial({ color: accent }));
    glow.rotation.x = Math.PI / 2;
    base.add(glow);
  }
  return { art, float, base, core, ring, orbit, bead, lamp, cubes };
}

/**
 * What the glass reflects. Computing it takes over a second on a laptop, so it is
 * read from a saved picture; without one (or if it fails) it is computed.
 */
export async function loadEnvironment(renderer) {
  try {
    if (!cfg.lights.savedReflections) throw new Error('none saved');
    const reply = await fetch(import.meta.env.BASE_URL + cfg.lights.savedReflections);
    if (!reply.ok) throw new Error(reply.status);
    const image = await createImageBitmap(await reply.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
    const map = new THREE.Texture(image, THREE.CubeUVReflectionMapping, undefined, undefined,
      THREE.NearestFilter, THREE.NearestFilter, THREE.RGBEFormat, THREE.UnsignedByteType, 1, THREE.RGBEEncoding);
    Object.assign(map, { generateMipmaps: false, flipY: false, needsUpdate: true });
    return map;
  } catch {
    return buildEnvironment(renderer);
  }
}

/** Coloured panels that give the glass something to reflect. */
function buildEnvironment(renderer) {
  const { primary, secondary, backgroundGlow } = theme.colors;
  const [top, low, back] = cfg.lights.reflections;
  const env = new THREE.Scene();
  env.background = new THREE.Color(backgroundGlow);
  [[primary, -9, 1, 2], [secondary, 9, -3, 0], [top, 0, 9, 3], [low, 3, -6, 6], [back, 3, 0, -9]].forEach(([c, x, y, z]) => {
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(8, 4), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide }));
    panel.position.set(x, y, z);
    panel.lookAt(0, 0, 0);
    env.add(panel);
  });
  return new THREE.PMREMGenerator(renderer).fromScene(env, 0.04).texture;
}
