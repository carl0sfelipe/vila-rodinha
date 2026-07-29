window.VR = window.VR || {};
VR.input = (() => {
VR.canvas.cv.addEventListener('click', e => {
  if (VR.state.gameMode !== 'free') return;
  const sx = e.clientX, sy = e.clientY;
  for (const k of Object.keys(VR.missions.POIS)){
    const p = VR.missions.POIS[k];
    const px = (p.x - VR.canvas.cam.x)*VR.canvas.cam.zoom + VR.canvas.cw/2;
    const py = (p.y - 52 - VR.canvas.cam.y)*VR.canvas.cam.zoom + VR.canvas.ch/2;
    if (Math.hypot(sx-px, sy-py) < 42){ VR.audio.ensureAudio(); VR.missions.openPoi(k); return; }
  }
  {
    const px = (VR.config.ATERRO_PIN.x - VR.canvas.cam.x)*VR.canvas.cam.zoom + VR.canvas.cw/2;
    const py = (VR.config.ATERRO_PIN.y - 52 - VR.canvas.cam.y)*VR.canvas.cam.zoom + VR.canvas.ch/2;
    if (Math.hypot(sx-px, sy-py) < 42){
      VR.ui.toast('Traga o lixo com o caminhão e despeje dentro do círculo!');
      return;
    }
  }
  {
    const px = (VR.config.OFICINA_PIN.x - VR.canvas.cam.x)*VR.canvas.cam.zoom + VR.canvas.cw/2;
    const py = (VR.config.OFICINA_PIN.y - 52 - VR.canvas.cam.y)*VR.canvas.cam.zoom + VR.canvas.ch/2;
    if (Math.hypot(sx-px, sy-py) < 42){
      VR.ui.toast('Pare no círculo verde para consertar — 1 moeda = 5 de vida!');
      return;
    }
  }
  const w = VR.canvas.toWorld(sx, sy);
  VR.physics.driveTo(w.x, w.y);
});
VR.canvas.cv.addEventListener('dblclick', VR.ui.honk);

window.addEventListener('wheel', e => {
  if (e.target.closest && e.target.closest('#panel,#legend')) return;
  if (VR.state.gameMode === 'race') return;
  e.preventDefault();
  if (e.ctrlKey || e.metaKey){
    VR.canvas.cam.zoom = VR.utils.clamp(VR.canvas.cam.zoom * Math.exp(-e.deltaY*.0016), .55, 1.9);
    return;
  }
  VR.physics.enterFree();
  VR.state.magic.thr   = VR.utils.clamp(VR.state.magic.thr - e.deltaY*.012, -1, 1);
  VR.state.magic.steer = VR.utils.clamp(VR.state.magic.steer + e.deltaX*.018, -1, 1);
}, { passive: false });

let gZoom0 = 1, gRot0 = 0;
VR.canvas.cv.addEventListener('gesturestart', e => { e.preventDefault(); if (VR.state.gameMode === 'race') return; gZoom0 = VR.canvas.cam.zoom; gRot0 = VR.state.state.rot; VR.physics.enterFree(); });
VR.canvas.cv.addEventListener('gesturechange', e => {
  e.preventDefault();
  if (VR.state.gameMode === 'race') return;
  VR.canvas.cam.zoom = VR.utils.clamp(gZoom0 * e.scale, .55, 1.9);
  VR.state.state.rot = gRot0 + e.rotation;
  if (Math.abs(e.rotation) > 25) VR.physics.trySkid(.05);
});
VR.canvas.cv.addEventListener('gestureend', e => e.preventDefault());

const KEYMAP = { KeyW:'up', ArrowUp:'up', KeyS:'down', ArrowDown:'down',
  KeyA:'left', ArrowLeft:'left', KeyD:'right', ArrowRight:'right', Space:'action' };
window.addEventListener('keydown', e => {
  VR.state.raw.add(e.code);
  if (e.code === 'Escape'){ if (VR.state.gameMode === 'race') VR.race.toMenu(); VR.missions.closeModal(); return; }
  if (!VR.ui.modal.classList.contains('hidden')) return;
  if (['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code)) e.preventDefault();
  if (e.repeat) return;
  if (e.code === 'KeyH') return VR.ui.honk();
  if (e.code === 'Digit1') return VR.ui.selectVeh('police');
  if (e.code === 'Digit2') return VR.ui.selectVeh('fire');
  if (e.code === 'Digit3') return VR.ui.selectVeh('trash');
  if (e.code === 'Digit4') return VR.ui.selectVeh('sport');
  if (e.code === 'Digit5') return VR.ui.selectVeh('sport2');
  if (e.code === 'Digit6') return VR.ui.selectVeh('heli');
  const k = KEYMAP[e.code];
  if (k){ VR.state.keys.add(k); VR.physics.enterFree(); }
});
window.addEventListener('keyup', e => { VR.state.raw.delete(e.code); const k = KEYMAP[e.code]; if (k) VR.state.keys.delete(k); });
window.addEventListener('blur', () => VR.state.keys.clear());
document.addEventListener('pointerdown', VR.audio.ensureAudio, { once: true });
VR.utils.$('loaderCar').innerHTML = VR.vehicles.VEHICLES.police.svg;
document.querySelectorAll('.veh-btn').forEach(b => {
  b.querySelector('.veh-ico').innerHTML = VR.vehicles.VEHICLES[b.dataset.veh].svg;
  b.addEventListener('click', () => VR.ui.selectVeh(b.dataset.veh));
});
document.querySelectorAll('.mis-btn').forEach(b => b.addEventListener('click', () => {
  const k = b.dataset.mis, p = VR.missions.POIS[k];
  VR.physics.driveTo(p.access.x, p.access.y, k, VR.config.MISSION_TOAST[k]);
}));
VR.utils.$('hornBtn').addEventListener('click', VR.ui.honk);
VR.utils.$('legendBtn').addEventListener('click', () => VR.utils.$('legend').classList.toggle('show'));
VR.utils.$('btnFree').addEventListener('click', () => { VR.audio.ensureAudio(); VR.sfx.pop(); VR.race.startFree(); });
VR.utils.$('btnRace').addEventListener('click', () => { VR.audio.ensureAudio(); VR.sfx.star(); VR.race.startRace(); });
VR.utils.$('btnAgain').addEventListener('click', () => { VR.sfx.pop(); VR.race.startRace(); });
VR.utils.$('btnMenu').addEventListener('click', () => { VR.sfx.pop(); VR.race.toMenu(); });
VR.utils.$('btnRetry').addEventListener('click', () => {
  VR.state.hearts = 3; VR.state.over = false;
  VR.ui.chipHearts.querySelector('b').textContent = VR.state.hearts;
  VR.state.state.hp = 100; VR.state.state.deadT = 0; VR.state.state.invT = 2; VR.state.state.vel = 0;
  const rp = VR.physics.nearestRoadPoint(VR.state.state.pos.x, VR.state.state.pos.y);
  VR.state.state.pos = { x: rp.x, y: rp.y };
  VR.utils.$('gameOver').classList.add('hidden');
  VR.sfx.star();
});
VR.utils.$('btnMenu2').addEventListener('click', () => { VR.state.over = false; VR.utils.$('gameOver').classList.add('hidden'); VR.race.toMenu(); });

/* ================= CORRIDA 2 JOGADORES ================= */
  return {};
})();
