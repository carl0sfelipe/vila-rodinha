window.VR = window.VR || {};
VR.fireSys = (() => {
function startFire(){
  const s = VR.config.FIRE_SPOTS[(Math.random()*VR.config.FIRE_SPOTS.length)|0];
  VR.state.fire = { x:s.x, y:s.y, hp:26, max:26, seed: Array.from({length:8}, () => Math.random()*6) };
  VR.state.activeEvent = { type:'fire', t: 75 };
  VR.alerts.showAlert('fire', 'FOGO '+s.name+'!', 'Apague com a água do caminhão de bombeiro!');
  VR.sfx.alarm();
  VR.ui.toast('Socorro! Pegou fogo '+s.name.toLowerCase()+'!');
}
function updateFire(dt){
  if (Math.random() < dt*9) VR.state.smoke.push({
    x: VR.state.fire.x + (Math.random()*48-24), y: VR.state.fire.y - 12,
    vx: Math.random()*14-7, vy: -(30+Math.random()*28),
    r: 7+Math.random()*9, life: 1 });
}
function extinguish(){
  VR.particles.burstFx(VR.state.fire.x, VR.state.fire.y, '#ffffff', 18, 170);
  for (let k=0;k<12;k++) VR.state.smoke.push({ x:VR.state.fire.x+(Math.random()*60-30), y:VR.state.fire.y-10,
    vx:Math.random()*20-10, vy:-(40+Math.random()*30), r:10+Math.random()*10, life:1 });
  VR.economy.addReward('hearts', 1, VR.ui.chipHearts); VR.economy.addReward('coins', 20, VR.ui.chipCoins); VR.economy.missionStar();
  VR.particles.floatTxt(VR.state.fire.x, VR.state.fire.y-46, 'Cidade salva!', '#1d7a41');
  VR.sfx.win();
  VR.ui.toast('Incêndio apagado! +1 coração e +20 moedas');
  VR.state.fire = null;
  VR.alerts.endEvent();
}
function drawFireAndSmoke(t){
  if (VR.state.fire){
    const g = VR.canvas.ctx.createRadialGradient(VR.state.fire.x,VR.state.fire.y,0,VR.state.fire.x,VR.state.fire.y,130);
    g.addColorStop(0,'rgba(255,120,30,.38)'); g.addColorStop(1,'rgba(255,120,30,0)');
    VR.canvas.ctx.fillStyle = g;
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(VR.state.fire.x, VR.state.fire.y, 130, 0, 7); VR.canvas.ctx.fill();
    const cols = ['#ff3d1f','#ff7a1f','#ffb01f','#ffd94a'];
    for (let k=0;k<8;k++){
      const a = k/8*Math.PI*2 + VR.state.fire.seed[k];
      const rad = 24 + 9*Math.sin(t*9 + k*2.1);
      const s = 15 + 7*Math.sin(t*13 + k*1.7);
      VR.canvas.ctx.fillStyle = cols[k%4];
      VR.canvas.ctx.beginPath();
      VR.canvas.ctx.arc(VR.state.fire.x + Math.cos(a)*rad*.8, VR.state.fire.y + Math.sin(a)*rad*.8 - 8 - 5*Math.sin(t*11+k), s, 0, 7);
      VR.canvas.ctx.fill();
    }
    VR.canvas.ctx.fillStyle = '#fff3c4';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(VR.state.fire.x, VR.state.fire.y-6, 12 + 3*Math.sin(t*15), 0, 7); VR.canvas.ctx.fill();
  }
  for (const s of VR.state.smoke){
    VR.canvas.ctx.globalAlpha = Math.max(0, s.life*.35);
    VR.canvas.ctx.fillStyle = '#5c6670';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(s.x, s.y, s.r, 0, 7); VR.canvas.ctx.fill();
  }
  VR.canvas.ctx.globalAlpha = 1;
}

/* ================= ALERTA DE EVENTO ================= */
  return { startFire, updateFire, extinguish, drawFireAndSmoke };
})();
