window.VR = window.VR || {};
VR.raceDraw = (() => {
function drawCheckpoints(t){
  const s0 = VR.config.CPS[0];
  for (let r=0;r<2;r++) for (let c=0;c<4;c++){
    VR.canvas.ctx.fillStyle = (r+c)%2 ? '#ffffff' : '#17325e';
    VR.canvas.ctx.fillRect(s0.x-36+c*18, s0.y-9+r*9, 18, 9);
  }
  for (let i=1;i<VR.config.CPS.length;i++){
    const cp = VR.config.CPS[i];
    const n1 = VR.state.state.cp === i && !VR.state.state.finished;
    const n2 = VR.state.p2.cp === i && !VR.state.p2.finished;
    VR.canvas.ctx.save();
    if (n1){
      VR.canvas.ctx.strokeStyle = '#e63946'; VR.canvas.ctx.lineWidth = 6;
      VR.canvas.ctx.setLineDash([16,14]); VR.canvas.ctx.lineDashOffset = -t*80;
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(cp.x, cp.y, 58 + Math.sin(t*5)*5, 0, 7); VR.canvas.ctx.stroke();
    }
    if (n2){
      VR.canvas.ctx.strokeStyle = '#3457d5'; VR.canvas.ctx.lineWidth = 6;
      VR.canvas.ctx.setLineDash([16,14]); VR.canvas.ctx.lineDashOffset = t*80;
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(cp.x, cp.y, n1 ? 42 : 58 + Math.sin(t*5)*5, 0, 7); VR.canvas.ctx.stroke();
    }
    if (!n1 && !n2){
      VR.canvas.ctx.strokeStyle = 'rgba(255,206,58,.55)'; VR.canvas.ctx.lineWidth = 4;
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(cp.x, cp.y, 20, 0, 7); VR.canvas.ctx.stroke();
    }
    VR.canvas.ctx.restore();
  }
  VR.raceDraw.arrowFor(VR.state.state, '#e63946', t);
  VR.raceDraw.arrowFor(VR.state.p2, '#3457d5', t);
}
function arrowFor(p, color, t){
  if (p.finished || p.deadT > 0) return;
  const cp = VR.config.CPS[p.cp];
  const a = Math.atan2(cp.y-p.pos.y, cp.x-p.pos.x);
  const d = 72 + Math.sin(t*5)*6;
  VR.canvas.ctx.save();
  VR.canvas.ctx.translate(p.pos.x + Math.cos(a)*d, p.pos.y + Math.sin(a)*d);
  VR.canvas.ctx.rotate(a);
  VR.canvas.ctx.fillStyle = color;
  VR.canvas.ctx.beginPath(); VR.canvas.ctx.moveTo(13,0); VR.canvas.ctx.lineTo(-8,-9); VR.canvas.ctx.lineTo(-3,0); VR.canvas.ctx.lineTo(-8,9); VR.canvas.ctx.closePath();
  VR.canvas.ctx.fill();
  VR.canvas.ctx.strokeStyle = '#fff'; VR.canvas.ctx.lineWidth = 2; VR.canvas.ctx.stroke();
  VR.canvas.ctx.restore();
}
function drawRace(t, dt){
  VR.render.drawViewport(t, dt, VR.state.cam1, 0, 0, VR.canvas.cw/2, VR.canvas.ch);
  VR.render.drawViewport(t, dt, VR.state.cam2, VR.canvas.cw/2, 0, VR.canvas.cw/2, VR.canvas.ch);
  VR.canvas.ctx.setTransform(VR.canvas.dpr,0,0,VR.canvas.dpr,0,0);
  for (let y=0; y<VR.canvas.ch; y+=24){
    VR.canvas.ctx.fillStyle = (y/24)%2 ? '#ffffff' : '#17325e';
    VR.canvas.ctx.fillRect(VR.canvas.cw/2-4, y, 8, 24);
  }
  VR.raceDraw.drawRaceHud(t);
}
function outlinedText(txt, x, y, fill, font, align){
  VR.canvas.ctx.font = font; VR.canvas.ctx.textAlign = align || 'left'; VR.canvas.ctx.textBaseline = 'middle';
  VR.canvas.ctx.lineWidth = 5; VR.canvas.ctx.strokeStyle = 'rgba(23,50,94,.9)'; VR.canvas.ctx.strokeText(txt, x, y);
  VR.canvas.ctx.fillStyle = fill; VR.canvas.ctx.fillText(txt, x, y);
}
function hudPanel(i, p, color, label, t){
  const vx = i * VR.canvas.cw/2;
  VR.canvas.ctx.fillStyle = color;
  VR.utils.rr(VR.canvas.ctx, vx+14, 14, 172, 36, 12); VR.canvas.ctx.fill();
  VR.canvas.ctx.strokeStyle = '#17325e'; VR.canvas.ctx.lineWidth = 3; VR.canvas.ctx.stroke();
  VR.raceDraw.outlinedText(label, vx+100, 33, '#fff', "700 19px Fredoka, sans-serif", 'center');
  VR.raceDraw.outlinedText('VOLTA ' + Math.min(p.lap, VR.config.LAPS) + '/' + VR.config.LAPS + '   CP ' + p.cp + '/' + VR.config.CPS.length,
    vx+16, 70, '#fff', "800 15px Nunito, sans-serif");
  VR.canvas.ctx.fillStyle = 'rgba(23,50,94,.6)'; VR.utils.rr(VR.canvas.ctx, vx+16, 86, 140, 12, 6); VR.canvas.ctx.fill();
  const pct = VR.utils.clamp(p.hp/100, 0, 1);
  if (pct > 0){
    VR.canvas.ctx.fillStyle = pct > .55 ? '#3ecf6e' : pct > .3 ? '#ffce3a' : '#ff3d1f';
    VR.utils.rr(VR.canvas.ctx, vx+18, 88, 136*pct, 8, 4); VR.canvas.ctx.fill();
  }
  const bx = vx + VR.canvas.cw/4 - 90, by = VR.canvas.ch - 46;
  VR.canvas.ctx.fillStyle = 'rgba(23,50,94,.6)'; VR.utils.rr(VR.canvas.ctx, bx, by, 180, 16, 8); VR.canvas.ctx.fill();
  if (p.boost > 0){
    VR.canvas.ctx.fillStyle = '#ffce3a';
    VR.utils.rr(VR.canvas.ctx, bx+2, by+2, Math.max(4, 176*p.boost/100), 12, 6); VR.canvas.ctx.fill();
  }
  VR.raceDraw.outlinedText('TURBO', bx+90, by-10, '#fff', "900 11px Nunito, sans-serif", 'center');
  if (p.finished) VR.raceDraw.outlinedText('VENCEU!', vx+VR.canvas.cw/4, VR.canvas.ch/2-130, '#ffce3a', "700 54px Fredoka, sans-serif", 'center');
  if (p.wrongT > 1 && Math.sin(t*10) > 0)
    VR.raceDraw.outlinedText('VOLTE!', vx+VR.canvas.cw/4, 140, '#ff3d1f', "700 40px Fredoka, sans-serif", 'center');
}
function drawRaceHud(t){
  VR.canvas.ctx.setTransform(VR.canvas.dpr,0,0,VR.canvas.dpr,0,0);
  VR.raceDraw.hudPanel(0, VR.state.state, '#e63946', 'P1 · SETAS', t);
  VR.raceDraw.hudPanel(1, VR.state.p2, '#3457d5', 'P2 · WASD', t);
  if (VR.state.race.count > 0){
    const n = Math.ceil(VR.state.race.count);
    const sc = 1 + (VR.state.race.count % 1)*.35;
    VR.canvas.ctx.save(); VR.canvas.ctx.translate(VR.canvas.cw/2, VR.canvas.ch/2-60); VR.canvas.ctx.scale(sc, sc);
    VR.canvas.ctx.font = '700 130px Fredoka, sans-serif'; VR.canvas.ctx.textAlign='center'; VR.canvas.ctx.textBaseline='middle';
    VR.canvas.ctx.lineWidth = 14; VR.canvas.ctx.strokeStyle = '#17325e'; VR.canvas.ctx.strokeText(n, 0, 0);
    VR.canvas.ctx.fillStyle = '#ffce3a'; VR.canvas.ctx.fillText(n, 0, 0);
    VR.canvas.ctx.restore();
  } else if (VR.state.race.goT > 0){
    VR.canvas.ctx.font = '700 120px Fredoka, sans-serif'; VR.canvas.ctx.textAlign='center'; VR.canvas.ctx.textBaseline='middle';
    VR.canvas.ctx.lineWidth = 14; VR.canvas.ctx.strokeStyle = '#17325e'; VR.canvas.ctx.strokeText('VAI!', VR.canvas.cw/2, VR.canvas.ch/2-60);
    VR.canvas.ctx.fillStyle = '#3ecf6e'; VR.canvas.ctx.fillText('VAI!', VR.canvas.cw/2, VR.canvas.ch/2-60);
  }
}
  return { drawCheckpoints, arrowFor, drawRace, outlinedText, hudPanel, drawRaceHud };
})();
