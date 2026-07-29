window.VR = window.VR || {};
VR.cityDraw = (function(){
  function drawGround(){
    VR.canvas.ctx.fillStyle = '#b9dba3';
    VR.canvas.ctx.fillRect(-40,-40,VR.config.WORLD.w+80,VR.config.WORLD.h+80);
    VR.canvas.ctx.fillStyle = '#a8cd90';
    for (const s of VR.state.speckles){ VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(s.x,s.y,s.r,0,7); VR.canvas.ctx.fill(); }
  }
  function drawBlocks(){
    for (let j=0;j<4;j++) for (let i=0;i<5;i++){
      const b = VR.config.blockRect(i,j);
      VR.canvas.ctx.fillStyle = '#e3e0d6';
      VR.utils.rr(VR.canvas.ctx, b.x, b.y, b.w, b.h, 10); VR.canvas.ctx.fill();
    }
  }
  function drawRoads(){
    VR.canvas.ctx.fillStyle = '#4d525c';
    for (const x of VR.config.RX) VR.canvas.ctx.fillRect(x-VR.config.HALF, -40, 72, VR.config.WORLD.h+80);
    for (const y of VR.config.RY) VR.canvas.ctx.fillRect(-40, y-VR.config.HALF, VR.config.WORLD.w+80, 72);
    VR.canvas.ctx.fillStyle = 'rgba(0,0,0,.07)';
    for (const p of VR.state.patches) VR.canvas.ctx.fillRect(p.v ? p.y : p.x, p.v ? p.x : p.y, p.w, p.h);
    VR.canvas.ctx.fillStyle = 'rgba(255,255,255,.65)';
    for (const x of VR.config.RX){ VR.canvas.ctx.fillRect(x-VR.config.HALF+3,0,3,VR.config.WORLD.h); VR.canvas.ctx.fillRect(x+VR.config.HALF-6,0,3,VR.config.WORLD.h); }
    for (const y of VR.config.RY){ VR.canvas.ctx.fillRect(0,y-VR.config.HALF+3,VR.config.WORLD.w,3); VR.canvas.ctx.fillRect(0,y+VR.config.HALF-6,VR.config.WORLD.w,3); }
    VR.canvas.ctx.strokeStyle = '#f7d154'; VR.canvas.ctx.lineWidth = 5; VR.canvas.ctx.setLineDash([26,24]);
    VR.canvas.ctx.beginPath();
    for (const x of VR.config.RX){ VR.canvas.ctx.moveTo(x,0); VR.canvas.ctx.lineTo(x,VR.config.WORLD.h); }
    for (const y of VR.config.RY){ VR.canvas.ctx.moveTo(0,y); VR.canvas.ctx.lineTo(VR.config.WORLD.w,y); }
    VR.canvas.ctx.stroke(); VR.canvas.ctx.setLineDash([]);
    VR.canvas.ctx.fillStyle = 'rgba(255,255,255,.85)';
    for (const x of VR.config.RX) for (const y of VR.config.RY){
      for (const s of [-1,1]) for (let k=0;k<5;k++){
        VR.canvas.ctx.fillRect(x-VR.config.HALF+8, y+s*(48+k*12)-3, 56, 7);
        VR.canvas.ctx.fillRect(x+s*(48+k*12)-3, y-VR.config.HALF+8, 7, 56);
      }
    }
    VR.canvas.ctx.fillStyle = '#3d4149';
    for (const m of VR.state.manholes){ VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(m.x,m.y,6,0,7); VR.canvas.ctx.fill(); }
    VR.canvas.ctx.fillStyle = '#4d525c';
    for (const m of VR.state.manholes){ VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(m.x,m.y,3.5,0,7); VR.canvas.ctx.fill(); }
  }
  function drawBuilding(b){
    const off = b.ht*.75;
    VR.canvas.ctx.fillStyle = 'rgba(23,50,94,.16)';
    VR.utils.rr(VR.canvas.ctx, b.x+off+7, b.y+off+9, b.w, b.h, 6); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = VR.utils.shade(b.color,-38);
    VR.utils.rr(VR.canvas.ctx, b.x+off, b.y+off, b.w, b.h, 6); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = b.color;
    VR.utils.rr(VR.canvas.ctx, b.x, b.y, b.w, b.h, 6); VR.canvas.ctx.fill();
    VR.canvas.ctx.strokeStyle = 'rgba(23,50,94,.22)'; VR.canvas.ctx.lineWidth = 3;
    VR.utils.rr(VR.canvas.ctx, b.x+5, b.y+5, b.w-10, b.h-10, 4); VR.canvas.ctx.stroke();
    VR.canvas.ctx.fillStyle = 'rgba(23,50,94,.28)';
    if (b.roof === 'ac'){
      const s = 14+b.d1*8;
      VR.utils.rr(VR.canvas.ctx, b.x+12, b.y+12, s, s, 3); VR.canvas.ctx.fill();
      if (b.d2 > .5) VR.utils.rr(VR.canvas.ctx, b.x+b.w-12-s, b.y+b.h-12-s, s, s, 3); VR.canvas.ctx.fill();
    } else if (b.roof === 'tank'){
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(b.x+b.w/2, b.y+b.h/2, 10+b.d1*6, 0, 7); VR.canvas.ctx.fill();
      VR.canvas.ctx.fillStyle = b.color; VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(b.x+b.w/2, b.y+b.h/2, 5+b.d1*3, 0, 7); VR.canvas.ctx.fill();
    } else if (b.roof === 'vent'){
      for (let k=0;k<3;k++) VR.canvas.ctx.fillRect(b.x+14+k*((b.w-28)/2), b.y+b.h/2-3, 16, 6);
    }
  }
  function drawTree(t){
    VR.canvas.ctx.fillStyle = 'rgba(23,50,94,.18)';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.ellipse(t.x+5, t.y+7, t.r, t.r*.7, 0, 0, 7); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = '#3f8a52';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(t.x-t.r*.35, t.y+t.r*.25, t.r*.8, 0, 7); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = '#5aa469';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(t.x, t.y, t.r, 0, 7); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = '#6fbf7e';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(t.x-t.r*.3, t.y-t.r*.3, t.r*.45, 0, 7); VR.canvas.ctx.fill();
  }
  return { drawGround, drawBlocks, drawRoads, drawBuilding, drawTree };
})();
