window.VR = window.VR || {};
VR.vehiclesDraw = (() => {
function drawPlayer(t, veh, pos, rot, vel){
  const p = pos, h = rot*Math.PI/180;
  VR.canvas.ctx.save(); VR.canvas.ctx.translate(p.x, p.y);
  VR.canvas.ctx.fillStyle = veh === 'heli' ? 'rgba(23,50,94,.18)' : 'rgba(23,50,94,.28)';
  VR.canvas.ctx.beginPath();
  if (veh === 'heli') VR.canvas.ctx.ellipse(16,24,24,32,0,0,7);
  else VR.canvas.ctx.ellipse(4,6,20,28,0,0,7);
  VR.canvas.ctx.fill();
  VR.canvas.ctx.rotate(h);
  const fast = Math.abs(vel) > 40;
  if (veh !== 'heli'){
    VR.canvas.ctx.fillStyle = '#1b2430';
    for (const [wx,wy] of [[-21,-26],[13,-26],[-21,10],[13,10]]){ VR.utils.rr(VR.canvas.ctx,wx,wy,8,16,4); VR.canvas.ctx.fill(); }
  }
  if (veh === 'police'){
    VR.utils.rr(VR.canvas.ctx,-20,-33,40,66,12); VR.canvas.ctx.fillStyle = '#2f7bff'; VR.canvas.ctx.fill();
    VR.canvas.ctx.strokeStyle = '#17325e'; VR.canvas.ctx.lineWidth = 3; VR.canvas.ctx.stroke();
    VR.canvas.ctx.fillStyle = 'rgba(255,255,255,.9)';
    VR.utils.rr(VR.canvas.ctx,-5,-33,10,14,3); VR.canvas.ctx.fill(); VR.utils.rr(VR.canvas.ctx,-5,19,10,14,3); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = '#bfe6ff';
    VR.utils.rr(VR.canvas.ctx,-14,-16,28,12,5); VR.canvas.ctx.fill(); VR.canvas.ctx.strokeStyle='#17325e'; VR.canvas.ctx.lineWidth=2; VR.canvas.ctx.stroke();
    VR.utils.rr(VR.canvas.ctx,-14,10,28,9,4); VR.canvas.ctx.fill(); VR.canvas.ctx.stroke();
    const ph = Math.floor(t*4)%2;
    if (fast){ VR.canvas.ctx.save(); VR.canvas.ctx.shadowBlur = 14; }
    VR.canvas.ctx.shadowColor = '#ff4757'; VR.canvas.ctx.fillStyle = ph ? '#ff4757' : '#274bdb'; VR.utils.rr(VR.canvas.ctx,-14,-2,13,8,3); VR.canvas.ctx.fill();
    VR.canvas.ctx.shadowColor = '#409cff'; VR.canvas.ctx.fillStyle = ph ? '#274bdb' : '#ff4757'; VR.utils.rr(VR.canvas.ctx,1,-2,13,8,3); VR.canvas.ctx.fill();
    if (fast) VR.canvas.ctx.restore();
    VR.canvas.ctx.fillStyle = '#ffe27a';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(-12,-29,3,0,7); VR.canvas.ctx.arc(12,-29,3,0,7); VR.canvas.ctx.fill();
  } else if (veh === 'fire'){
    VR.utils.rr(VR.canvas.ctx,-20,-40,40,80,9); VR.canvas.ctx.fillStyle = '#ff5a5f'; VR.canvas.ctx.fill();
    VR.canvas.ctx.strokeStyle = '#7f1d1d'; VR.canvas.ctx.lineWidth = 3; VR.canvas.ctx.stroke();
    VR.canvas.ctx.fillStyle = '#f8fafc'; VR.utils.rr(VR.canvas.ctx,-17,-40,34,6,3); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = '#bfe6ff'; VR.utils.rr(VR.canvas.ctx,-14,-30,28,11,4); VR.canvas.ctx.fill();
    VR.canvas.ctx.strokeStyle = '#7f1d1d'; VR.canvas.ctx.lineWidth = 2; VR.canvas.ctx.stroke();
    VR.canvas.ctx.fillStyle = '#e8eef7'; VR.utils.rr(VR.canvas.ctx,-6,-14,12,50,4); VR.canvas.ctx.fill(); VR.canvas.ctx.stroke();
    VR.canvas.ctx.beginPath();
    for (let k=0;k<5;k++){ VR.canvas.ctx.moveTo(-6,-6+k*10); VR.canvas.ctx.lineTo(6,-6+k*10); }
    VR.canvas.ctx.stroke();
    VR.canvas.ctx.fillStyle = '#ffd166';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(-12,-36,3,0,7); VR.canvas.ctx.arc(12,-36,3,0,7); VR.canvas.ctx.fill();
  } else if (veh === 'heli'){
    VR.canvas.ctx.translate(0, Math.sin(t*3.2)*3);
    VR.canvas.ctx.fillStyle = '#5c6670';
    VR.utils.rr(VR.canvas.ctx,-17,-22,5,44,2.5); VR.canvas.ctx.fill(); VR.utils.rr(VR.canvas.ctx,12,-22,5,44,2.5); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = '#cfd6e0'; VR.utils.rr(VR.canvas.ctx,-4,16,8,28,4); VR.canvas.ctx.fill();
    VR.canvas.ctx.strokeStyle = '#17325e'; VR.canvas.ctx.lineWidth = 2.5; VR.canvas.ctx.stroke();
    VR.canvas.ctx.save(); VR.canvas.ctx.translate(0,44); VR.canvas.ctx.rotate(t*30);
    VR.canvas.ctx.fillStyle = 'rgba(27,36,48,.8)'; VR.utils.rr(VR.canvas.ctx,-9,-2,18,4,2); VR.canvas.ctx.fill();
    VR.canvas.ctx.restore();
    VR.canvas.ctx.fillStyle = '#f6f8fb';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.ellipse(0,-4,15,22,0,0,7); VR.canvas.ctx.fill();
    VR.canvas.ctx.strokeStyle = '#17325e'; VR.canvas.ctx.lineWidth = 3; VR.canvas.ctx.stroke();
    VR.canvas.ctx.fillStyle = '#e63946'; VR.utils.rr(VR.canvas.ctx,-14,0,28,9,4.5); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = '#a8c6d8';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.ellipse(0,-14,9,8,0,0,7); VR.canvas.ctx.fill();
    VR.canvas.ctx.strokeStyle = '#17325e'; VR.canvas.ctx.lineWidth = 2; VR.canvas.ctx.stroke();
    VR.canvas.ctx.fillStyle = 'rgba(150,170,190,.18)';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(0,-2,30,0,7); VR.canvas.ctx.fill();
    VR.canvas.ctx.save(); VR.canvas.ctx.translate(0,-2); VR.canvas.ctx.rotate(t*24);
    VR.canvas.ctx.fillStyle = 'rgba(27,36,48,.85)';
    VR.utils.rr(VR.canvas.ctx,-32,-2.5,64,5,2.5); VR.canvas.ctx.fill(); VR.utils.rr(VR.canvas.ctx,-2.5,-32,5,64,2.5); VR.canvas.ctx.fill();
    VR.canvas.ctx.restore();
    VR.canvas.ctx.fillStyle = '#17325e';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(0,-2,4,0,7); VR.canvas.ctx.fill();
  } else if (veh === 'trash'){
    VR.utils.rr(VR.canvas.ctx,-20,-40,40,28,9); VR.canvas.ctx.fillStyle = '#3ecf6e'; VR.canvas.ctx.fill();
    VR.canvas.ctx.strokeStyle = '#1d7a41'; VR.canvas.ctx.lineWidth = 3; VR.canvas.ctx.stroke();
    VR.utils.rr(VR.canvas.ctx,-14,-34,28,10,4); VR.canvas.ctx.fillStyle = '#bfe6ff'; VR.canvas.ctx.fill();
    VR.canvas.ctx.lineWidth = 2; VR.canvas.ctx.stroke();
    VR.utils.rr(VR.canvas.ctx,-20,-8,40,48,7); VR.canvas.ctx.fillStyle = '#9aa3ad'; VR.canvas.ctx.fill();
    VR.canvas.ctx.strokeStyle = '#5c6670'; VR.canvas.ctx.lineWidth = 3; VR.canvas.ctx.stroke();
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.moveTo(-20,6); VR.canvas.ctx.lineTo(20,6);
    VR.canvas.ctx.strokeStyle = '#5c6670'; VR.canvas.ctx.lineWidth = 2.5; VR.canvas.ctx.stroke();
    VR.canvas.ctx.strokeStyle = '#2fb45c'; VR.canvas.ctx.lineWidth = 4; VR.canvas.ctx.lineJoin = 'round';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.moveTo(0,12); VR.canvas.ctx.lineTo(10,29); VR.canvas.ctx.lineTo(-10,29); VR.canvas.ctx.closePath(); VR.canvas.ctx.stroke();
    if (VR.state.cargo > 0){
      const spots = [[-10,0],[6,2],[-2,12],[10,14],[-12,16],[0,24],[12,26],[-8,32]];
      const bagCols = ['#3f6b35','#c99a5b','#5c6670','#3f6b35'];
      for (let k=0; k<VR.state.cargo && k<8; k++){
        VR.canvas.ctx.fillStyle = bagCols[k%4];
        VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(spots[k][0], spots[k][1], 5.5, 0, 7); VR.canvas.ctx.fill();
        VR.canvas.ctx.strokeStyle = 'rgba(23,50,94,.5)'; VR.canvas.ctx.lineWidth = 1.5; VR.canvas.ctx.stroke();
      }
    }
    VR.canvas.ctx.fillStyle = '#ffe27a';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(-12,-37,3,0,7); VR.canvas.ctx.arc(12,-37,3,0,7); VR.canvas.ctx.fill();
  } else {
    const sp2 = veh === 'sport2';
    const CB = sp2 ? '#3457d5' : '#e63946', CS = sp2 ? '#17325e' : '#7f1d22';
    VR.canvas.ctx.beginPath();
    VR.canvas.ctx.moveTo(0,-33);
    VR.canvas.ctx.bezierCurveTo(16,-29, 20,-18, 20,-6);
    VR.canvas.ctx.lineTo(20,18);
    VR.canvas.ctx.bezierCurveTo(20,30, 12,33, 0,33);
    VR.canvas.ctx.bezierCurveTo(-12,33, -20,30, -20,18);
    VR.canvas.ctx.lineTo(-20,-6);
    VR.canvas.ctx.bezierCurveTo(-20,-18, -16,-29, 0,-33);
    VR.canvas.ctx.closePath();
    VR.canvas.ctx.fillStyle = CB; VR.canvas.ctx.fill();
    VR.canvas.ctx.strokeStyle = CS; VR.canvas.ctx.lineWidth = 3; VR.canvas.ctx.stroke();
    VR.canvas.ctx.fillStyle = sp2 ? 'rgba(255,255,255,.9)' : 'rgba(27,36,48,.9)';
    VR.utils.rr(VR.canvas.ctx,-8,-30,4,58,2); VR.canvas.ctx.fill(); VR.utils.rr(VR.canvas.ctx,4,-30,4,58,2); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = CS;
    VR.utils.rr(VR.canvas.ctx,-23,-6,5,24,2); VR.canvas.ctx.fill(); VR.utils.rr(VR.canvas.ctx,18,-6,5,24,2); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = '#a8c6d8'; VR.utils.rr(VR.canvas.ctx,-14,-14,28,12,6); VR.canvas.ctx.fill();
    VR.canvas.ctx.strokeStyle = CS; VR.canvas.ctx.lineWidth = 2; VR.canvas.ctx.stroke();
    VR.canvas.ctx.fillStyle = '#1b2430'; VR.utils.rr(VR.canvas.ctx,-19,26,38,7,3); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = '#ff2d2d';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(-12,22,2.6,0,7); VR.canvas.ctx.arc(12,22,2.6,0,7); VR.canvas.ctx.fill();
    VR.canvas.ctx.fillStyle = '#ffe27a';
    VR.canvas.ctx.beginPath(); VR.canvas.ctx.arc(-12,-28,3,0,7); VR.canvas.ctx.arc(12,-28,3,0,7); VR.canvas.ctx.fill();
  }
  VR.canvas.ctx.restore();
}
  return { drawPlayer };
})();
