import * as THREE from 'three';

export const glass = (color, opacity) =>
  new THREE.MeshStandardMaterial({ color, metalness: 0.6, roughness: 0.06, transparent: true, opacity });

/** A rounded prism with `sides` corners. */
export function slab(sides, radius, depth, material) {
  const corners = [...Array(sides)].map((_, i) => {
    const a = (i / sides) * Math.PI * 2 + (Math.PI / sides) * (sides === 4) + (Math.PI / 2) * (sides === 6);
    return new THREE.Vector2(Math.cos(a) * radius, Math.sin(a) * radius);
  });
  const shape = new THREE.Shape();
  corners.forEach((p, i) => {
    const a = p.clone().lerp(corners[(i + sides - 1) % sides], 0.2);
    const b = p.clone().lerp(corners[(i + 1) % sides], 0.2);
    if (i) shape.lineTo(a.x, a.y); else shape.moveTo(a.x, a.y);
    shape.quadraticCurveTo(p.x, p.y, b.x, b.y);
  });
  const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelThickness: 0.14, bevelSize: 0.12, bevelSegments: 5, curveSegments: 10 });
  geometry.center();
  return new THREE.Mesh(geometry, material);
}

/** A flat white text symbol placed on the front of a shape. */
export function label(text, size, z) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff'; ctx.font = 'bold 130px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 132);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(size, size),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(canvas), transparent: true, depthWrite: false }));
  mesh.position.z = z;
  return mesh;
}
