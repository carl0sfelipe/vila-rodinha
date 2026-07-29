window.VR = window.VR || {};
VR.loop = (() => {
let lastT = 0, booted = false;
function frame(now){
  const t = now/1000;
  const dt = Math.min(.05, t - lastT || .016); lastT = t;
  if (VR.state.gameMode === 'race'){
    VR.race.tickRace(dt, t);
    VR.npcsDraw.updateNpcs(dt);
    VR.particles.decayFx(dt);
    VR.state.camShake = Math.max(0, VR.state.camShake - dt*12);
    VR.raceDraw.drawRace(t, dt);
    VR.ui.drawMinimap();
    if (!booted){ booted = true; setTimeout(() => VR.utils.$('loader').classList.add('done'), 500); }
    requestAnimationFrame(VR.loop.frame);
    return;
  }
  if (VR.state.gameMode === 'menu'){
    VR.canvas.cam.zoom = .8;
    VR.canvas.cam.x = VR.config.WORLD.w/2 + Math.cos(t*.06)*640;
    VR.canvas.cam.y = VR.config.WORLD.h/2 + Math.sin(t*.06)*440;
    VR.npcsDraw.updateNpcs(dt);
    VR.particles.decayFx(dt);
    VR.render.draw(t, dt);
    if (!booted){ booted = true; setTimeout(() => VR.utils.$('loader').classList.add('done'), 500); }
    requestAnimationFrame(VR.loop.frame);
    return;
  }
  VR.state.boosting = VR.state.keys.has('action') && VR.state.currentVeh === 'trash' && VR.ui.modal.classList.contains('hidden');
  if (VR.state.boosting && !VR.state.wasBoost){ VR.ui.toast('TURBO DO CAMINHÃO DE LIXO!'); VR.sfx.boost(); }
  VR.state.wasBoost = VR.state.boosting;
  if (VR.state.mode === 'auto') VR.physics.tickAuto(dt);
  else if (VR.state.mode === 'free') VR.physics.tickFree(dt);
  else VR.physics.setSpeed(0);
  VR.combat.updateActions(dt);
  VR.combat.updateShots(dt);
  VR.combat.resolvePlayerCollisions();
  if (VR.state.state.deadT > 0){
    VR.state.state.deadT -= dt;
    if (VR.state.state.deadT <= 0 && VR.state.hearts > 0 && !VR.state.over){
      const rp = VR.physics.nearestRoadPoint(VR.state.state.pos.x, VR.state.state.pos.y);
      VR.state.state.pos = { x: rp.x, y: rp.y };
      VR.state.state.hp = 100; VR.state.state.invT = 2; VR.state.state.vel = 0;
      VR.state.mode = 'idle';
    }
  }
  if (VR.state.state.invT > 0) VR.state.state.invT -= dt;
  if (VR.state.state.hp < 35 && VR.state.state.deadT <= 0 && Math.random() < dt*7)
    VR.state.smoke.push({ x: VR.state.state.pos.x+(Math.random()*20-10), y: VR.state.state.pos.y+(Math.random()*20-10),
      vx: Math.random()*10-5, vy: -(24+Math.random()*20), r: 6+Math.random()*6, life: 1 });
  if (!VR.state.activeEvent && !VR.state.robber && !VR.state.fire){
    VR.state.nextEventIn -= dt;
    if (VR.state.nextEventIn <= 0) (Math.random() < .5 ? VR.robber.startRobbery : VR.fireSys.startFire)();
  }
  if (VR.state.robber) VR.robber.updateRobber(dt);
  if (VR.state.fire) VR.fireSys.updateFire(dt);
  if (VR.state.activeEvent){
    VR.state.activeEvent.t -= dt;
    if (VR.state.activeEvent.t <= 0){
      if (VR.state.activeEvent.type === 'robbery' && VR.state.robber && VR.state.robber.dead === undefined && !VR.state.robber.fleeing){
        VR.state.robber.fleeing = true; VR.state.robber.fleeTarget = VR.robber.edgeTarget();
        VR.ui.toast('Ah não! O bandido escapou…'); VR.sfx.lose();
        VR.alerts.endEvent();
      } else if (VR.state.activeEvent.type === 'fire' && VR.state.fire){
        VR.economy.addReward('hearts', -1, VR.ui.chipHearts);
        VR.ui.toast('Que tristeza! O fogo queimou tudo… -1 coração'); VR.sfx.lose();
        VR.state.fire = null; VR.alerts.endEvent();
        if (VR.state.hearts <= 0) VR.economy.gameOver();
      }
    }
  }
  VR.state.trashTimer -= dt;
  if (VR.state.trashTimer <= 0){ VR.state.trashTimer = 2.5 + Math.random()*3; VR.trash.spawnTrash(); }
  VR.trash.collectTrash(dt);
  if (VR.state.combo > 0){
    VR.state.comboT -= dt;
    VR.utils.$('comboBar').style.width = Math.max(0, VR.state.comboT/3*100)+'%';
    if (VR.state.comboT <= 0){ VR.state.combo = 0; VR.economy.updateCombo(); }
  }
  if (VR.state.currentVeh === 'heli' && VR.state.keys.has('action') && VR.ui.modal.classList.contains('hidden')){
    VR.state.vortexT -= dt;
    if (VR.state.vortexT <= 0){ VR.state.vortexT = .35; VR.sfx.whoosh(); }
    for (let i=VR.state.trashItems.length-1;i>=0;i--){
      const tr = VR.state.trashItems[i];
      const dx = VR.state.state.pos.x-tr.x, dy = VR.state.state.pos.y-tr.y, d = Math.hypot(dx,dy);
      if (d >= 220) continue;
      if (d < 26){
        VR.state.trashItems.splice(i,1);
        VR.economy.addReward('coins', 2, VR.ui.chipCoins);
        VR.particles.floatTxt(tr.x, tr.y-14, '+2 moedas', '#0891b2');
        VR.particles.burstFx(tr.x, tr.y, '#7ef0ff', 5, 110);
        VR.sfx.collect();
      } else {
        tr.x += (dx/d*190 - dy/d*170)*dt;
        tr.y += (dy/d*190 + dx/d*170)*dt;
      }
    }
    for (const n of VR.state.npcs){
      if (!n.dead && Math.hypot(VR.state.state.pos.x-(n.lx||0), VR.state.state.pos.y-(n.ly||0)) < 150) n.lift = 1.2;
    }
    if (VR.state.robber && VR.state.robber.dead === undefined && VR.state.robber.stun <= 0 &&
        Math.hypot(VR.state.state.pos.x-VR.state.robber.x, VR.state.state.pos.y-VR.state.robber.y) < 150){
      VR.state.robber.stun = 1.5;
      VR.particles.floatTxt(VR.state.robber.x, VR.state.robber.y-44, 'Atordoado!', '#0891b2');
    }
  }
  if (VR.state.currentVeh === 'trash'){
    if (VR.state.dumpT > 0){
      VR.state.dumpT -= dt;
      if (VR.state.dumpT <= 0 && VR.state.cargo > 0){
        VR.state.dumpT = .13;
        VR.state.cargo--; VR.state.dumped++; VR.state.totalDumped++;
        VR.economy.updateCargoChip();
        const a = Math.random()*Math.PI*2, d = Math.random()*60;
        const tx = VR.config.ATERRO.x + Math.cos(a)*d, ty = VR.config.ATERRO.y + Math.sin(a)*d;
        VR.state.sparks.push({ x: VR.state.state.pos.x, y: VR.state.state.pos.y, vx: (tx-VR.state.state.pos.x)*4, vy: (ty-VR.state.state.pos.y)*4,
          life: .35, color: ['#3f6b35','#c99a5b','#9aa3ad'][VR.state.dumped%3], r: 4.5 });
        VR.sfx.collect();
        if (VR.state.cargo === 0){
          const pay = VR.state.dumped*5*VR.state.dumpMult;
          VR.economy.addReward('coins', pay, VR.ui.chipCoins);
          VR.particles.floatTxt(VR.config.ATERRO.x, VR.config.ATERRO.y-50, (VR.state.dumpMult > 1 ? 'x'+VR.state.dumpMult+'! ' : '') + '+' + pay + ' moedas', '#c8930a');
          VR.sfx.win();
          VR.state.dumped = 0; VR.state.combo = 0; VR.state.comboT = 0; VR.economy.updateCombo();
        }
      }
    } else if (VR.state.cargo > 0 && Math.hypot(VR.state.state.pos.x-VR.config.ATERRO.x, VR.state.state.pos.y-VR.config.ATERRO.y) < 110){
      VR.state.dumpT = .13; VR.state.dumped = 0; VR.state.dumpMult = Math.max(1, VR.state.combo);
      VR.ui.toast('Despejando o lixo!' + (VR.state.dumpMult > 1 ? ' COMBO x'+VR.state.dumpMult+'!' : ''));
    }
  }
  if (VR.state.state.deadT <= 0 && VR.state.state.hp < 100 &&
      Math.hypot(VR.state.state.pos.x-VR.config.OFICINA.zone.x, VR.state.state.pos.y-VR.config.OFICINA.zone.y) < 70){
    if (VR.state.coins > 0){
      VR.state.repairT -= dt;
      if (VR.state.repairT <= 0){
        VR.state.repairT = .15;
        VR.state.state.hp = Math.min(100, VR.state.state.hp + 5);
        VR.state.coins--;
        VR.ui.chipCoins.querySelector('b').textContent = VR.state.coins;
        VR.sfx.wrench();
        VR.particles.burstFx(VR.state.state.pos.x, VR.state.state.pos.y-12, '#ffce3a', 2, 90);
        if (VR.state.state.hp >= 100){ VR.ui.toast('Carro consertado! Novinho em folha!'); VR.sfx.win(); }
      }
    } else if (VR.state.fullCd <= 0){
      VR.state.fullCd = 3;
      VR.ui.toast('Sem moedas! O conserto parou…');
    }
  }
  VR.particles.decayFx(dt);
  if (VR.state.boosting){
    VR.state.camShake = Math.max(VR.state.camShake, 5);
    const h = VR.state.state.rot*Math.PI/180, bx = Math.sin(h), by = -Math.cos(h), px = Math.cos(h), py = Math.sin(h);
    for (let k=0;k<3;k++){
      VR.state.flames.push({ x: VR.state.state.pos.x - bx*44 + px*(Math.random()*18-9),
        y: VR.state.state.pos.y - by*44 + py*(Math.random()*18-9),
        r: 4+Math.random()*5, life: 1,
        color: ['#ffce3a','#ff9838','#ff5a5f','#9aa3ad'][(Math.random()*4)|0] });
    }
    VR.audio.engine(Math.abs(Math.round(VR.state.state.vel*.45)) + 70);
  }
  VR.state.camShake = Math.max(0, VR.state.camShake - dt*12);
  VR.npcsDraw.updateNpcs(dt);

  const tx = VR.state.state.pos.x, ty = VR.state.state.pos.y;
  VR.canvas.cam.x += (tx - VR.canvas.cam.x)*Math.min(1, dt*6);
  VR.canvas.cam.y += (ty - VR.canvas.cam.y)*Math.min(1, dt*6);
  VR.canvas.clampCam();
  VR.render.draw(t, dt);
  VR.ui.drawMinimap();
  if (!booted){ booted = true; setTimeout(() => VR.utils.$('loader').classList.add('done'), 500); }
}
  return { frame };
})();
