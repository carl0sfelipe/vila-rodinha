window.VR = window.VR || {};
VR.landmarks2 = (function() {
  function drawTowers(t) {
    const t1 = { ...VR.cityGen.T1, ht: 38, color: '#64a6bd', roof:'plain', d1:.3, d2:.3 };
    const t2 = { ...VR.cityGen.T2, ht: 32, color: '#c98bb9', roof:'ac', d1:.5, d2:.7 };
    VR.cityDraw.drawBuilding(t1); VR.cityDraw.drawBuilding(t2);
    VR.canvas.ctx.strokeStyle = '#fff'; VR.canvas.ctx.lineWidth = 5;
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(t1.x+66, t1.y+70, 30, 0, 7); VR.canvas.ctx.stroke();
    VR.canvas.ctx.font = '700 34px Fredoka, sans-serif'; VR.canvas.ctx.textAlign='center'; VR.canvas.ctx.textBaseline='middle';
    VR.canvas.ctx.fillStyle = '#fff'; VR.canvas.ctx.fillText('H', t1.x+66, t1.y+72);
    const a = .3 + .5*Math.abs(Math.sin(t*2.6));
    VR.canvas.ctx.fillStyle = `rgba(255,71,87,${a})`;
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(t1.x+t1.w-16, t1.y+t1.h-16, 7, 0, 7); VR.canvas.ctx.fill();
  }
  function drawTarget(t) {
    if (VR.state.gameMode !== 'free' || VR.state.mode !== 'auto' || !VR.state.state.target) return;
    const r = 16 + Math.sin(t*6)*5;
    VR.canvas.ctx.strokeStyle = '#ffce3a'; VR.canvas.ctx.lineWidth = 5;
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(VR.state.state.target.x, VR.state.state.target.y, r, 0, 7); VR.canvas.ctx.stroke();
    VR.canvas.ctx.fillStyle = '#ffce3a';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(VR.state.state.target.x, VR.state.state.target.y, 5, 0, 7); VR.canvas.ctx.fill();
  }
  return { drawTowers, drawTarget };
})();
