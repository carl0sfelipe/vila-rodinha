window.VR = window.VR || {};
window.VR.utils = (() => {
  const $ = id => document.getElementById(id);
  const clamp = (v,a,b) => Math.max(a, Math.min(b, v));
  const lerpAngle = (a,b,t) => a + (((b - a + 540) % 360) - 180) * t;
  let _seed = 20260728;
  function rnd(){ _seed |= 0; _seed = _seed + 0x6D2B79F5 | 0;
    let t = Math.imul(_seed ^ _seed >>> 15, 1 | _seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  function shade(hex, p){
    const n = parseInt(hex.slice(1),16);
    const r = clamp((n>>16)+p,0,255), g = clamp((n>>8&255)+p,0,255), b = clamp((n&255)+p,0,255);
    return `rgb(${r},${g},${b})`;
  }
  function rr(c,x,y,w,h,r){
    r = Math.min(r, w/2, h/2);
    c.beginPath();
    c.moveTo(x+r,y); c.arcTo(x+w,y,x+w,y+h,r); c.arcTo(x+w,y+h,x,y+h,r);
    c.arcTo(x,y+h,x,y,r); c.arcTo(x,y,x+w,y,r); c.closePath();
  }
  function starPath(c,x,y,R,r){
    c.beginPath();
    for(let i=0;i<10;i++){
      const rad = i%2 ? r : R, a = -Math.PI/2 + i*Math.PI/5;
      const px = x+Math.cos(a)*rad, py = y+Math.sin(a)*rad;
      i ? c.lineTo(px,py) : c.moveTo(px,py);
    }
    c.closePath();
  }
  return { $, clamp, lerpAngle, rnd, shade, rr, starPath };
})();
