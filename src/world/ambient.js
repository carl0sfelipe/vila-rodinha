window.VR = window.VR || {};
VR.ambient = (function(){
  var birds = [0,1,2].map(function(){
    return { x: VR.utils.rnd()*VR.config.WORLD.w, y: 100+VR.utils.rnd()*500, vx: 34+VR.utils.rnd()*26, ph: VR.utils.rnd()*6 };
  });
  var clouds = [0,1,2,3].map(function(){
    return { x: VR.utils.rnd()*VR.config.WORLD.w, y: VR.utils.rnd()*VR.config.WORLD.h, r: 220+VR.utils.rnd()*140, vx: 7+VR.utils.rnd()*10 };
  });
  function drawAmbient(t, dt){
    for (var ci = 0; ci < clouds.length; ci++){
      var c = clouds[ci];
      c.x += c.vx*dt;
      if (c.x - c.r > VR.config.WORLD.w) c.x = -c.r;
      var g = VR.canvas.ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.r);
      g.addColorStop(0,'rgba(255,255,255,.16)');
      g.addColorStop(1,'rgba(255,255,255,0)');
      VR.canvas.ctx.fillStyle = g;
      VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(c.x, c.y, c.r, 0, 7); VR.canvas.ctx.fill();
    }
    VR.canvas.ctx.strokeStyle = 'rgba(23,50,94,.5)'; VR.canvas.ctx.lineWidth = 2.5; VR.canvas.ctx.lineCap = 'round';
    for (var bi = 0; bi < birds.length; bi++){
      var b = birds[bi];
      b.x += b.vx*dt; b.y += Math.sin(t+b.ph)*8*dt;
      if (b.x > VR.config.WORLD.w+30) { b.x = -30; b.y = 100+VR.utils.rnd()*600; }
      var f = Math.sin(t*8 + b.ph)*4;
      VR.canvas.ctx.beginPath();
      VR.canvas.ctx.moveTo(b.x-8, b.y);
      VR.canvas.ctx.quadraticCurveTo(b.x-4, b.y-5-f, b.x, b.y);
      VR.canvas.ctx.quadraticCurveTo(b.x+4, b.y-5-f, b.x+8, b.y);
      VR.canvas.ctx.stroke();
    }
  }
  return {
    drawAmbient: drawAmbient,
    get birds(){return birds;},
    get clouds(){return clouds;}
  };
})();
