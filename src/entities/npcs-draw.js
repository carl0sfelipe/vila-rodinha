window.VR = window.VR || {};
VR.npcsDraw = (function(){
  function drawNpc(n, t){
    if (n.dead) return;
    const p = VR.npcs.npcPoint(n, n.d);
    n.lx = p.x + (n.ox||0); n.ly = p.y + (n.oy||0);
    n.rot = VR.utils.lerpAngle(n.rot, p.ang, .2);
    const liftA = n.lift > 0 ? (n.lift*(1.2-n.lift))/.36 : 0;
    const ctx = VR.canvas.ctx;
    ctx.save(); ctx.translate(n.lx, n.ly);
    ctx.fillStyle = 'rgba(23,50,94,.22)';
    ctx.beginPath(); ctx.ellipse(3,4,13*(1-.4*liftA),19*(1-.4*liftA),0,0,7); ctx.fill();
    if (liftA > 0){
      ctx.translate(0, -36*liftA);
      ctx.rotate(t*10);
      ctx.scale(1+.35*liftA, 1+.35*liftA);
    } else ctx.rotate(n.rot*Math.PI/180);
    ctx.fillStyle = n.color; VR.utils.rr(ctx,-11,-18,22,36,7); ctx.fill();
    ctx.strokeStyle = 'rgba(23,50,94,.4)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = 'rgba(23,50,94,.6)'; VR.utils.rr(ctx,-8,-12,16,8,3); ctx.fill();
    ctx.fillStyle = '#ffe27a';
    ctx.beginPath(); ctx.arc(-6,-16,2.4,0,7); ctx.arc(6,-16,2.4,0,7); ctx.fill();
    ctx.restore();
    if (n.hp < 100) VR.combat.drawHpBar(n.lx, n.ly - 34, n.hp);
    if (n.hp < 35) VR.combat.drawCarFire(n.lx, n.ly, t, n.d);
  }
  function updateNpcs(dt){
    for (const n of VR.state.npcs){
      if (n.dead){
        n.dead -= dt;
        if (n.dead <= 0){ n.dead = 0; n.d = Math.random()*n.per; n.ox = 0; n.oy = 0; n.hp = 100; }
      } else {
        if (n.lift > 0) n.lift -= dt; else n.d += n.speed*dt;
        n.ox = (n.ox||0)*Math.pow(.5, dt/.4);
        n.oy = (n.oy||0)*Math.pow(.5, dt/.4);
        if (n.hp < 35 && Math.random() < dt*5)
          VR.state.smoke.push({ x: (n.lx||0)+(Math.random()*16-8), y: (n.ly||0)+(Math.random()*16-8),
            vx: Math.random()*10-5, vy: -(24+Math.random()*20), r: 5+Math.random()*6, life: 1 });
      }
    }
  }
  return { updateNpcs, drawNpc };
})();
