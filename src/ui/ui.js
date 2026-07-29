window.VR = window.VR || {};
VR.ui = (() => {
const mm = VR.utils.$('minimap');
const mctx = VR.ui.mm.getContext('2d');
const MS = 168 / VR.config.WORLD.w;
VR.ui.mm.width = 168*VR.canvas.dpr; VR.ui.mm.height = 139*VR.canvas.dpr;
VR.ui.mm.style.width = '168px'; VR.ui.mm.style.height = '139px';
function drawMinimap(){
  VR.ui.mctx.setTransform(VR.canvas.dpr,0,0,VR.canvas.dpr,0,0);
  VR.ui.mctx.fillStyle = '#b9dba3'; VR.ui.mctx.fillRect(0,0,168,139);
  VR.ui.mctx.fillStyle = '#d9d4c6';
  for (let j=0;j<4;j++) for (let i=0;i<5;i++){
    const b = VR.config.blockRect(i,j);
    VR.ui.mctx.fillRect(b.x*VR.ui.MS, b.y*VR.ui.MS, b.w*VR.ui.MS, b.h*VR.ui.MS);
  }
  const pk = VR.config.blockRect(2,2);
  VR.ui.mctx.fillStyle = '#8ecf7a'; VR.ui.mctx.fillRect(pk.x*VR.ui.MS, pk.y*VR.ui.MS, pk.w*VR.ui.MS, pk.h*VR.ui.MS);
  const at = VR.config.blockRect(0,3);
  VR.ui.mctx.fillStyle = '#a98d68'; VR.ui.mctx.fillRect(at.x*VR.ui.MS, at.y*VR.ui.MS, at.w*VR.ui.MS, at.h*VR.ui.MS);
  const of = VR.config.blockRect(2,1);
  VR.ui.mctx.fillStyle = '#c9ced6'; VR.ui.mctx.fillRect(of.x*VR.ui.MS, of.y*VR.ui.MS, of.w*VR.ui.MS, of.h*VR.ui.MS);
  VR.ui.mctx.fillStyle = '#4d525c';
  for (const x of VR.config.RX) VR.ui.mctx.fillRect((x-VR.config.HALF)*VR.ui.MS, 0, 72*VR.ui.MS, 139);
  for (const y of VR.config.RY) VR.ui.mctx.fillRect(0, (y-VR.config.HALF)*VR.ui.MS, 168, 72*VR.ui.MS);
  for (const k of Object.keys(VR.missions.POIS)){
    const p = VR.missions.POIS[k];
    VR.ui.mctx.fillStyle = p.color;
    VR.ui.mctx.beginPath(); VR.ui.mctx.arc(p.x*VR.ui.MS, p.y*VR.ui.MS, 4.5, 0, 7); VR.ui.mctx.fill();
    VR.ui.mctx.strokeStyle = '#fff'; VR.ui.mctx.lineWidth = 1.5; VR.ui.mctx.stroke();
  }
  VR.ui.mctx.fillStyle = '#8f7554';
  VR.ui.mctx.beginPath(); VR.ui.mctx.arc(VR.config.ATERRO.x*VR.ui.MS, VR.config.ATERRO.y*VR.ui.MS, 4.5, 0, 7); VR.ui.mctx.fill();
  VR.ui.mctx.strokeStyle = '#fff'; VR.ui.mctx.lineWidth = 1.5; VR.ui.mctx.stroke();
  VR.ui.mctx.fillStyle = '#e8681a';
  VR.ui.mctx.beginPath(); VR.ui.mctx.arc(VR.config.OFICINA.x*VR.ui.MS, VR.config.OFICINA.y*VR.ui.MS, 4.5, 0, 7); VR.ui.mctx.fill();
  VR.ui.mctx.stroke();
  if (VR.state.gameMode === 'race'){
    VR.ui.mctx.fillStyle = 'rgba(255,206,58,.9)';
    for (const cp of VR.config.CPS){ VR.ui.mctx.beginPath(); VR.ui.mctx.arc(cp.x*VR.ui.MS, cp.y*VR.ui.MS, 2, 0, 7); VR.ui.mctx.fill(); }
    VR.ui.mctx.fillStyle = '#e63946';
    VR.ui.mctx.beginPath(); VR.ui.mctx.arc(VR.state.state.pos.x*VR.ui.MS, VR.state.state.pos.y*VR.ui.MS, 4, 0, 7); VR.ui.mctx.fill();
    VR.ui.mctx.strokeStyle = '#fff'; VR.ui.mctx.lineWidth = 1.5; VR.ui.mctx.stroke();
    VR.ui.mctx.fillStyle = '#3457d5';
    VR.ui.mctx.beginPath(); VR.ui.mctx.arc(VR.state.p2.pos.x*VR.ui.MS, VR.state.p2.pos.y*VR.ui.MS, 4, 0, 7); VR.ui.mctx.fill();
    VR.ui.mctx.stroke();
  } else {
    VR.ui.mctx.fillStyle = '#fff';
    VR.ui.mctx.beginPath(); VR.ui.mctx.arc(VR.state.state.pos.x*VR.ui.MS, VR.state.state.pos.y*VR.ui.MS, 3.5, 0, 7); VR.ui.mctx.fill();
    VR.ui.mctx.strokeStyle = '#17325e'; VR.ui.mctx.lineWidth = 2; VR.ui.mctx.stroke();
  }
}
VR.ui.mm.addEventListener('click', e => {
  if (VR.state.gameMode !== 'free') return;
  const r = VR.ui.mm.getBoundingClientRect();
  VR.physics.driveTo((e.clientX-r.left)/VR.ui.MS, (e.clientY-r.top)/VR.ui.MS);
});

/* ================= ENTRADA ================= */
const modal = VR.utils.$('modal');
const modalCard = VR.utils.$('modalCard');
const toastEl = VR.utils.$('toast');
const chipCoins = VR.utils.$('chipCoins');
const chipStars = VR.utils.$('chipStars');
const chipHearts = VR.utils.$('chipHearts');
const chipCargo = VR.utils.$('chipCargo');
let toastT;
function toast(msg){
  VR.ui.toastEl.textContent = msg; VR.ui.toastEl.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => VR.ui.toastEl.classList.remove('show'), 2600);
}
function burst(x, y, type = 'coin', n = 26){
  const colors = ['#ff5a5f','#3ecf6e','#2f7bff','#ffce3a','#ff5a7a','#ff9838'];
  for (let i=0;i<n;i++){
    const el = document.createElement('div');
    el.className = type === 'coin' ? 'coin-fly' : 'confetti-fly';
    if (type !== 'coin') el.style.setProperty('--c', colors[i % colors.length]);
    const a = Math.random()*Math.PI*2, d = 70 + Math.random()*190;
    el.style.setProperty('--dx', Math.cos(a)*d + 'px');
    el.style.setProperty('--dy', (Math.sin(a)*d - 70) + 'px');
    el.style.setProperty('--rot', (Math.random()*720 - 360) + 'deg');
    el.style.left = x + 'px'; el.style.top = y + 'px';
    el.style.animationDelay = (Math.random()*.18) + 's';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1700);
  }
}
function honk(){
  VR.audio.ensureAudio(); VR.sfx.horn();
}
function selectVeh(id){
  VR.state.currentVeh = id;
  document.querySelectorAll('.veh-btn').forEach(x => x.classList.toggle('selected', x.dataset.veh === id));
  VR.audio.ensureAudio(); VR.sfx.pop();
}
  return { mm, mctx, MS, drawMinimap, modal, modalCard, toastEl, chipCoins, chipStars, chipHearts, chipCargo, toast, burst, honk, selectVeh };
})();
