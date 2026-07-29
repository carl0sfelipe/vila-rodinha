window.VR = window.VR || {};
VR.npcs = (function(){
  var cols = ['#ff5a5f','#2f7bff','#ffce3a','#3ecf6e','#ff9838','#b5838d','#8ab6d6','#f78fb3'];
  var rings = [[1,0],[2,1],[0,2],[3,1],[1,3],[4,2],[2,0],[1,1]];
  rings.forEach(function(pair, k){
    var i = pair[0], j = pair[1];
    var L = 17, xs = VR.config.RX[i]+L, xe = VR.config.RX[i+1]-L, ys = VR.config.RY[j]+L, ye = VR.config.RY[j+1]-L;
    VR.state.npcs.push({
      pts: [[xs,ys],[xe,ys],[xe,ye],[xs,ye]],
      per: 2*(xe-xs)+2*(ye-ys),
      d: VR.utils.rnd()*1000,
      speed: 55+VR.utils.rnd()*60,
      color: cols[k%cols.length],
      rot: 90,
      hp: 100
    });
  });
  function npcPoint(n, d){
    const segs = [];
    for (let k=0;k<4;k++){
      const [x1,y1] = n.pts[k], [x2,y2] = n.pts[(k+1)%4];
      segs.push({ x1,y1,x2,y2, len: Math.hypot(x2-x1,y2-y1) });
    }
    let rem = ((d % n.per) + n.per) % n.per;
    for (const s of segs){
      if (rem <= s.len){
        const f = rem/s.len;
        return { x: s.x1+(s.x2-s.x1)*f, y: s.y1+(s.y2-s.y1)*f, ang: Math.atan2(s.x2-s.x1, -(s.y2-s.y1))*180/Math.PI };
      }
      rem -= s.len;
    }
    return { x: segs[0].x1, y: segs[0].y1, ang: 90 };
  }
  return { npcPoint };
})();
