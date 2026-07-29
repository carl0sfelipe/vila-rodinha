window.VR = window.VR || {};
VR.physics = (() => {
function setSpeed(kmh){
  if (kmh === VR.state.lastKmh) return;
  VR.state.lastKmh = kmh; VR.utils.$('kmh').textContent = kmh; VR.audio.engine(kmh);
}
function onRoad(x,y){
  for (const rx of VR.config.RX) if (Math.abs(x-rx) <= VR.config.HALF) return true;
  for (const ry of VR.config.RY) if (Math.abs(y-ry) <= VR.config.HALF) return true;
  return false;
}
function enterFree(){
  if (VR.state.mode !== 'free'){ VR.state.mode = 'free'; VR.state.state.mission = null; }
  VR.utils.$('hint').classList.add('gone');
}
function trySkid(dt){ VR.state.skidT -= dt; if (VR.state.skidT <= 0){ VR.sfx.skid(); VR.state.skidT = .4; } }

/* ---------- GPS: snap + BFS pelas ruas ---------- */
function nearestRoadPoint(x,y){
  let best = null, bd = 1e9;
  for (const rx of VR.config.RX){ const d = Math.abs(x-rx); if (d < bd){ bd = d; best = { x: rx, y: VR.utils.clamp(y,0,VR.config.WORLD.h) }; } }
  for (const ry of VR.config.RY){ const d = Math.abs(y-ry); if (d < bd){ bd = d; best = { x: VR.utils.clamp(x,0,VR.config.WORLD.w), y: ry }; } }
  return best;
}
function nearestIntersection(x,y){
  let bi=0, bj=0, bdi=1e9, bdj=1e9;
  VR.config.RX.forEach((rx,i)=>{ const d=Math.abs(x-rx); if(d<bdi){bdi=d;bi=i;} });
  VR.config.RY.forEach((ry,j)=>{ const d=Math.abs(y-ry); if(d<bdj){bdj=d;bj=j;} });
  return [bi,bj];
}
function bfs(a,b){
  const key = (i,j)=>i+','+j;
  const prev = new Map([[key(a[0],a[1]), null]]);
  const q = [a];
  while (q.length){
    const [i,j] = q.shift();
    if (i===b[0] && j===b[1]){
      const out = []; let cur = [i,j];
      while (cur){ out.unshift(cur); cur = prev.get(key(cur[0],cur[1])); }
      return out;
    }
    for (const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1]]){
      const ni=i+di, nj=j+dj;
      if (ni<0||nj<0||ni>=VR.config.RX.length||nj>=VR.config.RY.length) continue;
      const k = key(ni,nj);
      if (prev.has(k)) continue;
      prev.set(k,[i,j]); q.push([ni,nj]);
    }
  }
  return null;
}
function driveTo(wx, wy, mission = null, label = ''){
  VR.audio.ensureAudio();
  const snap = VR.physics.nearestRoadPoint(wx, wy);
  const path = VR.physics.bfs(VR.physics.nearestIntersection(VR.state.state.pos.x, VR.state.state.pos.y), VR.physics.nearestIntersection(snap.x, snap.y));
  if (!path) return;
  VR.state.state.wps = path.map(([i,j]) => ({ x: VR.config.RX[i], y: VR.config.RY[j] }));
  VR.state.state.wps.push(snap);
  VR.state.state.wpi = 0; VR.state.state.target = snap; VR.state.state.mission = mission;
  VR.state.mode = 'auto';
  if (label) VR.ui.toast(label);
  VR.utils.$('hint').classList.add('gone');
}
function stopVehicle(){ VR.state.state.mission = null; VR.state.state.vel = 0; VR.physics.setSpeed(0); }

function tickAuto(dt){
  if (VR.state.state.deadT > 0){ VR.state.state.vel = 0; VR.physics.setSpeed(0); return; }
  const V = VR.vehicles.VEHICLES[VR.state.currentVeh];
  const wp = VR.state.state.wps[VR.state.state.wpi];
  const dx = wp.x - VR.state.state.pos.x, dy = wp.y - VR.state.state.pos.y, d = Math.hypot(dx,dy);
  if (d < 12){
    VR.state.state.wpi++;
    if (VR.state.state.wpi >= VR.state.state.wps.length){ VR.physics.arrive(); return; }
    return;
  }
  const brg = Math.atan2(dx,-dy)*180/Math.PI;
  VR.state.state.rot = VR.utils.lerpAngle(VR.state.state.rot, brg, Math.min(1, dt*8));
  VR.state.state.moveAng = VR.state.state.rot;
  let sp = V.speed * (VR.state.boosting ? 2.2 : 1);
  const nxt = VR.state.state.wps[VR.state.state.wpi+1];
  if (nxt){
    const brg2 = Math.atan2(nxt.x-wp.x, -(nxt.y-wp.y))*180/Math.PI;
    if (Math.abs(((brg2-brg+540)%360)-180) > 35 && d < 95) sp *= .42;
  }
  VR.state.state.vel += (sp - VR.state.state.vel)*Math.min(1, dt*3);
  const h = VR.state.state.rot*Math.PI/180, m = VR.state.state.vel*dt;
  VR.state.state.pos.x += Math.sin(h)*m; VR.state.state.pos.y -= Math.cos(h)*m;
  VR.physics.setSpeed(Math.round(VR.state.state.vel*.45));
}
function tickFree(dt){
  if (VR.state.state.deadT > 0){ VR.state.state.vel = 0; VR.physics.setSpeed(0); return; }
  const kThr  = (VR.state.keys.has('up')?1:0) - (VR.state.keys.has('down')?1:0);
  const kSter = (VR.state.keys.has('right')?1:0) - (VR.state.keys.has('left')?1:0);
  const thr   = VR.utils.clamp(kThr + VR.state.magic.thr, -1, 1);
  const steer = VR.utils.clamp(kSter + VR.state.magic.steer, -1, 1);
  VR.state.magic.thr   *= Math.pow(.5, dt/.6);
  VR.state.magic.steer *= Math.pow(.5, dt/.6);

  const V = VR.vehicles.VEHICLES[VR.state.currentVeh];
  const road = VR.physics.onRoad(VR.state.state.pos.x, VR.state.state.pos.y);
  const isSport = VR.state.currentVeh === 'sport' || VR.state.currentVeh === 'sport2';
  const drifting = isSport && Math.abs(steer) > .4 && Math.abs(VR.state.state.vel) > 90;
  const sportBoost = isSport && VR.state.keys.has('action') && VR.state.state.boost > 0;
  VR.state.state.boost = VR.utils.clamp(VR.state.state.boost + (sportBoost ? -38 : 16)*dt, 0, 100);
  let cap = (VR.state.currentVeh === 'heli' || road) ? V.speed : V.speed*.5;
  let acc = 300;
  if (VR.state.boosting){ cap *= 2.8; acc = 680; }
  if (sportBoost){ cap *= 1.65; acc = 620; }
  if (VR.state.state.hp < 35) cap *= .6;
  VR.state.state.vel += thr * acc * dt;
  VR.state.state.vel -= VR.state.state.vel * (drifting ? .35 : road ? .7 : 1.4) * dt;
  VR.state.state.vel = VR.utils.clamp(VR.state.state.vel, -cap*.4, cap);
  if (Math.abs(VR.state.state.vel) < 2 && thr === 0) VR.state.state.vel = 0;

  const grip = Math.min(1, Math.abs(VR.state.state.vel)/60) * Math.sign(VR.state.state.vel || 1);
  VR.state.state.rot += steer * (drifting ? 300 : 165) * dt * grip;
  VR.state.state.moveAng = drifting ? VR.utils.lerpAngle(VR.state.state.moveAng, VR.state.state.rot, Math.min(1, dt*2.4)) : VR.state.state.rot;

  const h = VR.state.state.rot*Math.PI/180, mh = VR.state.state.moveAng*Math.PI/180, m = VR.state.state.vel*dt;
  VR.state.state.pos.x = VR.utils.clamp(VR.state.state.pos.x + Math.sin(mh)*m, 14, VR.config.WORLD.w-14);
  VR.state.state.pos.y = VR.utils.clamp(VR.state.state.pos.y - Math.cos(mh)*m, 14, VR.config.WORLD.h-14);
  VR.physics.setSpeed(Math.round(Math.abs(VR.state.state.vel)*.45));

  if (VR.state.boosting && Math.abs(VR.state.state.vel) > 100 && Math.abs(steer) > .2){
    VR.physics.trySkid(dt);
    const bx = Math.sin(h), by = -Math.cos(h), px = Math.cos(h), py = Math.sin(h);
    for (const s of [-1,1]){
      VR.state.skidMarks.push({ x: VR.state.state.pos.x + px*12*s - bx*20, y: VR.state.state.pos.y + py*12*s - by*20, a: VR.state.state.rot, life: 1 });
    }
    if (VR.state.skidMarks.length > 500) VR.state.skidMarks.splice(0, VR.state.skidMarks.length-500);
  }
  if (Math.abs(thr) > .3 && Math.abs(VR.state.state.vel) > 30){
    VR.state.puffT -= dt;
    if (VR.state.puffT <= 0){
      VR.state.puffT = .12;
      const bx = Math.sin(h), by = -Math.cos(h);
      VR.state.puffs.push({ x: VR.state.state.pos.x - bx*36, y: VR.state.state.pos.y - by*36, r: 4, life: 1 });
    }
  }
  if (drifting){
    VR.state.driftScore += (Math.abs(steer)*.09 + .02) * Math.abs(VR.state.state.vel) * dt;
    VR.utils.$('driftHud').classList.remove('hidden');
    VR.utils.$('driftN').textContent = Math.round(VR.state.driftScore);
    const bx = Math.sin(h), by = -Math.cos(h), px = Math.cos(h), py = Math.sin(h);
    for (const s of [-1,1]){
      VR.state.skidMarks.push({ x: VR.state.state.pos.x + px*12*s - bx*20, y: VR.state.state.pos.y + py*12*s - by*20, a: VR.state.state.moveAng, life: 1 });
      if (Math.random() < dt*26) VR.state.puffs.push({ x: VR.state.state.pos.x + px*12*s - bx*28, y: VR.state.state.pos.y + py*12*s - by*28, r: 5, life: 1 });
    }
    if (VR.state.skidMarks.length > 500) VR.state.skidMarks.splice(0, VR.state.skidMarks.length-500);
    VR.physics.trySkid(dt);
    VR.state.camShake = Math.max(VR.state.camShake, 1.2);
  } else if (VR.state.driftScore > 0) VR.physics.payoutDrift();
  if (sportBoost){
    const bx = Math.sin(h), by = -Math.cos(h), px = Math.cos(h), py = Math.sin(h);
    for (let k=0;k<2;k++) VR.state.flames.push({
      x: VR.state.state.pos.x - bx*38 + px*(Math.random()*14-7),
      y: VR.state.state.pos.y - by*38 + py*(Math.random()*14-7),
      r: 3+Math.random()*4, life: 1,
      color: ['#ffce3a','#ff9838','#7ef0ff'][(Math.random()*3)|0] });
    VR.state.camShake = Math.max(VR.state.camShake, 1.6);
  }
}
function arrive(){
  VR.state.state.pos = { ...state.target };
  VR.state.state.vel = 0; VR.physics.setSpeed(0);
  const m = VR.state.state.mission; VR.state.state.mission = null; VR.state.mode = 'idle';
  if (m) setTimeout(() => VR.missions.openPoi(m), 300);
}

/* ================= VIDA AMBIENTE ================= */
function payoutDrift(){
  const pay = Math.floor(VR.state.driftScore/30);
  if (pay > 0){
    VR.economy.addReward('coins', pay, VR.ui.chipCoins);
    VR.particles.floatTxt(VR.state.state.pos.x, VR.state.state.pos.y-50, 'DRIFT! +'+pay+' moedas', '#e8681a');
    if (pay >= 5) VR.sfx.win(); else VR.sfx.star();
  }
  VR.state.driftScore = 0;
  VR.utils.$('driftHud').classList.add('hidden');
}
  return { setSpeed, onRoad, enterFree, trySkid, nearestRoadPoint, nearestIntersection, bfs, driveTo, stopVehicle, tickAuto, tickFree, arrive, payoutDrift };
})();
