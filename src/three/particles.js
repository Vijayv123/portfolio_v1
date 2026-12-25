import * as THREE from 'three';

export function createParticles(count, color) {
  const positions = new Float32Array(count * 3).map((_, i) => (Math.random() - 0.5) * (i % 3 === 2 ? 8 : 20));
  const geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(positions, 3));
  return new THREE.Points(geometry, new THREE.PointsMaterial({ color, size: 0.04, transparent: true, opacity: 0.45 }));
}
