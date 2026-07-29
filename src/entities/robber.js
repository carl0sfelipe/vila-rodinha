window.VR = window.VR || {};
VR.robber = (() => {
function pickRobberTarget(){
  const [i,j] = VR.state.robber.node;
  const opts = [[i+1,j],[i-1,j],[i,j+1],[i,j-1]]
    .filter(([a,b]) => a>=0 && b>=0 && a<VR.config.RX.length && b<VR.config.RY.length && !(a===VR.state.robber.pi && b===VR.state.robber.pj));
  const [a,b] = opts[(Math.random()*opts.length)|0];
  VR.state.robber.pi = i; VR.state.robber.pj = j; VR.state.robber.node = [a,b];
}
function startRobbery(){
  const p = VR.missions.POIS.vault;
  VR.state.robber = { x:p.x, y:p.y, rot:180, vel:0, hp:100, stun:0, flash:0,
    node: VR.physics.nearestIntersection(p.x, p.y), pi:-9, pj:-9 };
  VR.robber.pickRobberTarget();
  VR.state.activeEvent = { type:'robbery', t: 60 };
  VR.alerts.showAlert('robbery', 'ROUBO AO COFRE!', 'Atire com o carro de polícia para parar o bandido!');
  VR.sfx.alarm();
  VR.ui.toast('Emergência! Roubaram o cofre do banco!');
}
function edgeTarget(){
  const [i,j] = VR.state.robber.node;
  const opts = [ {x:VR.config.RX[i], y:-80}, {x:VR.config.RX[i], y:VR.config.WORLD.h+80}, {x:-80, y:VR.config.RY[j]}, {x:VR.config.WORLD.w+80, y:VR.config.RY[j]} ];
  let best = opts[0], bd = 1e9;
  for (const o of opts){ const d = Math.hypot(o.x-VR.state.robber.x, o.y-VR.state.robber.y); if (d < bd){ bd = d; best = o; } }
  return best;
}
function updateRobber(dt){
  if (VR.state.robber.dead !== undefined){ VR.state.robber.dead -= dt*.6; if (VR.state.robber.dead <= 0) VR.state.robber = null; return; }
  VR.state.robber.stun = Math.max(0, VR.state.robber.stun - dt);
  VR.state.robber.flash = Math.max(0, VR.state.robber.flash - dt*2);
  const tp = VR.state.robber.fleeing ? VR.state.robber.fleeTarget : { x: VR.config.RX[VR.state.robber.node[0]], y: VR.config.RY[VR.state.robber.node[1]] };
  const dx = tp.x - VR.state.robber.x, dy = tp.y - VR.state.robber.y, d = Math.hypot(dx,dy);
  const spd = VR.state.robber.stun > 0 ? 0 : VR.state.robber.fleeing ? 270 : 185;
  VR.state.robber.vel += (spd - VR.state.robber.vel)*Math.min(1, dt*2.5);
  if (d > 8){
    VR.state.robber.rot = VR.utils.lerpAngle(VR.state.robber.rot, Math.atan2(dx,-dy)*180/Math.PI, Math.min(1, dt*6));
    const h = VR.state.robber.rot*Math.PI/180, m = VR.state.robber.vel*dt;
    VR.state.robber.x += Math.sin(h)*m; VR.state.robber.y -= Math.cos(h)*m;
  } else if (!VR.state.robber.fleeing) VR.robber.pickRobberTarget();
  if (VR.state.robber && (VR.state.robber.x < -60 || VR.state.robber.x > VR.config.WORLD.w+60 || VR.state.robber.y < -60 || VR.state.robber.y > VR.config.WORLD.h+60)) VR.state.robber = null;
}
function hitRobber(dmg){
  VR.state.robber.hp -= dmg; VR.state.robber.stun = .55; VR.state.robber.flash = .5;
  VR.particles.burstFx(VR.state.robber.x, VR.state.robber.y, '#ffd54a', 10, 180);
  VR.state.rings.push({ x:VR.state.robber.x, y:VR.state.robber.y, r:6, life:1, color:'#ffce3a' });
  VR.sfx.pewHit();
  VR.particles.floatTxt(VR.state.robber.x, VR.state.robber.y-44, '-'+dmg, '#ff2d2d');
  VR.alerts.updateAlertBar();
  if (VR.state.robber.hp <= 0) VR.robber.captureRobber();
}
function captureRobber(){
  const rx = VR.state.robber.x, ry = VR.state.robber.y;
  VR.combat.explodeCar(rx, ry, '#3a3f4a');
  for (let k=0;k<12;k++){
    const a = Math.random()*Math.PI*2, sp = 100+Math.random()*190;
    VR.state.sparks.push({ x:rx, y:ry, vx:Math.cos(a)*sp, vy:Math.sin(a)*sp, life:1,
      color:'#3ecf6e', r: 3+Math.random()*3 });
  }
  VR.state.robber = null;
  VR.economy.addReward('coins', 25, VR.ui.chipCoins); VR.economy.missionStar();
  VR.particles.floatTxt(rx, ry-56, '+25 moedas', '#c8930a');
  VR.sfx.win();
  VR.ui.toast('Cofre recuperado! O bandido voou pelos ares!');
  VR.alerts.endEvent();
}
function drawRobber(t){
  if (!VR.state.robber) return;
  const r = VR.state.robber;
  VR.canvas.ctx.save(); VR.canvas.ctx.translate(r.x, r.y);
  if (r.dead !== undefined) VR.canvas.ctx.globalAlpha = Math.max(0, r.dead);
  VR.canvas.ctx.fillStyle = 'rgba(23,50,94,.25)';
  VR.canvas.ctx.beginPath(); VR.canvas.ctx.ellipse(3,5,16,24,0,0,7); VR.canvas.ctx.fill();
  VR.canvas.ctx.rotate(r.rot*Math.PI/180);
  VR.canvas.ctx.fillStyle = '#3a3f4a'; VR.utils.rr(VR.canvas.ctx,-14,-22,28,44,8); VR.canvas.ctx.fill();
  VR.canvas.ctx.strokeStyle = '#171a20'; VR.canvas.ctx.lineWidth = 3; VR.canvas.ctx.stroke();
  VR.canvas.ctx.fillStyle = '#20242c'; VR.utils.rr(VR.canvas.ctx,-10,-15,20,9,3); VR.canvas.ctx.fill();
  VR.canvas.ctx.fillStyle = '#3ecf6e';
  VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(0,8,10,0,7); VR.canvas.ctx.fill();
  VR.canvas.ctx.strokeStyle = '#1d7a41'; VR.canvas.ctx.lineWidth = 2.5; VR.canvas.ctx.stroke();
  VR.canvas.ctx.fillStyle = '#fff';
  VR.canvas.ctx.font = '700 12px Fredoka, sans-serif'; VR.canvas.ctx.textAlign='center'; VR.canvas.ctx.textBaseline='middle';
  VR.canvas.ctx.fillText('$', 0, 9);
  VR.canvas.ctx.restore();
  if (r.flash > 0){
    VR.canvas.ctx.globalAlpha = Math.min(1, r.flash*1.6);
    VR.canvas.ctx.fillStyle = '#fff';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(r.x, r.y, 26, 0, 7); VR.canvas.ctx.fill();
    VR.canvas.ctx.globalAlpha = 1;
  }
  if (r.stun > 0 && r.dead === undefined){
    VR.canvas.ctx.fillStyle = '#ffce3a'; VR.canvas.ctx.strokeStyle = '#c8930a'; VR.canvas.ctx.lineWidth = 1.5;
    for (const o of [0, Math.PI]){
      const a = t*9 + o;
      VR.utils.starPath(VR.canvas.ctx, r.x + Math.cos(a)*26, r.y + Math.sin(a)*26 - 10, 6, 2.6);
      VR.canvas.ctx.fill(); VR.canvas.ctx.stroke();
    }
  }
  if (r.dead === undefined && !r.fleeing){
    const bob = Math.sin(t*6)*4;
    VR.canvas.ctx.fillStyle = '#ff2d2d';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(r.x, r.y-48+bob, 12, 0, 7); VR.canvas.ctx.fill();
    VR.canvas.ctx.strokeStyle = '#17325e'; VR.canvas.ctx.lineWidth = 3; VR.canvas.ctx.stroke();
    VR.canvas.ctx.fillStyle = '#fff';
    VR.canvas.ctx.font = '800 16px Nunito, sans-serif'; VR.canvas.ctx.textAlign='center'; VR.canvas.ctx.textBaseline='middle';
    VR.canvas.ctx.fillText('!', r.x, r.y-47+bob);
  }
  if (r.dead === undefined){
    VR.combat.drawHpBar(r.x, r.y - 70, r.hp);
    if (r.hp < 35) VR.combat.drawCarFire(r.x, r.y, t, 3);
  }
}

/* ================= EVENTOS: INCÊNDIO ================= */
  return { pickRobberTarget, startRobbery, edgeTarget, updateRobber, hitRobber, captureRobber, drawRobber };
})();
