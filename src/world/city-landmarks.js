window.VR = window.VR || {};
VR.landmarks = (function() {
  function drawPolice(t) {
    const b = VR.config.blockRect(0,1), x = b.x+26, y = b.y+26, w = 276, h = 276;
    const off = 16;
    VR.canvas.ctx.fillStyle = 'rgba(23,50,94,.16)'; VR.utils.rr(VR.canvas.ctx,x+off+7,y+off+9,w,h,8); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = '#1d4fb8'; VR.utils.rr(VR.canvas.ctx,x+off,y+off,w,h,8); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = '#2f7bff'; VR.utils.rr(VR.canvas.ctx,x,y,w,h,8); VR.canvas.ctx.fill();
    VR.canvas.ctx.strokeStyle = 'rgba(255,255,255,.85)'; VR.canvas.ctx.lineWidth = 6;
    VR.utils.rr(VR.canvas.ctx,x+14,y+14,w-28,h-28,6); VR.canvas.ctx.stroke();
    VR.canvas.ctx.fillStyle = '#fff';
    VR.utils.starPath(VR.canvas.ctx, x+w/2, y+h/2, 52, 22); VR.canvas.ctx.fill();
    VR.canvas.ctx.strokeStyle = '#c8930a'; VR.canvas.ctx.lineWidth = 4; VR.canvas.ctx.stroke();
    const ph = Math.floor(t*2.4)%2;
    VR.canvas.ctx.save();
    VR.canvas.ctx.shadowBlur = 16;
    VR.canvas.ctx.shadowColor = ph ? '#ff4757' : '#409cff';
    VR.canvas.ctx.fillStyle = ph ? '#ff4757' : '#409cff'; VR.utils.rr(VR.canvas.ctx, x+w/2-34, y+30, 30, 14, 4); VR.canvas.ctx.fill();
    VR.canvas.ctx.shadowColor = ph ? '#409cff' : '#ff4757';
    VR.canvas.ctx.fillStyle = ph ? '#409cff' : '#ff4757'; VR.utils.rr(VR.canvas.ctx, x+w/2+4, y+30, 30, 14, 4); VR.canvas.ctx.fill();
    VR.canvas.ctx.restore();
  }
  function drawHospital(t) {
    const b = VR.config.blockRect(3,0), x = b.x+26, y = b.y+26, w = 276, h = 276;
    const off = 16;
    VR.canvas.ctx.fillStyle = 'rgba(23,50,94,.16)'; VR.utils.rr(VR.canvas.ctx,x+off+7,y+off+9,w,h,8); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = '#c3ccd8'; VR.utils.rr(VR.canvas.ctx,x+off,y+off,w,h,8); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = '#f8fafc'; VR.utils.rr(VR.canvas.ctx,x,y,w,h,8); VR.canvas.ctx.fill();
    VR.canvas.ctx.strokeStyle = 'rgba(23,50,94,.15)'; VR.canvas.ctx.lineWidth = 4;
    VR.utils.rr(VR.canvas.ctx,x+12,y+12,w-24,h-24,6); VR.canvas.ctx.stroke();
    VR.canvas.ctx.fillStyle = '#ff4757';
    VR.utils.rr(VR.canvas.ctx, x+w/2-42, y+h/2-14, 84, 28, 6); VR.canvas.ctx.fill();
    VR.utils.rr(VR.canvas.ctx, x+w/2-14, y+h/2-42, 28, 84, 6); VR.canvas.ctx.fill();
    const a = .35 + .35*Math.sin(t*4);
    VR.canvas.ctx.fillStyle = `rgba(255,71,87,${a})`;
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(x+24, y+24, 9, 0, 7); VR.canvas.ctx.fill();
  }
  function drawBank(t) {
    const b = VR.config.blockRect(4,3), x = b.x+30, y = b.y+30, w = 268, h = 268;
    const off = 18;
    VR.canvas.ctx.fillStyle = 'rgba(23,50,94,.16)'; VR.utils.rr(VR.canvas.ctx,x+off+7,y+off+9,w,h,8); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = '#98a3b3'; VR.utils.rr(VR.canvas.ctx,x+off,y+off,w,h,8); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = '#cdd5e0'; VR.utils.rr(VR.canvas.ctx,x,y,w,h,8); VR.canvas.ctx.fill();
    VR.canvas.ctx.strokeStyle = '#c8930a'; VR.canvas.ctx.lineWidth = 5;
    VR.utils.rr(VR.canvas.ctx,x+14,y+14,w-28,h-28,6); VR.canvas.ctx.stroke();
    VR.canvas.ctx.fillStyle = '#ffce3a';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(x+w/2, y+h/2, 30, 0, 7); VR.canvas.ctx.fill();
    VR.canvas.ctx.strokeStyle = '#c8930a'; VR.canvas.ctx.lineWidth = 4; VR.canvas.ctx.stroke();
    VR.canvas.ctx.fillStyle = '#7a5200';
    VR.canvas.ctx.font = '700 38px Fredoka, sans-serif'; VR.canvas.ctx.textAlign = 'center'; VR.canvas.ctx.textBaseline = 'middle';
    VR.canvas.ctx.fillText('$', x+w/2, y+h/2+2);
    const glow = .4 + .4*Math.sin(t*3);
    VR.canvas.ctx.save();
    VR.canvas.ctx.shadowBlur = 22; VR.canvas.ctx.shadowColor = `rgba(255,206,58,${glow})`;
    VR.canvas.ctx.fillStyle = '#ffce3a';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(b.x+10, b.y+164, 17, 0, 7); VR.canvas.ctx.fill();
    VR.canvas.ctx.restore();
    VR.canvas.ctx.strokeStyle = '#7a5200'; VR.canvas.ctx.lineWidth = 3;
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(b.x+10, b.y+164, 17, 0, 7); VR.canvas.ctx.stroke();
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(b.x+10, b.y+164, 5, 0, 7); VR.canvas.ctx.stroke();
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.moveTo(b.x+10, b.y+164); VR.canvas.ctx.lineTo(b.x+10, b.y+174); VR.canvas.ctx.stroke();
  }
  return { drawPolice, drawHospital, drawBank };
})();
