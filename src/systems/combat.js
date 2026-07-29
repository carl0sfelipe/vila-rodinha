window.VR = window.VR || {};
VR.combat = (() => {
function fireBullet(){
  const h = VR.state.state.rot*Math.PI/180, dx = Math.sin(h), dy = -Math.cos(h);
  VR.state.shots.push({ type:'bullet', x: VR.state.state.pos.x+dx*42, y: VR.state.state.pos.y+dy*42,
    vx: dx*640, vy: dy*640, ang: VR.state.state.rot, life: .75 });
  VR.state.state.vel -= 5; VR.state.camShake = Math.max(VR.state.camShake, 1.4);
  VR.sfx.shoot();
}
function fireWater(){
  const h = VR.state.state.rot*Math.PI/180;
  for (let k=0;k<2;k++){
    const a = (VR.state.state.rot + (Math.random()*16-8))*Math.PI/180;
    const sp = 320 + Math.random()*90;
    VR.state.shots.push({ type:'water', x: VR.state.state.pos.x+Math.sin(h)*44, y: VR.state.state.pos.y-Math.cos(h)*44,
      vx: Math.sin(a)*sp, vy: -Math.cos(a)*sp, ang: 0, life: .38+Math.random()*.1 });
  }
  VR.state.state.vel -= 1;
  if ((VR.state.wSnd = (VR.state.wSnd+1)%4) === 0) VR.sfx.water();
}
function updateActions(dt){
  VR.state.actionCd -= dt; VR.state.npcHonkCd -= dt; VR.state.crashCd -= dt; VR.state.fullCd -= dt;
  if (!VR.state.keys.has('action') || !VR.ui.modal.classList.contains('hidden')) return;
  if (VR.state.currentVeh === 'police' && VR.state.actionCd <= 0){ VR.state.actionCd = .16; VR.combat.fireBullet(); }
  else if (VR.state.currentVeh === 'fire' && VR.state.actionCd <= 0){ VR.state.actionCd = .05; VR.combat.fireWater(); }
}
function updateShots(dt){
  for (let i=VR.state.shots.length-1;i>=0;i--){
    const s = VR.state.shots[i];
    s.x += s.vx*dt; s.y += s.vy*dt; s.life -= dt;
    let dead = s.life <= 0 || s.x < 0 || s.y < 0 || s.x > VR.config.WORLD.w || s.y > VR.config.WORLD.h;
    if (!dead && VR.state.robber && VR.state.robber.dead === undefined && Math.hypot(s.x-VR.state.robber.x, s.y-VR.state.robber.y) < 30){
      VR.robber.hitRobber(22); dead = true;
    }
    if (!dead && s.type === 'water' && VR.state.fire && Math.hypot(s.x-VR.state.fire.x, s.y-VR.state.fire.y) < 85){
      VR.state.fire.hp--;
      VR.particles.burstFx(s.x, s.y, '#ffffff', 4, 90);
      if ((VR.state.hissCnt = (VR.state.hissCnt+1)%4) === 0) VR.sfx.hiss();
      if (VR.state.fire.hp <= 0) VR.fireSys.extinguish(); else VR.alerts.updateAlertBar();
      dead = true;
    }
    if (!dead && s.type === 'bullet' && VR.cityGen.hitSolid(s.x, s.y)){
      VR.particles.burstFx(s.x, s.y, '#ffd54a', 8, 160);
      VR.state.rings.push({ x:s.x, y:s.y, r:4, life:1, color:'#ffce3a' });
      VR.sfx.pewHit(); dead = true;
    }
    if (!dead) for (const n of VR.state.npcs){
      if (n.dead) continue;
      if (Math.hypot(s.x-(n.lx||0), s.y-(n.ly||0)) < 26){
        if (s.type === 'bullet'){
          VR.combat.explodeCar(n.lx, n.ly, n.color);
          n.dead = 4;
        } else {
          VR.particles.burstFx(s.x, s.y, '#69b7e8', 7, 130);
          VR.state.rings.push({ x:s.x, y:s.y, r:4, life:1, color:'#fff' });
          if (VR.state.npcHonkCd <= 0){ VR.state.npcHonkCd = .6; VR.sfx.horn(); }
        }
        dead = true; break;
      }
    }
    if (dead){
      if (s.type === 'water'){
        VR.state.rings.push({ x:s.x, y:s.y, r:3, life:1, color:'#69b7e8' });
        VR.particles.burstFx(s.x, s.y, '#8ecbe8', 4, 90);
      } else if (s.life <= 0) VR.particles.burstFx(s.x, s.y, '#ffd54a', 5, 120);
      VR.state.shots.splice(i,1);
    }
  }
  for (let i=VR.state.sparks.length-1;i>=0;i--){
    const p = VR.state.sparks[i];
    p.x += p.vx*dt; p.y += p.vy*dt; p.vx *= .9; p.vy *= .9; p.life -= dt*2.4;
    if (p.life <= 0) VR.state.sparks.splice(i,1);
  }
  for (let i=VR.state.rings.length-1;i>=0;i--){
    const r = VR.state.rings[i]; r.r += 90*dt; r.life -= dt*2.6;
    if (r.life <= 0) VR.state.rings.splice(i,1);
  }
  for (let i=VR.state.flames.length-1;i>=0;i--){
    const f = VR.state.flames[i]; f.r += 40*dt; f.life -= dt*3.2;
    if (f.life <= 0) VR.state.flames.splice(i,1);
  }
}
/* ================= COLISÕES E EXPLOSÕES ================= */
function collideSolid(x, y, r){
  for (const s of VR.cityGen.solids){
    if (x < s.x-r || x > s.x+s.w+r || y < s.y-r || y > s.y+s.h+r) continue;
    const cx = VR.utils.clamp(x, s.x, s.x+s.w), cy = VR.utils.clamp(y, s.y, s.y+s.h);
    const dx = x-cx, dy = y-cy, d2 = dx*dx+dy*dy;
    if (d2 >= r*r) continue;
    if (d2 > 1e-6){
      const d = Math.sqrt(d2);
      return { nx: dx/d, ny: dy/d, depth: r-d, cx, cy };
    }
    const left = x-s.x, right = s.x+s.w-x, top = y-s.y, bot = s.y+s.h-y;
    const m = Math.min(left, right, top, bot);
    if (m === left)  return { nx:-1, ny:0, depth:left+r,  cx:s.x,     cy:y };
    if (m === right) return { nx:1,  ny:0, depth:right+r, cx:s.x+s.w, cy:y };
    if (m === top)   return { nx:0, ny:-1, depth:top+r,   cx:x,       cy:s.y };
    return { nx:0, ny:1, depth:bot+r, cx:x, cy:s.y+s.h };
  }
  return null;
}
function crashFx(x, y){
  VR.state.crashCd = .5;
  VR.particles.burstFx(x, y, '#ffd54a', 6, 140);
  VR.state.rings.push({ x, y, r:4, life:1, color:'#ffffff' });
  VR.state.camShake = Math.max(VR.state.camShake, 3);
  VR.sfx.crash();
}
function resolvePlayerCollisions(){
  if (VR.state.currentVeh === 'heli') return;
  const hit = VR.combat.collideSolid(VR.state.state.pos.x, VR.state.state.pos.y, 22);
  if (hit){
    VR.state.state.pos.x += hit.nx*hit.depth;
    VR.state.state.pos.y += hit.ny*hit.depth;
    if (Math.abs(VR.state.state.vel) > 40){
      const dmg = Math.abs(VR.state.state.vel)*.14;
      VR.state.state.vel *= -.25;
      if (VR.state.crashCd <= 0) VR.combat.crashFx(hit.cx, hit.cy);
      if (VR.state.gameMode === 'race') VR.combat.raceDamage(VR.state.state, dmg); else VR.combat.applyPlayerDamage(dmg);
    }
  }
  for (const n of VR.state.npcs){
    if (n.dead) continue;
    const dx = VR.state.state.pos.x-(n.lx||0), dy = VR.state.state.pos.y-(n.ly||0), d = Math.hypot(dx,dy);
    if (d < 42 && d > .01){
      const push = 42-d;
      n.ox = (n.ox||0) - dx/d*push*.7;
      n.oy = (n.oy||0) - dy/d*push*.7;
      VR.state.state.pos.x += dx/d*push*.5;
      VR.state.state.pos.y += dy/d*push*.5;
      if (Math.abs(VR.state.state.vel) > 50){
        const dmg = Math.abs(VR.state.state.vel)*.12;
        if (VR.state.crashCd <= 0) VR.combat.crashFx((VR.state.state.pos.x+n.lx)/2, (VR.state.state.pos.y+n.ly)/2);
        if (VR.state.gameMode === 'race') VR.combat.raceDamage(VR.state.state, dmg*.7); else VR.combat.applyPlayerDamage(dmg*.7);
        n.hp -= dmg*1.2;
        if (n.hp <= 0 && !n.dead){ n.dead = 4; VR.combat.explodeCar(n.lx, n.ly, n.color); }
        VR.state.state.vel *= -.3;
      }
    }
  }
  if (VR.state.robber && VR.state.robber.dead === undefined){
    const dx = VR.state.state.pos.x-VR.state.robber.x, dy = VR.state.state.pos.y-VR.state.robber.y, d = Math.hypot(dx,dy);
    if (d < 46 && d > .01){
      if (Math.abs(VR.state.state.vel) > 80 && VR.state.robber.stun <= 0){
        VR.robber.hitRobber(30);
        VR.state.state.vel *= -.4;
        VR.state.robber.x -= dx/d*16; VR.state.robber.y -= dy/d*16;
        VR.state.camShake = Math.max(VR.state.camShake, 4);
      } else {
        VR.state.state.pos.x += dx/d*(46-d)*.6;
        VR.state.state.pos.y += dy/d*(46-d)*.6;
      }
    }
  }
}
function explodeCar(x, y, color){
  VR.state.bigFlash.push({ x, y, life: 1 });
  if (VR.state.scorches.length > 30) VR.state.scorches.shift();
  VR.state.scorches.push({ x, y, r: 26, life: 1 });
  VR.trash.spawnDebris(x, y);
  const cols = ['#ff3d1f','#ff7a1f','#ffce3a','#5c6670'];
  for (let k=0;k<26;k++){
    const a = Math.random()*Math.PI*2, sp = 80+Math.random()*260;
    VR.state.sparks.push({ x, y, vx:Math.cos(a)*sp, vy:Math.sin(a)*sp, life:1,
      color: k%5===0 ? color : cols[k%4], r: 2.5+Math.random()*3.5 });
  }
  for (let k=0;k<10;k++) VR.state.smoke.push({ x:x+(Math.random()*30-15), y:y+(Math.random()*30-15),
    vx:Math.random()*30-15, vy:-(20+Math.random()*40), r:8+Math.random()*10, life:1 });
  VR.state.rings.push({ x, y, r:6,  life:1, color:'#ff7a1f' });
  VR.state.rings.push({ x, y, r:14, life:1, color:'#ffce3a' });
  VR.state.camShake = Math.max(VR.state.camShake, 7);
  VR.sfx.explosion();
  if (Math.hypot(VR.state.state.pos.x-x, VR.state.state.pos.y-y) < 95){
    VR.state.state.vel *= -.5;
    if (VR.state.gameMode === 'free') VR.combat.applyPlayerDamage(25);
    else VR.combat.raceDamage(VR.state.state, 25);
  }
  if (VR.state.gameMode === 'race' && Math.hypot(VR.state.p2.pos.x-x, VR.state.p2.pos.y-y) < 95) VR.combat.raceDamage(VR.state.p2, 25);
  for (const n of VR.state.npcs){
    if (n.dead || n.hp <= 0) continue;
    if (Math.hypot((n.lx||0)-x, (n.ly||0)-y) < 105){
      n.hp -= 45;
      if (n.hp <= 0){ n.dead = 4; VR.combat.explodeCar(n.lx, n.ly, n.color); }
    }
  }
}
function applyPlayerDamage(dmg){
  if (VR.state.state.invT > 0 || VR.state.state.deadT > 0 || VR.state.gameMode !== 'free' || VR.state.over) return;
  VR.state.state.hp -= dmg;
  if (VR.state.state.hp <= 0){
    VR.state.state.hp = 0;
    VR.state.state.deadT = 1.6;
    VR.combat.explodeCar(VR.state.state.pos.x, VR.state.state.pos.y, VR.vehicles.VEH_COLOR[VR.state.currentVeh] || '#2f7bff');
    VR.state.state.vel = 0;
    VR.economy.addReward('hearts', -1, VR.ui.chipHearts);
    VR.state.coins = Math.max(0, VR.state.coins - 15);
    VR.ui.chipCoins.querySelector('b').textContent = VR.state.coins;
    if (VR.state.hearts <= 0) VR.economy.gameOver();
    else VR.ui.toast('BOOM! -1 coração e -15 moedas!');
  }
}
function raceDamage(p, dmg){
  if (p.invT > 0 || p.deadT > 0) return;
  p.hp -= dmg;
  if (p.hp <= 0){
    p.hp = 0;
    p.deadT = 1.5;
    VR.combat.explodeCar(p.pos.x, p.pos.y, p === VR.state.state ? '#e63946' : '#3457d5');
    p.vel = 0;
    VR.particles.floatTxt(p.pos.x, p.pos.y-50, 'BOOM!', '#ff3d1f');
  }
}
function drawHpBar(x, y, hp){
  const w = 36;
  VR.canvas.ctx.fillStyle = 'rgba(23,50,94,.75)';
  VR.utils.rr(VR.canvas.ctx, x-w/2-1.5, y-1.5, w+3, 8, 4); VR.canvas.ctx.fill();
  const pct = VR.utils.clamp(hp/100, 0, 1);
  if (pct > 0){
    VR.canvas.ctx.fillStyle = pct > .55 ? '#3ecf6e' : pct > .3 ? '#ffce3a' : '#ff3d1f';
    VR.utils.rr(VR.canvas.ctx, x-w/2, y, Math.max(3, w*pct), 5, 2.5); VR.canvas.ctx.fill();
  }
}
function drawCarFire(x, y, t, ph){
  const cols = ['#ff3d1f','#ff7a1f','#ffd94a'];
  for (let k=0;k<4;k++){
    const a = ph + k*1.7;
    const s = 6 + 4*Math.sin(t*13 + a);
    VR.canvas.ctx.fillStyle = cols[k%3];
    VR.canvas.ctx.beginPath();
    VR.canvas.ctx.arc(x + Math.sin(a)*8, y + Math.cos(a*1.3)*8 - 4 - 3*Math.sin(t*11+a), s, 0, 7);
    VR.canvas.ctx.fill();
  }
}
  return { fireBullet, fireWater, updateActions, updateShots, collideSolid, crashFx, resolvePlayerCollisions, explodeCar, applyPlayerDamage, raceDamage, drawHpBar, drawCarFire };
})();
