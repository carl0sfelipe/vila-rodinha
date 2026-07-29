window.VR = window.VR || {};
VR.missions = (() => {
const POIS = {
  police:   { x: 486, y: 740, access: {x:540,y:740}, tag:'Delegacia', color:'#2f7bff', phase:0,
    title:'Delegacia Estrela!', msg:'Uhu! Você patrulhou a cidade e deixou todo mundo seguro.',
    reward:'+15 Moedas +1★', btn:'Continuar', cls:'m-star',
    icon:'<svg viewBox="0 0 100 100"><path d="M50 6l11 26 28 2.5-21 18.5 6.5 27L50 66.5 25.5 80l6.5-27L11 34.5 39 32Z" fill="#ffce3a" stroke="#c8930a" stroke-width="5" stroke-linejoin="round"/></svg>',
    onOpen(){ VR.economy.addReward('coins',15,VR.ui.chipCoins); VR.economy.missionStar(); VR.sfx.siren(); setTimeout(VR.sfx.star,350); } },
  hospital: { x: 1540, y: 486, access: {x:1540,y:540}, tag:'Hospital', color:'#ff5a7a', phase:2,
    title:'Hospital Coração!', msg:'Você ajudou a cuidar dos dodóis. Todo mundo sarou!',
    reward:'+1 Coração +1★', btn:'Continuar', cls:'m-heart',
    icon:'<svg viewBox="0 0 100 100"><path d="M50 88C28 72 10 58 10 38a21 21 0 0 1 40-9 21 21 0 0 1 40 9c0 20-18 34-40 50Z" fill="#ff5a7a" stroke="#c22748" stroke-width="5"/></svg>',
    onOpen(){
      VR.economy.missionStar();
      if (VR.state.hearts < 5){ VR.economy.addReward('hearts',1,VR.ui.chipHearts); VR.ui.toast('+1 coração! Obrigado, doutor!'); }
      else { VR.economy.addReward('coins',10,VR.ui.chipCoins); VR.ui.toast('Coração cheio! +10 moedas pela consulta!'); }
      VR.sfx.heal();
    } },
  park:     { x: 1140, y: 1250, access: {x:1140,y:1340}, tag:'Parque', color:'#3ecf6e', phase:4,
    title:'Parque Central!', msg:'Escorrega, balança e piquenique! Você se divertiu demais!',
    reward:'+5 Moedas +1★', btn:'Brincar de novo!', cls:'m-tree',
    icon:'<svg viewBox="0 0 100 100"><rect x="44" y="60" width="12" height="28" rx="4" fill="#7a4a21"/><circle cx="50" cy="36" r="26" fill="#3ecf6e"/><circle cx="29" cy="49" r="16" fill="#2fb45c"/><circle cx="71" cy="49" r="16" fill="#2fb45c"/><circle cx="42" cy="32" r="4.5" fill="#ff5a7a"/><circle cx="59" cy="43" r="4.5" fill="#ffce3a"/><circle cx="50" cy="22" r="4.5" fill="#ff9838"/></svg>',
    onOpen(){ VR.economy.addReward('coins',5,VR.ui.chipCoins); VR.economy.missionStar(); VR.sfx.star(); VR.ui.burst(innerWidth/2, innerHeight/2,'confetti',30); } },
  vault:    { x: 1800, y: 1540, access: {x:1740,y:1540}, tag:'Cofre Secreto', color:'#ff9838', phase:1,
    title:'Cofre Secreto!', msg:'Você achou o tesouro escondido do banco de Vila Rodinha!',
    reward:'+20 Moedas', btn:'Pegar tudo!', cls:'m-chest',
    icon:'<svg viewBox="0 0 100 100"><rect x="14" y="46" width="72" height="38" rx="8" fill="#a0632f" stroke="#4a2c12" stroke-width="5"/><path d="M14 46v-8c0-14 16-24 36-24s36 10 36 24v8" fill="#7a4a21" stroke="#4a2c12" stroke-width="5"/><rect x="42" y="18" width="16" height="62" fill="#ffce3a" stroke="#c8930a" stroke-width="4"/><circle cx="50" cy="56" r="8" fill="#ffce3a" stroke="#c8930a" stroke-width="4"/><circle cx="50" cy="56" r="3" fill="#4a2c12"/></svg>',
    onOpen(){ setTimeout(() => {
      VR.economy.addReward('coins',20,VR.ui.chipCoins); VR.sfx.coin();
      const r = VR.ui.modalCard.getBoundingClientRect();
      VR.ui.burst(r.left + r.width/2, r.top + 130, 'coin', 30);
    }, 450); } }
};
function openPoi(key){
  VR.physics.stopVehicle();
  const p = VR.missions.POIS[key];
  VR.ui.modalCard.innerHTML = `
    <button class="m-x" aria-label="Fechar">✕</button>
    <div class="m-ico ${p.cls}">${p.icon}</div>
    <h2>${p.title}</h2><p>${p.msg}</p><br>
    <div class="m-reward">${p.reward}</div><br>
    <button class="m-btn">${p.btn}</button>`;
  VR.ui.modal.classList.remove('hidden');
  VR.ui.modalCard.querySelector('.m-x').onclick = VR.missions.closeModal;
  VR.ui.modalCard.querySelector('.m-btn').onclick = VR.missions.closeModal;
  p.onOpen();
}
function closeModal(){ VR.ui.modal.classList.add('hidden'); }
  return { POIS, openPoi, closeModal };
})();
