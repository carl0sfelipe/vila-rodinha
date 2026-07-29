window.VR = window.VR || {};
VR.cityGen = (() => {
  const { rnd } = VR.utils;
  const { RX, RY, HALF, WORLD, SPECIALS, ROOF_COLORS, blockRect } = VR.config;

  for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) {
    if (SPECIALS[i + ',' + j]) continue;
    const b = blockRect(i, j), inner = 20, lot = 136, gap = 16;
    for (let v = 0; v < 2; v++) for (let u = 0; u < 2; u++) {
      const lx = b.x + inner + u * (lot + gap), ly = b.y + inner + v * (lot + gap);
      if (rnd() < .14) {
        VR.state.trees.push({ x: lx + lot / 2, y: ly + lot / 2, r: 22 + rnd() * 10 });
        continue;
      }
      const w = lot - rnd() * 26, h = lot - rnd() * 26;
      VR.state.buildings.push({
        x: lx + (lot - w) / 2, y: ly + (lot - h) / 2, w, h,
        ht: 10 + rnd() * 16,
        color: ROOF_COLORS[(rnd() * ROOF_COLORS.length) | 0],
        roof: rnd() < .4 ? 'ac' : rnd() < .5 ? 'tank' : rnd() < .6 ? 'vent' : 'plain',
        d1: rnd(), d2: rnd()
      });
    }
  }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) {
    const b = blockRect(i, j);
    for (const [tx, ty] of [[b.x + 12, b.y + 12], [b.x + b.w - 12, b.y + 12], [b.x + 12, b.y + b.h - 12], [b.x + b.h ? b.x + b.w - 12 : 0, b.y + b.h - 12]])
      if (rnd() < .55) VR.state.trees.push({ x: tx, y: ty, r: 13 + rnd() * 6 });
  }
  {
    const p = blockRect(2, 2);
    for (let k = 0; k < 11; k++) {
      const a = rnd() * Math.PI * 2, d = 120 + rnd() * 36;
      VR.state.trees.push({ x: p.x + 164 + Math.cos(a) * d, y: p.y + 164 + Math.sin(a) * d, r: 16 + rnd() * 9 });
    }
  }
  {
    const p = blockRect(3, 2), cols = ['#ff5a5f', '#2f7bff', '#ffce3a', '#3ecf6e', '#ff9838', '#b5838d'];
    for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++)
      VR.state.parked.push({ x: p.x + 52 + k * 78, y: p.y + 86 + r * 156, ang: 0, color: cols[(rnd() * cols.length) | 0] });
  }
  for (const x of RX) for (let k = 0; k < 5; k++) VR.state.manholes.push({ x: x + (rnd() * 28 - 14), y: 120 + rnd() * (WORLD.h - 240) });
  for (const y of RY) for (let k = 0; k < 5; k++) VR.state.manholes.push({ x: 120 + rnd() * (WORLD.w - 240), y: y + (rnd() * 28 - 14) });
  for (let k = 0; k < 26; k++) VR.state.patches.push({ x: RX[(rnd() * RX.length) | 0] + (rnd() * 44 - 22), y: rnd() * WORLD.h, w: 50 + rnd() * 90, h: 34 + rnd() * 50, v: rnd() < .5 });
  for (let k = 0; k < 240; k++) VR.state.speckles.push({ x: rnd() * WORLD.w, y: rnd() * WORLD.h, r: 2 + rnd() * 3 });

  const T1 = (() => { const b = blockRect(4, 1); return { x: b.x + 24, y: b.y + 24, w: 132, h: 280 }; })();
  const T2 = (() => { const b = blockRect(4, 1); return { x: b.x + 176, y: b.y + 60, w: 128, h: 244 }; })();
  const solids = [...VR.state.buildings];
  { const b = blockRect(0, 1); solids.push({ x: b.x + 26, y: b.y + 26, w: 276, h: 276 }); }
  { const b = blockRect(3, 0); solids.push({ x: b.x + 26, y: b.y + 26, w: 276, h: 276 }); }
  { const b = blockRect(4, 3); solids.push({ x: b.x + 30, y: b.y + 30, w: 268, h: 268 }); }
  solids.push(T1, T2);
  function hitSolid(x, y) {
    for (const s of solids) if (x > s.x && x < s.x + s.w && y > s.y && y < s.y + s.h) return true;
    return false;
  }

  return { T1, T2, solids, hitSolid };
})();
