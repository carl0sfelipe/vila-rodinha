window.VR = window.VR || {};
window.VR.drawFx = (() => {
  function drawPuffs(dt){
    for (let i=VR.state.puffs.length-1;i>=0;i--){
      const p = VR.state.puffs[i];
      p.r += 16*dt; p.life -= dt*1.6;
      if (p.life <= 0){ VR.state.puffs.splice(i,1); continue; }
      VR.canvas.ctx.fillStyle = `rgba(120,126,138,${.28*p.life})`;
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(p.x,p.y,p.r,0,7); VR.canvas.ctx.fill();
    }
  }
  function drawShots(){
    for (const s of VR.state.shots){
      VR.canvas.ctx.save(); VR.canvas.ctx.translate(s.x, s.y);
      if (s.type === 'bullet'){
        VR.canvas.ctx.rotate(s.ang*Math.PI/180);
        VR.canvas.ctx.shadowBlur = 10; VR.canvas.ctx.shadowColor = '#ffce3a';
        VR.canvas.ctx.fillStyle = '#ffd54a'; VR.canvas.ctx.strokeStyle = '#c8930a'; VR.canvas.ctx.lineWidth = 1.5;
        VR.utils.starPath(VR.canvas.ctx, 0, 0, 8, 3.5); VR.canvas.ctx.fill(); VR.canvas.ctx.stroke();
      } else {
        VR.canvas.ctx.fillStyle = 'rgba(105,183,232,.9)';
        VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(0,0,4.5,0,7); VR.canvas.ctx.fill();
        VR.canvas.ctx.fillStyle = 'rgba(255,255,255,.7)';
        VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(-1.2,-1.2,1.6,0,7); VR.canvas.ctx.fill();
      }
      VR.canvas.ctx.restore();
    }
    for (const f of VR.state.flames){
      VR.canvas.ctx.globalAlpha = Math.max(0, f.life*.9);
      VR.canvas.ctx.fillStyle = f.color;
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(f.x, f.y, f.r, 0, 7); VR.canvas.ctx.fill();
    }
    for (const p of VR.state.sparks){
      VR.canvas.ctx.globalAlpha = Math.max(0, p.life);
      VR.canvas.ctx.fillStyle = p.color;
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(p.x, p.y, p.r, 0, 7); VR.canvas.ctx.fill();
    }
    for (const r of VR.state.rings){
      VR.canvas.ctx.globalAlpha = Math.max(0, r.life);
      VR.canvas.ctx.strokeStyle = r.color; VR.canvas.ctx.lineWidth = 3.5;
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(r.x, r.y, r.r, 0, 7); VR.canvas.ctx.stroke();
    }
    for (const f of VR.state.bigFlash){
      VR.canvas.ctx.globalAlpha = Math.max(0, f.life*.85);
      VR.canvas.ctx.fillStyle = '#fff';
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(f.x, f.y, 34, 0, 7); VR.canvas.ctx.fill();
    }
    VR.canvas.ctx.globalAlpha = 1;
  }
  function drawFloats(){
    VR.canvas.ctx.font = '800 15px Nunito, sans-serif'; VR.canvas.ctx.textAlign = 'center'; VR.canvas.ctx.textBaseline = 'middle';
    for (const f of VR.state.floats){
      VR.canvas.ctx.globalAlpha = Math.max(0, f.life);
      VR.canvas.ctx.lineWidth = 4; VR.canvas.ctx.strokeStyle = 'rgba(23,50,94,.85)';
      VR.canvas.ctx.strokeText(f.txt, f.x, f.y);
      VR.canvas.ctx.fillStyle = f.color;
      VR.canvas.ctx.fillText(f.txt, f.x, f.y);
    }
    VR.canvas.ctx.globalAlpha = 1;
  }
  return { drawPuffs, drawShots, drawFloats };
})();
