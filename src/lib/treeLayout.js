/* Works out where everything on the Skills tree goes, for any number of skills. No browser needed. */

export const treeShapes = {
  // units are those of the drawing, which scales to fit the page. perRow: most blocks side by side.
  wide: { W: 1200, perRow: 6, gap: 172, rowH: 148, R: 116, jitter: 14, hang: [0.045, 0.085, 0.31, 0.345, 0.385, 0.42], trunk: 46, flare: 190, roots: 400, zone: 270, perLabel: 72 },
  tall: { W: 390, perRow: 3, gap: 122, rowH: 114, R: 74, jitter: 8, hang: [0.39, 0.425], trunk: 19, flare: 74, roots: 165, zone: 270, perLabel: 76 },
};

/** Spread n blocks over rows, the fuller rows lower down, so the top stays round. */
function rowSizes(n, perRow) {
  const count = Math.max(1, Math.ceil(n / perRow));
  const rows = Array(count).fill(Math.floor(n / count));
  const fullest = rows.map((_, i) => i).sort((a, b) => Math.abs(a - count / 2) - Math.abs(b - count / 2));
  for (let i = 0; i < n % count; i++) rows[fullest[i]]++;
  // a narrower top row makes the crown round
  const roomy = rows.findIndex((k, i) => i > 0 && k < perRow);
  if (count > 2 && roomy > 0 && rows[0] > 2) { rows[0]--; rows[roomy]++; }
  return rows;
}

export function treeLayout(n, labelsPerString, s) {
  const { W, R, gap, rowH } = s, cx = W / 2, top = R * 1.25;
  const rows = rowSizes(n, s.perRow).map((k, r) => Array.from({ length: k }, (_, j) => {
    const column = j - (k - 1) / 2; // columns step up and down together, so a label never meets the block below
    return { x: cx + column * gap, y: top + r * rowH + (Math.round(column + 20) % 2 ? s.jitter : -s.jitter) };
  }));
  const slots = rows.flat();
  const lastY = top + (rows.length - 1) * rowH;
  const ground = lastY + R * 0.9 + Math.max(s.zone, labelsPerString * s.perLabel);

  // one round bubble behind each block, and smaller ones that fill out the crown
  const back = [], front = slots.map((p) => ({ ...p, r: R }));
  rows.forEach((row, r) => {
    const y = top + r * rowH, a = row[0].x, b = row.at(-1).x;
    row.slice(1).forEach((p, i) => back.push({ x: p.x - gap / 2, y: y + (i % 2 ? 0.45 : -0.5) * R, r: R * 0.72 }));
    back.push({ x: a - R * 0.72, y: y + R * 0.3, r: R * 0.62 }, { x: b + R * 0.72, y: y + R * 0.22, r: R * 0.66 });
  });
  back.push({ x: cx, y: lastY + R * 0.35, r: R * 0.95 });

  // wires: up the trunk, then out along each row, block to block, ending just outside the crown
  const wires = [`M${cx} ${ground - 40}V${top}`], ends = [];
  rows.forEach((row, r) => {
    const y0 = top + r * rowH;
    [1, -1].forEach((side) => {
      const line = row.filter((p) => (p.x - cx) * side > 1).sort((p, q) => (p.x - q.x) * side);
      let d = `M${cx} ${y0}`, x = cx, y = y0;
      line.forEach((p) => { d += `H${(x + p.x) / 2}V${p.y}H${p.x}`; ({ x, y } = p); });
      const out = Math.min(W - 10, Math.max(10, x + side * R * 1.32)), rise = y - R * 0.42;
      wires.push(`${d}H${x + side * R * 0.78}V${rise}H${out}`);
      ends.push({ x: out, y: rise });
    });
  });

  const { trunk: t, flare: f, roots } = s, neck = lastY + R * 0.55;
  const half = (m) => `C${cx + m * t * 1.25} ${neck + R * 0.6} ${cx + m * t} ${neck + R * 0.7} ${cx + m * t} ${neck + R * 1.25}V${ground - 64}C${cx + m * t} ${ground - 22} ${cx + m * t * 2.4} ${ground - 9} ${cx + m * roots * 0.8} ${ground}`;
  const mirrored = `C${cx - t * 2.4} ${ground - 9} ${cx - t} ${ground - 22} ${cx - t} ${ground - 64}V${neck + R * 1.25}C${cx - t} ${neck + R * 0.7} ${cx - t * 1.25} ${neck + R * 0.6} ${cx - f} ${neck}Z`;
  const trunk = `M${cx + f} ${neck}${half(1)}L${cx - roots * 0.8} ${ground}${mirrored}`;

  // coloured strands that run down the trunk and out along the ground
  const strands = Array.from({ length: 8 }, (_, i) => {
    const o = (i - 3.5) / 3.5, x = cx + o * t * 0.72;
    const gx = cx + Math.sign(o) * roots * (0.35 + 0.65 * Math.abs(o)), gy = ground + 8 + (i % 3) * 7;
    return { d: `M${x} ${neck + R * 0.3}V${ground - 58}C${x} ${ground} ${cx + o * t * 3} ${gy} ${gx} ${gy}`, x: gx, y: gy };
  });

  // plain hanging lines, kept clear of the trunk and of the two strings of labels
  const strings = [W * 0.19, W * 0.81], hang = [];
  const depth = ground - lastY - R;
  s.hang.forEach((u, i) => [u, 1 - u].forEach((v, m) => {
    const x = W * v;
    const above = [...front, ...back].filter((b) => Math.abs(b.x - x) < b.r * 0.92);
    if (!above.length) return;
    const y = Math.max(...above.map((b) => b.y + Math.sqrt(b.r ** 2 - (b.x - x) ** 2))) - 24;
    hang.push({ x, y, end: Math.min(ground - 46, y + 24 + depth * [0.45, 0.7, 0.62, 0.35, 0.56, 0.28][(i + m * 2) % 6]) });
  }));

  return { W, H: ground + 34, slots, back, front, wires, ends, trunk, strands, hang, strings, stringY: lastY + R * 0.74, ground };
}
