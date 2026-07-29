window.VR = window.VR || {};
VR.zones = (() => {
function drawAterro(t){
  const b = VR.config.blockRect(0,3);
  VR.canvas.ctx.fillStyle = '#a98d68'; VR.utils.rr(VR.canvas.ctx, b.x+8, b.y+8, 312, 312, 12); VR.canvas.ctx.fill();
  VR.canvas.ctx.fillStyle = 'rgba(143,117,84,.55)';
  VR.canvas.ctx.beginPath(); VR.canvas.ctx.ellipse(b.x+90, b.y+238, 60, 32, 0, 0, 7); VR.canvas.ctx.fill();
  VR.canvas.ctx.beginPath(); VR.canvas.ctx.ellipse(b.x+244, b.y+150, 46, 26, 0, 0, 7); VR.canvas.ctx.fill();
  const grow = 1 + Math.min(.6, VR.state.totalDumped*.015);
  const mounds = [[b.x+70, b.y+96, 46], [b.x+206, b.y+74, 56], [b.x+256, b.y+216, 42]];
  for (const [mx,my,mr] of mounds){
    const r = mr*grow;
    VR.canvas.ctx.fillStyle = '#6b7d4a';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(mx, my, r, Math.PI, 0); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = '#57693c';
    VR.canvas.ctx.fillRect(mx-r, my-3, r*2, 6);
    const bagCols = ['#3f6b35','#c99a5b','#9aa3ad','#3f6b35'];
    for (let k=0;k<4;k++){
      VR.canvas.ctx.fillStyle = bagCols[k];
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(mx-r*.5+k*r*.34, my-r*.35-(k%2)*r*.18, 5, 0, 7); VR.canvas.ctx.fill();
    }
  }
  VR.canvas.ctx.setLineDash([14,12]);
  VR.canvas.ctx.strokeStyle = 'rgba(255,255,255,.65)'; VR.canvas.ctx.lineWidth = 4;
  VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(VR.config.ATERRO.x, VR.config.ATERRO.y, 100, 0, 7); VR.canvas.ctx.stroke();
  VR.canvas.ctx.setLineDash([]);
}
function drawOficina(t){
  const b = VR.config.blockRect(2,1);
  VR.canvas.ctx.fillStyle = '#c9ced6'; VR.utils.rr(VR.canvas.ctx, b.x+8, b.y+8, 312, 312, 12); VR.canvas.ctx.fill();
  VR.canvas.ctx.fillStyle = 'rgba(40,44,52,.22)';
  VR.canvas.ctx.beginPath(); VR.canvas.ctx.ellipse(b.x+110, b.y+150, 26, 15, 0, 0, 7); VR.canvas.ctx.fill();
  VR.canvas.ctx.beginPath(); VR.canvas.ctx.ellipse(b.x+212, b.y+126, 18, 11, 0, 0, 7); VR.canvas.ctx.fill();
  const bx = b.x+34, by = b.y+176, bw = 260, bh = 118, off = 14;
  VR.canvas.ctx.fillStyle = 'rgba(23,50,94,.16)'; VR.utils.rr(VR.canvas.ctx, bx+off+6, by+off+8, bw, bh, 8); VR.canvas.ctx.fill();
  VR.canvas.ctx.fillStyle = '#5c6b7f'; VR.utils.rr(VR.canvas.ctx, bx+off, by+off, bw, bh, 8); VR.canvas.ctx.fill();
  VR.canvas.ctx.fillStyle = '#8d99ae'; VR.utils.rr(VR.canvas.ctx, bx, by, bw, bh, 8); VR.canvas.ctx.fill();
  VR.canvas.ctx.strokeStyle = '#17325e'; VR.canvas.ctx.lineWidth = 3; VR.utils.rr(VR.canvas.ctx, bx, by, bw, bh, 8); VR.canvas.ctx.stroke();
  VR.canvas.ctx.fillStyle = '#ffce3a'; VR.utils.rr(VR.canvas.ctx, bx+bw/2-70, by+10, 140, 26, 8); VR.canvas.ctx.fill();
  VR.canvas.ctx.strokeStyle = '#c8930a'; VR.canvas.ctx.lineWidth = 2.5; VR.canvas.ctx.stroke();
  VR.canvas.ctx.fillStyle = '#17325e';
  VR.canvas.ctx.font = '700 17px Fredoka, sans-serif'; VR.canvas.ctx.textAlign = 'center'; VR.canvas.ctx.textBaseline = 'middle';
  VR.canvas.ctx.fillText('VR.config.OFICINA', bx+bw/2, by+24);
  for (const dx of [bx+38, bx+bw-98]){
    VR.canvas.ctx.fillStyle = '#3a3f4a'; VR.utils.rr(VR.canvas.ctx, dx, by+46, 60, 66, 5); VR.canvas.ctx.fill();
    VR.canvas.ctx.save();
    VR.utils.rr(VR.canvas.ctx, dx, by+46, 60, 66, 5); VR.canvas.ctx.clip();
    VR.canvas.ctx.strokeStyle = '#ffce3a'; VR.canvas.ctx.lineWidth = 8;
    for (let k=-2;k<6;k++){
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.moveTo(dx-20+k*20, by+120); VR.canvas.ctx.lineTo(dx+20+k*20, by+40); VR.canvas.ctx.stroke();
    }
    VR.canvas.ctx.restore();
    VR.canvas.ctx.strokeStyle = '#17325e'; VR.canvas.ctx.lineWidth = 2.5; VR.utils.rr(VR.canvas.ctx, dx, by+46, 60, 66, 5); VR.canvas.ctx.stroke();
  }
  for (const [tx,ty] of [[bx+bw/2-14, by+bh+16],[bx+bw/2+12, by+bh+20]]){
    VR.canvas.ctx.fillStyle = '#1b2430'; VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(tx,ty,9,0,7); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = '#4d525c'; VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(tx,ty,4,0,7); VR.canvas.ctx.fill();
  }
  const z = VR.config.OFICINA.zone;
  VR.canvas.ctx.save();
  VR.canvas.ctx.strokeStyle = 'rgba(62,207,110,.75)'; VR.canvas.ctx.lineWidth = 4;
  VR.canvas.ctx.setLineDash([14,12]); VR.canvas.ctx.lineDashOffset = -t*60;
  VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(z.x, z.y, 66, 0, 7); VR.canvas.ctx.stroke();
  VR.canvas.ctx.setLineDash([]);
  VR.canvas.ctx.translate(z.x, z.y); VR.canvas.ctx.rotate(Math.sin(t*2)*.5);
  VR.canvas.ctx.strokeStyle = '#3ecf6e'; VR.canvas.ctx.lineWidth = 7; VR.canvas.ctx.lineCap = 'round';
  VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(0,-14,10,.7,5.6); VR.canvas.ctx.stroke();
  VR.canvas.ctx.beginPath(); VR.canvas.ctx.moveTo(4,-6); VR.canvas.ctx.lineTo(16,12); VR.canvas.ctx.stroke();
  VR.canvas.ctx.restore();
}
function drawTrash(t){
  for (const tr of VR.state.trashItems){
    VR.canvas.ctx.save(); VR.canvas.ctx.translate(tr.x, tr.y);
    VR.canvas.ctx.fillStyle = 'rgba(23,50,94,.2)';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.ellipse(2,3,9,6,0,0,7); VR.canvas.ctx.fill();
    if (tr.kind === 'bag'){
      VR.canvas.ctx.fillStyle = '#3f6b35';
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(0,0,8,0,7); VR.canvas.ctx.fill();
      VR.canvas.ctx.strokeStyle = '#27471f'; VR.canvas.ctx.lineWidth = 2; VR.canvas.ctx.stroke();
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.moveTo(-3,-7); VR.canvas.ctx.lineTo(0,-12); VR.canvas.ctx.lineTo(3,-7); VR.canvas.ctx.closePath(); VR.canvas.ctx.fill();
      VR.canvas.ctx.fillStyle = 'rgba(255,255,255,.25)';
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(-3,-3,2.5,0,7); VR.canvas.ctx.fill();
    } else if (tr.kind === 'box'){
      VR.canvas.ctx.fillStyle = '#c99a5b'; VR.utils.rr(VR.canvas.ctx,-7,-6,14,12,2); VR.canvas.ctx.fill();
      VR.canvas.ctx.strokeStyle = '#8a6d42'; VR.canvas.ctx.lineWidth = 2; VR.canvas.ctx.stroke();
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.moveTo(0,-6); VR.canvas.ctx.lineTo(0,6); VR.canvas.ctx.stroke();
    } else if (tr.kind === 'can'){
      VR.canvas.ctx.fillStyle = '#9aa3ad'; VR.utils.rr(VR.canvas.ctx,-5,-7,10,14,4); VR.canvas.ctx.fill();
      VR.canvas.ctx.strokeStyle = '#5c6670'; VR.canvas.ctx.lineWidth = 2; VR.canvas.ctx.stroke();
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.moveTo(-5,-2); VR.canvas.ctx.lineTo(5,-2); VR.canvas.ctx.stroke();
    } else if (tr.kind === 'tire'){
      VR.canvas.ctx.fillStyle = '#1b2430';
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(0,0,8,0,7); VR.canvas.ctx.fill();
      VR.canvas.ctx.fillStyle = '#4d525c';
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(0,0,3.5,0,7); VR.canvas.ctx.fill();
      VR.canvas.ctx.strokeStyle = 'rgba(255,255,255,.35)'; VR.canvas.ctx.lineWidth = 2;
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(0,0,6,-2.4,-1.1); VR.canvas.ctx.stroke();
    } else if (tr.kind === 'scrap'){
      VR.canvas.ctx.fillStyle = '#9aa3ad';
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.moveTo(-7,2); VR.canvas.ctx.lineTo(-3,-6); VR.canvas.ctx.lineTo(4,-4); VR.canvas.ctx.lineTo(7,3); VR.canvas.ctx.lineTo(1,7); VR.canvas.ctx.closePath(); VR.canvas.ctx.fill();
      VR.canvas.ctx.strokeStyle = '#5c6670'; VR.canvas.ctx.lineWidth = 2; VR.canvas.ctx.stroke();
    } else {
      VR.canvas.ctx.save();
      VR.canvas.ctx.shadowBlur = 10; VR.canvas.ctx.shadowColor = '#ffce3a';
      VR.canvas.ctx.fillStyle = '#ffce3a';
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(0,0,8,0,7); VR.canvas.ctx.fill();
      VR.canvas.ctx.strokeStyle = '#c8930a'; VR.canvas.ctx.lineWidth = 2; VR.canvas.ctx.stroke();
      VR.canvas.ctx.shadowBlur = 0;
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.moveTo(-3,-7); VR.canvas.ctx.lineTo(0,-12); VR.canvas.ctx.lineTo(3,-7); VR.canvas.ctx.closePath(); VR.canvas.ctx.fill();
      VR.canvas.ctx.rotate(t*2.5);
      VR.canvas.ctx.fillStyle = 'rgba(255,255,255,.9)';
      VR.canvas.ctx.fillRect(-1.5,-6,3,12); VR.canvas.ctx.fillRect(-6,-1.5,12,3);
      VR.canvas.ctx.restore();
    }
    VR.canvas.ctx.restore();
  }
}

/* ================= DASH DO ESPORTIVO + TEXTOS FLUTUANTES ================= */
  return { drawAterro, drawOficina, drawTrash };
})();
