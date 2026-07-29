window.VR = window.VR || {};
VR.race = (() => {
function camFollow(camO, pos, dt){
  camO.x += (pos.x - camO.x)*Math.min(1, dt*6);
  camO.y += (pos.y - camO.y)*Math.min(1, dt*6);
  VR.canvas.clampCamObj(camO, VR.canvas.cw/2, VR.canvas.ch);
}
function tickRacer(p, inp, dt){
  if (p.deadT > 0) return;
  const V = VR.vehicles.VEHICLES[p === VR.state.state ? 'sport' : 'sport2'];
  const thr = (inp.up ? 1 : 0) - (inp.down ? 1 : 0);
  const steer = (inp.right ? 1 : 0) - (inp.left ? 1 : 0);
  const boostingR = inp.boost && p.boost > 0;
  const drifting = Math.abs(steer) > .4 && Math.abs(p.vel) > 90;
  p.boost = VR.utils.clamp(p.boost + (boostingR ? -38 : 16)*dt, 0, 100);
  const cap = V.speed * (boostingR ? 1.65 : 1) * (p.hp < 35 ? .6 : 1);
  p.vel += thr * (boostingR ? 620 : 320) * dt;
  p.vel -= p.vel * (drifting ? .35 : .7) * dt;
  p.vel = VR.utils.clamp(p.vel, -cap*.4, cap);
  if (Math.abs(p.vel) < 2 && thr === 0) p.vel = 0;
  const grip = Math.min(1, Math.abs(p.vel)/60) * Math.sign(p.vel || 1);
  p.rot += steer * (drifting ? 300 : 170) * dt * grip;
  p.moveAng = drifting ? VR.utils.lerpAngle(p.moveAng, p.rot, Math.min(1, dt*2.4)) : p.rot;
  const h = p.rot*Math.PI/180, mh = p.moveAng*Math.PI/180, m = p.vel*dt;
  p.pos.x = VR.utils.clamp(p.pos.x + Math.sin(mh)*m, 14, VR.config.WORLD.w-14);
  p.pos.y = VR.utils.clamp(p.pos.y - Math.cos(mh)*m, 14, VR.config.WORLD.h-14);
  if (drifting){
    const bx = Math.sin(h), by = -Math.cos(h), px = Math.cos(h), py = Math.sin(h);
    for (const s of [-1,1]){
      VR.state.skidMarks.push({ x: p.pos.x + px*12*s - bx*20, y: p.pos.y + py*12*s - by*20, a: p.moveAng, life: 1 });
      if (Math.random() < dt*22) VR.state.puffs.push({ x: p.pos.x + px*12*s - bx*28, y: p.pos.y + py*12*s - by*28, r: 5, life: 1 });
    }
    if (VR.state.skidMarks.length > 500) VR.state.skidMarks.splice(0, VR.state.skidMarks.length-500);
  }
  if (boostingR){
    const bx = Math.sin(h), by = -Math.cos(h);
    VR.state.flames.push({ x: p.pos.x - bx*38, y: p.pos.y - by*38, r: 4+Math.random()*4, life: 1,
      color: ['#ffce3a','#ff9838','#ff5a5f'][(Math.random()*3)|0] });
  }
  if (p.hp < 35 && Math.random() < dt*7)
    VR.state.smoke.push({ x: p.pos.x+(Math.random()*18-9), y: p.pos.y+(Math.random()*18-9),
      vx: Math.random()*10-5, vy: -(24+Math.random()*20), r: 5+Math.random()*6, life: 1 });
  const hit = VR.combat.collideSolid(p.pos.x, p.pos.y, 22);
  if (hit){
    p.pos.x += hit.nx*hit.depth;
    p.pos.y += hit.ny*hit.depth;
    if (Math.abs(p.vel) > 40){
      VR.combat.raceDamage(p, Math.abs(p.vel)*.12);
      p.vel *= -.25;
      if (VR.state.crashCd <= 0) VR.combat.crashFx(hit.cx, hit.cy);
    }
  }
}
function racerCp(p){
  if (p.deadT > 0 || p.finished) return;
  const cp = VR.config.CPS[p.cp];
  if (Math.hypot(p.pos.x-cp.x, p.pos.y-cp.y) < 100){
    p.cp = (p.cp + 1) % VR.config.CPS.length;
    if (p.cp === 1){
      p.lap++;
      if (p.lap > VR.config.LAPS){
        p.finished = true;
        if (!VR.state.race.winner){
          VR.state.race.winner = p;
          VR.sfx.win();
          VR.ui.burst(VR.canvas.cw/2, VR.canvas.ch/2, 'confetti', 40);
          setTimeout(VR.race.showWinner, 900);
        }
      } else {
        VR.sfx.star();
        VR.particles.floatTxt(p.pos.x, p.pos.y-50, 'VOLTA ' + p.lap + '/' + VR.config.LAPS, '#ffce3a');
      }
    } else VR.sfx.pop();
  }
}
function racerCollide(){
  if (VR.state.state.deadT > 0 || VR.state.p2.deadT > 0) return;
  const dx = VR.state.state.pos.x-VR.state.p2.pos.x, dy = VR.state.state.pos.y-VR.state.p2.pos.y, d = Math.hypot(dx,dy);
  if (d < 44 && d > .01){
    const push = (44-d)/2;
    VR.state.state.pos.x += dx/d*push; VR.state.state.pos.y += dy/d*push;
    VR.state.p2.pos.x -= dx/d*push; VR.state.p2.pos.y -= dy/d*push;
    const impact = Math.abs(VR.state.state.vel) + Math.abs(VR.state.p2.vel);
    if (impact > 120){
      if (VR.state.crashCd <= 0) VR.combat.crashFx((VR.state.state.pos.x+VR.state.p2.pos.x)/2, (VR.state.state.pos.y+VR.state.p2.pos.y)/2);
      VR.combat.raceDamage(VR.state.state, impact*.09);
      VR.combat.raceDamage(VR.state.p2, impact*.09);
      VR.state.state.vel *= .6; VR.state.p2.vel *= .6;
    }
  }
}
function wrongWay(p, dt){
  const cp = VR.config.CPS[p.cp];
  const mh = p.moveAng*Math.PI/180;
  const dot = Math.sin(mh)*(cp.x-p.pos.x) + (-Math.cos(mh))*(cp.y-p.pos.y);
  p.wrongT = (p.vel > 60 && dot < 0) ? p.wrongT + dt : 0;
}
function tickRace(dt, t){
  VR.state.race.count -= dt;
  if (VR.state.race.goT > 0) VR.state.race.goT -= dt;
  const cur = Math.ceil(VR.state.race.count);
  if (cur !== VR.state.race.lastBeep && cur > 0){ VR.state.race.lastBeep = cur; VR.audio.tone(660,.15,'square',.15); }
  if (VR.state.race.count <= 0 && VR.state.race.lastBeep !== 0){ VR.state.race.lastBeep = 0; VR.state.race.goT = 1.2; VR.audio.tone(990,.4,'square',.15); }
  for (const p of [VR.state.state, VR.state.p2]){
    if (p.deadT > 0){
      p.deadT -= dt;
      if (p.deadT <= 0){
        const rp = VR.physics.nearestRoadPoint(p.pos.x, p.pos.y);
        p.pos = { x: rp.x, y: rp.y };
        p.hp = 100; p.invT = 1.5; p.vel = 0;
      }
    }
    if (p.invT > 0) p.invT -= dt;
  }
  const inp1 = { up: VR.state.raw.has('ArrowUp'), down: VR.state.raw.has('ArrowDown'), left: VR.state.raw.has('ArrowLeft'), right: VR.state.raw.has('ArrowRight'), boost: VR.state.raw.has('ShiftRight') };
  const inp2 = { up: VR.state.raw.has('KeyW'), down: VR.state.raw.has('KeyS'), left: VR.state.raw.has('KeyA'), right: VR.state.raw.has('KeyD'), boost: VR.state.raw.has('Space') };
  if (VR.state.race.count <= 0){
    VR.race.tickRacer(VR.state.state, inp1, dt);
    VR.race.tickRacer(VR.state.p2, inp2, dt);
    VR.race.racerCollide();
    VR.race.racerCp(VR.state.state);
    VR.race.racerCp(VR.state.p2);
    VR.race.wrongWay(VR.state.state, dt);
    VR.race.wrongWay(VR.state.p2, dt);
  } else { VR.state.state.vel = 0; VR.state.p2.vel = 0; }
  VR.race.camFollow(VR.state.cam1, VR.state.state.pos, dt);
  VR.race.camFollow(VR.state.cam2, VR.state.p2.pos, dt);
  VR.audio.engine(Math.max(Math.abs(VR.state.state.vel), Math.abs(VR.state.p2.vel))*.5);
}
function startRace(){
  VR.state.gameMode = 'race';
  document.body.className = 'mode-race';
  VR.utils.$('menu').classList.add('hidden');
  VR.utils.$('raceWin').classList.add('hidden');
  VR.state.robber = null; VR.state.fire = null; VR.state.activeEvent = null; VR.alerts.hideAlert();
  Object.assign(VR.state.state, { pos:{x:140,y:1180}, rot:0, moveAng:0, vel:0, hp:100, deadT:0, invT:0, boost:100, cp:1, lap:1, finished:false, wrongT:0 });
  Object.assign(VR.state.p2,    { pos:{x:140,y:1300}, rot:0, moveAng:0, vel:0, hp:100, deadT:0, invT:0, boost:100, cp:1, lap:1, finished:false, wrongT:0 });
  VR.state.race.count = 3.6; VR.state.race.goT = 0; VR.state.race.winner = null; VR.state.race.lastBeep = 99;
  VR.state.cam1.x = VR.state.state.pos.x; VR.state.cam1.y = VR.state.state.pos.y;
  VR.state.cam2.x = VR.state.p2.pos.x; VR.state.cam2.y = VR.state.p2.pos.y;
  VR.ui.toast('P1: setas + shift direito · P2: WASD + espaço');
}
function toMenu(){
  VR.state.gameMode = 'menu';
  document.body.className = 'mode-menu';
  VR.utils.$('raceWin').classList.add('hidden');
  VR.utils.$('menu').classList.remove('hidden');
}
function startFree(){
  VR.state.gameMode = 'free';
  document.body.className = 'mode-free';
  VR.utils.$('menu').classList.add('hidden');
  VR.state.hearts = 3; VR.state.over = false;
  VR.ui.chipHearts.querySelector('b').textContent = VR.state.hearts;
  VR.state.state.hp = 100; VR.state.state.deadT = 0; VR.state.state.invT = 0;
}
function showWinner(){
  const p1won = VR.state.race.winner === VR.state.state;
  VR.utils.$('winTitle').textContent = p1won ? 'P1 VENCEU!' : 'P2 VENCEU!';
  VR.utils.$('winTitle').style.color = p1won ? '#e63946' : '#3457d5';
  VR.utils.$('winSub').textContent = p1won ? 'o esportivo vermelho cruzou a linha!' : 'o esportivo azul cruzou a linha!';
  VR.utils.$('raceWin').classList.remove('hidden');
}

/* ================= LOOP ================= */
  return { camFollow, tickRacer, racerCp, racerCollide, wrongWay, tickRace, startRace, toMenu, startFree, showWinner };
})();
