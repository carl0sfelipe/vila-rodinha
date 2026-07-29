window.VR = window.VR || {};
window.VR.config = (() => {

const WORLD = { w: 2280, h: 1880 };
const RX = [140, 540, 940, 1340, 1740, 2140];
const RY = [140, 540, 940, 1340, 1740];
const HALF = 36;
const SPECIALS = { '0,0':'plaza', '0,1':'police', '3,0':'hospital', '4,1':'towers',
                   '2,2':'park', '3,2':'parking', '4,3':'bank', '0,3':'aterro', '2,1':'oficina' };
const ROOF_COLORS = ['#f2a65a','#ef7674','#7fb069','#64a6bd','#e9c46a','#c98bb9','#8fbfe0','#f4845f','#9bc1a9','#e8a0b3'];

const blockRect = (i,j) => ({ x: RX[i]+HALF, y: RY[j]+HALF, w: 328, h: 328 });

const MISSION_TOAST = { police:'A caminho da Delegacia!', park:'Vamos ao Parque!', hospital:'Rumo ao Hospital!' };

const ATERRO = (()=>{ const b = blockRect(0,3); return { x: b.x+164, y: b.y+164 }; })();
const ATERRO_PIN = { x: ATERRO.x, y: ATERRO.y, tag: 'Aterro', color: '#8f7554', phase: 3 };
const OFICINA = (()=>{ const b = blockRect(2,1); return { x: b.x+164, y: b.y+164, zone: { x: b.x+164, y: b.y+96 } }; })();
const OFICINA_PIN = { x: OFICINA.x, y: OFICINA.y, tag: 'Oficina', color: '#e8681a', phase: 5 };
const CARGO_MAX = 8;

const LAPS = 2;
const CPS = [ {x:140,y:940},{x:140,y:140},{x:940,y:140},{x:2140,y:140},{x:2140,y:940},{x:2140,y:1740},{x:940,y:1740},{x:140,y:1740} ];

const FIRE_SPOTS = [
  { x:340,  y:740,  name:'NA DELEGACIA' },
  { x:1540, y:340,  name:'NO HOSPITAL' },
  { x:1140, y:1140, name:'NO PARQUE' },
  { x:1940, y:1540, name:'NO BANCO' },
  { x:1940, y:740,  name:'NAS TORRES' }
];

const SIREN_SVG = '<svg viewBox="0 0 24 24"><rect x="7" y="8" width="10" height="9" rx="3" fill="#fff"/><rect x="9" y="10" width="6" height="5" rx="2" fill="#d92626"/><path d="M4 6l2.5 2.5M20 6l-2.5 2.5M12 3v3" stroke="#fff" stroke-width="2" stroke-linecap="round"/><rect x="5" y="17" width="14" height="3" rx="1.5" fill="#fff"/></svg>';
const FLAME_SVG = '<svg viewBox="0 0 24 24"><path d="M12 2C14 7 19 9 19 15a7 7 0 0 1-14 0C5 9 10 7 12 2Z" fill="#fff"/><path d="M12 22a4 4 0 0 1-4-4c0-3 4-4.5 4-8 0 3.5 4 5 4 8a4 4 0 0 1-4 4Z" fill="#ffd94a"/></svg>';

return {
  WORLD, RX, RY, HALF, SPECIALS, ROOF_COLORS, blockRect, MISSION_TOAST,
  ATERRO, ATERRO_PIN, OFICINA, OFICINA_PIN, CARGO_MAX, LAPS, CPS,
  FIRE_SPOTS, SIREN_SVG, FLAME_SVG
};

})();
