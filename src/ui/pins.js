window.VR = window.VR || {};
VR.pins = (() => {
function drawPin(p, t){
  const bob = Math.sin(t*2 + p.phase)*6;
  const x = p.x, y = p.y + bob;
  VR.canvas.ctx.fillStyle = 'rgba(23,50,94,.25)';
  VR.canvas.ctx.beginPath(); VR.canvas.ctx.ellipse(p.x, p.y+5, 15, 6, 0, 0, 7); VR.canvas.ctx.fill();
  VR.canvas.ctx.beginPath();
  VR.canvas.ctx.moveTo(x, y);
  VR.canvas.ctx.bezierCurveTo(x-8, y-18, x-26, y-30, x-26, y-52);
  VR.canvas.ctx.arc(x, y-52, 26, Math.PI, 0);
  VR.canvas.ctx.bezierCurveTo(x+26, y-30, x+8, y-18, x, y);
  VR.canvas.ctx.closePath();
  VR.canvas.ctx.fillStyle = p.color; VR.canvas.ctx.fill();
  VR.canvas.ctx.strokeStyle = '#17325e'; VR.canvas.ctx.lineWidth = 3.5; VR.canvas.ctx.stroke();
  VR.canvas.ctx.fillStyle = '#fff';
  VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(x, y-52, 18, 0, 7); VR.canvas.ctx.fill();
  VR.canvas.ctx.save(); VR.canvas.ctx.translate(x, y-52);
  if (p === VR.missions.POIS.police){
    VR.canvas.ctx.fillStyle = '#ffce3a'; VR.canvas.ctx.strokeStyle = '#c8930a'; VR.canvas.ctx.lineWidth = 2;
    VR.utils.starPath(VR.canvas.ctx, 0, 0, 14, 6); VR.canvas.ctx.fill(); VR.canvas.ctx.stroke();
  } else if (p === VR.missions.POIS.hospital){
    VR.canvas.ctx.fillStyle = '#ff5a7a';
    VR.canvas.ctx.beginPath();
    VR.canvas.ctx.moveTo(0, 11);
    VR.canvas.ctx.bezierCurveTo(-13, 3, -12, -10, 0, -4);
    VR.canvas.ctx.bezierCurveTo(12, -10, 13, 3, 0, 11);
    VR.canvas.ctx.fill();
  } else if (p === VR.missions.POIS.park){
    VR.canvas.ctx.fillStyle = '#7a4a21'; VR.canvas.ctx.fillRect(-2, 2, 4, 10);
    VR.canvas.ctx.fillStyle = '#3ecf6e';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(0,-3,9,0,7); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = '#2fb45c';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(-6,2,5,0,7); VR.canvas.ctx.arc(6,2,5,0,7); VR.canvas.ctx.fill();
  } else if (p === VR.missions.POIS.vault){
    VR.canvas.ctx.fillStyle = '#a0632f'; VR.utils.rr(VR.canvas.ctx,-11,-2,22,13,3); VR.canvas.ctx.fill();
    VR.canvas.ctx.strokeStyle = '#4a2c12'; VR.canvas.ctx.lineWidth = 2; VR.canvas.ctx.stroke();
    VR.canvas.ctx.fillStyle = '#7a4a21';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.moveTo(-11,-2); VR.canvas.ctx.quadraticCurveTo(0,-14, 11,-2); VR.canvas.ctx.closePath(); VR.canvas.ctx.fill(); VR.canvas.ctx.stroke();
    VR.canvas.ctx.fillStyle = '#ffce3a';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(0,3,4,0,7); VR.canvas.ctx.fill();
    VR.canvas.ctx.strokeStyle = '#c8930a'; VR.canvas.ctx.stroke();
  } else if (p === VR.config.ATERRO_PIN){
    VR.canvas.ctx.fillStyle = '#3f6b35'; VR.utils.rr(VR.canvas.ctx,-9,-8,18,19,4); VR.canvas.ctx.fill();
    VR.canvas.ctx.strokeStyle = '#27471f'; VR.canvas.ctx.lineWidth = 2; VR.canvas.ctx.stroke();
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.moveTo(-9,-1); VR.canvas.ctx.lineTo(9,-1); VR.canvas.ctx.stroke();
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(0,-8,5,Math.PI,0); VR.canvas.ctx.stroke();
  } else {
    VR.canvas.ctx.strokeStyle = '#e8681a'; VR.canvas.ctx.lineWidth = 4; VR.canvas.ctx.lineCap = 'round';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(-3,-4,6,.8,5.5); VR.canvas.ctx.stroke();
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.moveTo(1,1); VR.canvas.ctx.lineTo(9,10); VR.canvas.ctx.stroke();
  }
  VR.canvas.ctx.restore();
  VR.canvas.ctx.font = '800 12px Nunito, sans-serif'; VR.canvas.ctx.textAlign = 'center'; VR.canvas.ctx.textBaseline = 'middle';
  const tw = VR.canvas.ctx.measureText(p.tag).width;
  VR.canvas.ctx.fillStyle = 'rgba(23,50,94,.92)';
  VR.utils.rr(VR.canvas.ctx, x-tw/2-9, y+10, tw+18, 20, 10); VR.canvas.ctx.fill();
  VR.canvas.ctx.fillStyle = '#fff'; VR.canvas.ctx.fillText(p.tag, x, y+21);
}
/* ================= PODERES ESPECIAIS (espaço) ================= */
  return { drawPin };
})();
