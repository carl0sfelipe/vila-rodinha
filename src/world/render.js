window.VR = window.VR || {};
VR.render = (() => {
function drawSkidMarks(){
  for (const s of VR.state.skidMarks){
    VR.canvas.ctx.save(); VR.canvas.ctx.translate(s.x, s.y); VR.canvas.ctx.rotate(s.a*Math.PI/180);
    VR.canvas.ctx.fillStyle = `rgba(30,32,38,${.32*s.life})`;
    VR.canvas.ctx.fillRect(-2.5, -6, 5, 12);
    VR.canvas.ctx.restore();
  }
}
function drawWorldContent(t, dt){
  VR.cityDraw.drawGround();
  VR.cityDraw.drawBlocks();
  VR.citySpecial.drawPlaza(t); VR.citySpecial.drawPark(t); VR.citySpecial.drawParking(); VR.zones.drawAterro(t); VR.zones.drawOficina(t);
  VR.cityDraw.drawRoads();
  VR.render.drawSkidMarks();
  for (const sc of VR.state.scorches){
    VR.canvas.ctx.globalAlpha = Math.max(0, sc.life*.4);
    VR.canvas.ctx.fillStyle = '#1c2026';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(sc.x, sc.y, sc.r, 0, 7); VR.canvas.ctx.fill();
  }
  VR.canvas.ctx.globalAlpha = 1;
  VR.zones.drawTrash(t);
  for (const p of VR.state.parked) VR.citySpecial.drawParkedCar(p);
  for (const b of VR.state.buildings) VR.cityDraw.drawBuilding(b);
  VR.landmarks.drawPolice(t); VR.landmarks.drawHospital(t); VR.landmarks.drawBank(t); VR.landmarks2.drawTowers(t);
  for (const tr of VR.state.trees) VR.cityDraw.drawTree(tr);
  VR.fireSys.drawFireAndSmoke(t);
  VR.landmarks2.drawTarget(t);
  VR.drawFx.drawPuffs(dt);
  for (const n of VR.state.npcs) VR.npcsDraw.drawNpc(n, t);
  if (VR.state.gameMode === 'race'){
    VR.vehicles.drawRacer(VR.state.state, 'sport', t);
    VR.vehicles.drawRacer(VR.state.p2, 'sport2', t);
    VR.raceDraw.drawCheckpoints(t);
  } else {
    VR.robber.drawRobber(t);
    if (VR.state.state.deadT <= 0 && VR.state.currentVeh !== 'heli'){
      if (VR.state.state.invT > 0 && Math.sin(t*20) > 0) VR.canvas.ctx.globalAlpha = .35;
      VR.vehiclesDraw.drawPlayer(t, VR.state.currentVeh, VR.state.state.pos, VR.state.state.rot, VR.state.state.vel);
      VR.canvas.ctx.globalAlpha = 1;
      VR.combat.drawHpBar(VR.state.state.pos.x, VR.state.state.pos.y - 46, VR.state.state.hp);
      if (VR.state.state.hp < 35) VR.combat.drawCarFire(VR.state.state.pos.x, VR.state.state.pos.y, t, 0);
    }
    if (VR.state.boosting && VR.state.currentVeh === 'trash'){
      VR.canvas.ctx.save();
      VR.canvas.ctx.strokeStyle = 'rgba(62,207,110,.55)'; VR.canvas.ctx.lineWidth = 4;
      VR.canvas.ctx.setLineDash([18,26]); VR.canvas.ctx.lineDashOffset = -t*160;
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(VR.state.state.pos.x, VR.state.state.pos.y, 130, 0, 7); VR.canvas.ctx.stroke();
      VR.canvas.ctx.restore();
    }
  }
  VR.drawFx.drawShots();
  for (const k of Object.keys(VR.missions.POIS)) VR.pins.drawPin(VR.missions.POIS[k], t);
  VR.pins.drawPin(VR.config.ATERRO_PIN, t);
  if (VR.state.gameMode !== 'race' && VR.state.currentVeh === 'heli' && VR.state.state.deadT <= 0){
    if (VR.state.state.invT > 0 && Math.sin(t*20) > 0) VR.canvas.ctx.globalAlpha = .35;
    VR.vehiclesDraw.drawPlayer(t, 'heli', VR.state.state.pos, VR.state.state.rot, VR.state.state.vel);
    VR.canvas.ctx.globalAlpha = 1;
    VR.combat.drawHpBar(VR.state.state.pos.x, VR.state.state.pos.y - 62, VR.state.state.hp);
    if (VR.state.keys.has('action') && VR.ui.modal.classList.contains('hidden')){
      VR.canvas.ctx.save();
      VR.canvas.ctx.strokeStyle = 'rgba(120,200,255,.5)'; VR.canvas.ctx.lineWidth = 4;
      for (const [r,sp] of [[70,140],[130,-110],[190,90]]){
        VR.canvas.ctx.setLineDash([16,22]); VR.canvas.ctx.lineDashOffset = t*sp;
        VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(VR.state.state.pos.x, VR.state.state.pos.y, r, 0, 7); VR.canvas.ctx.stroke();
      }
      VR.canvas.ctx.restore();
    }
  }
  VR.drawFx.drawFloats();
  VR.ambient.drawAmbient(t, dt);
}
function drawViewport(t, dt, camO, vx, vy, vw, vh){
  const shx = VR.state.camShake > .1 ? (Math.random()*2-1)*VR.state.camShake : 0;
  const shy = VR.state.camShake > .1 ? (Math.random()*2-1)*VR.state.camShake : 0;
  VR.canvas.ctx.setTransform(1,0,0,1,0,0);
  VR.canvas.ctx.save();
  VR.canvas.ctx.beginPath(); VR.canvas.ctx.rect(vx*VR.canvas.dpr, vy*VR.canvas.dpr, vw*VR.canvas.dpr, vh*VR.canvas.dpr); VR.canvas.ctx.clip();
  VR.canvas.ctx.setTransform(VR.canvas.dpr*camO.zoom, 0, 0, VR.canvas.dpr*camO.zoom,
    VR.canvas.dpr*(vx + vw/2 - camO.x*camO.zoom) + shx*VR.canvas.dpr,
    VR.canvas.dpr*(vy + vh/2 - camO.y*camO.zoom) + shy*VR.canvas.dpr);
  VR.render.drawWorldContent(t, dt);
  VR.canvas.ctx.restore();
}
function draw(t, dt){
  VR.render.drawViewport(t, dt, VR.canvas.cam, 0, 0, VR.canvas.cw, VR.canvas.ch);
  VR.canvas.ctx.setTransform(1,0,0,1,0,0);
  VR.canvas.ctx.fillStyle = VR.canvas.vignette; VR.canvas.ctx.fillRect(0,0,VR.canvas.cw*VR.canvas.dpr,VR.canvas.ch*VR.canvas.dpr);
  if (VR.state.gameMode === 'free' && (VR.state.currentVeh === 'sport' || VR.state.currentVeh === 'sport2'))
    VR.vehicles.drawBoostBar(VR.state.state.boost, VR.canvas.cw/2-90, VR.canvas.ch-88);
}
  return { drawSkidMarks, drawWorldContent, drawViewport, draw };
})();
