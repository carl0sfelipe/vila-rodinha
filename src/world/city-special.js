window.VR = window.VR || {};
VR.citySpecial = (function(){
  function drawPlaza(t){
    const b = VR.config.blockRect(0,0), cx = b.x+164, cy = b.y+164;
    VR.canvas.ctx.fillStyle = '#e8dfc9'; VR.utils.rr(VR.canvas.ctx, b.x+14, b.y+14, 300, 300, 12); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = '#8a6d42';
    for (const [bx,by] of [[cx-80,cy-100],[cx+54,cy-100],[cx-80,cy+92],[cx+54,cy+92]]){ VR.utils.rr(VR.canvas.ctx,bx,by,26,8,3); VR.canvas.ctx.fill(); }
    VR.canvas.ctx.fillStyle = '#cfc7b4'; VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(cx,cy,46,0,7); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = '#69b7e8'; VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(cx,cy,36,0,7); VR.canvas.ctx.fill();
    VR.canvas.ctx.strokeStyle = 'rgba(255,255,255,.6)'; VR.canvas.ctx.lineWidth = 3;
    for (const o of [0,12]){
      const r = 8 + ((t*22 + o) % 26);
      VR.canvas.ctx.globalAlpha = 1 - r/34;
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(cx,cy,r,0,7); VR.canvas.ctx.stroke();
    }
    VR.canvas.ctx.globalAlpha = 1;
    VR.canvas.ctx.fillStyle = '#bfe6ff'; VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(cx,cy,5,0,7); VR.canvas.ctx.fill();
  }
  function drawPark(t){
    const b = VR.config.blockRect(2,2);
    VR.canvas.ctx.fillStyle = '#8ecf7a'; VR.utils.rr(VR.canvas.ctx, b.x+8, b.y+8, 312, 312, 14); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = '#efe6d4';
    VR.canvas.ctx.fillRect(b.x+8, b.y+150, 312, 24);
    VR.canvas.ctx.fillRect(b.x+150, b.y+8, 24, 312);
    VR.canvas.ctx.fillStyle = '#69b7e8';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.ellipse(b.x+222, b.y+96, 62, 44, 0, 0, 7); VR.canvas.ctx.fill();
    VR.canvas.ctx.strokeStyle = 'rgba(255,255,255,.55)'; VR.canvas.ctx.lineWidth = 3;
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(b.x+210, b.y+88, 18, .4, 2.4); VR.canvas.ctx.stroke();
    VR.canvas.ctx.fillStyle = '#f2d9a6';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(b.x+92, b.y+232, 42, 0, 7); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = '#ff5a5f'; VR.canvas.ctx.fillRect(b.x+72, b.y+214, 8, 8);
    VR.canvas.ctx.fillStyle = '#2f7bff'; VR.canvas.ctx.fillRect(b.x+104, b.y+244, 8, 8);
    VR.canvas.ctx.fillStyle = '#ffce3a';
    for (let k=0;k<10;k++){
      const fx = b.x+30+((k*97)%270), fy = b.y+30+((k*151)%270);
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(fx,fy,4,0,7); VR.canvas.ctx.fill();
    }
  }
  function drawParking(){
    const b = VR.config.blockRect(3,2);
    VR.canvas.ctx.fillStyle = '#575c66'; VR.utils.rr(VR.canvas.ctx, b.x+14, b.y+14, 300, 300, 10); VR.canvas.ctx.fill();
    VR.canvas.ctx.strokeStyle = 'rgba(255,255,255,.7)'; VR.canvas.ctx.lineWidth = 4;
    for (let k=0;k<5;k++){
      VR.canvas.ctx.strokeRect(b.x+30+k*60, b.y+40, 52, 92);
      VR.canvas.ctx.strokeRect(b.x+30+k*60, b.y+196, 52, 92);
    }
  }
  function drawParkedCar(p){
    VR.canvas.ctx.save(); VR.canvas.ctx.translate(p.x,p.y);
    VR.canvas.ctx.fillStyle = 'rgba(23,50,94,.2)';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.ellipse(3,4,14,20,0,0,7); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = p.color; VR.utils.rr(VR.canvas.ctx,-11,-18,22,36,7); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = 'rgba(23,50,94,.55)'; VR.utils.rr(VR.canvas.ctx,-8,-11,16,8,3); VR.canvas.ctx.fill();
    VR.canvas.ctx.restore();
  }
  return { drawPlaza, drawPark, drawParking, drawParkedCar };
})();
