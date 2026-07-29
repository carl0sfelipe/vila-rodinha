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
  return {};
})();
