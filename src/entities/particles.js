window.VR = window.VR || {};
window.VR.particles = (() => {
  function burstFx(x, y, color, n, spd){
    for (let k=0;k<n;k++){
      const a = Math.random()*Math.PI*2, s = spd*(.4+Math.random()*.8);
      VR.state.sparks.push({ x, y, vx: Math.cos(a)*s, vy: Math.sin(a)*s, life: 1, color, r: 2+Math.random()*2.5 });
    }
  }
  function floatTxt(x, y, txt, color){ VR.state.floats.push({ x, y, txt, color, life: 1 }); }
  function decayFx(dt){
    for (let i=VR.state.smoke.length-1;i>=0;i--){
      const s = VR.state.smoke[i]; s.x += s.vx*dt; s.y += s.vy*dt; s.r += 11*dt; s.life -= dt*.55;
      if (s.life <= 0) VR.state.smoke.splice(i,1);
    }
    for (let i=VR.state.scorches.length-1;i>=0;i--){
      VR.state.scorches[i].life -= dt*.045;
      if (VR.state.scorches[i].life <= 0) VR.state.scorches.splice(i,1);
    }
    for (let i=VR.state.bigFlash.length-1;i>=0;i--){
      VR.state.bigFlash[i].life -= dt*4;
      if (VR.state.bigFlash[i].life <= 0) VR.state.bigFlash.splice(i,1);
    }
    for (let i=VR.state.floats.length-1;i>=0;i--){
      const f = VR.state.floats[i]; f.y -= 34*dt; f.life -= dt*.9;
      if (f.life <= 0) VR.state.floats.splice(i,1);
    }
    for (let i=VR.state.skidMarks.length-1;i>=0;i--){
      VR.state.skidMarks[i].life -= dt*.22;
      if (VR.state.skidMarks[i].life <= 0) VR.state.skidMarks.splice(i,1);
    }
  }
  return { burstFx, floatTxt, decayFx };
})();
