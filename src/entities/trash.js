window.VR = window.VR || {};
VR.trash = (() => {
function spawnDebris(x, y){
  const kinds = ['tire','scrap','bag','scrap','tire'];
  const n = 3 + ((Math.random()*3)|0);
  for (let k=0;k<n;k++){
    const a = Math.random()*Math.PI*2, d = 24+Math.random()*52;
    VR.state.trashItems.push({ x: x+Math.cos(a)*d, y: y+Math.sin(a)*d,
      kind: kinds[(Math.random()*kinds.length)|0] });
  }
  if (VR.state.trashItems.length > 40) VR.state.trashItems.splice(0, VR.state.trashItems.length-40);
}
function spawnTrash(){
  if (VR.state.trashItems.length >= 14) return;
  const kind = Math.random() < .12 ? 'gold' : ['bag','box','can'][(Math.random()*3)|0];
  if (Math.random() < .5){
    VR.state.trashItems.push({ x: VR.config.RX[(Math.random()*VR.config.RX.length)|0] + (Math.random()*44-22),
      y: 120 + Math.random()*(VR.config.WORLD.h-240), kind });
  } else {
    VR.state.trashItems.push({ x: 120 + Math.random()*(VR.config.WORLD.w-240),
      y: VR.config.RY[(Math.random()*VR.config.RY.length)|0] + (Math.random()*44-22), kind });
  }
}
function collectTrash(dt){
  if (VR.state.currentVeh !== 'trash') return;
  const full = VR.state.cargo >= VR.config.CARGO_MAX;
  for (let i = VR.state.trashItems.length-1; i >= 0; i--){
    const tr = VR.state.trashItems[i];
    const dx = VR.state.state.pos.x - tr.x, dy = VR.state.state.pos.y - tr.y, d = Math.hypot(dx,dy);
    if (!full && VR.state.boosting && d < 150 && d > 4){ tr.x += dx/d*280*dt; tr.y += dy/d*280*dt; }
    if (d < 30){
      if (full){
        if (VR.state.fullCd <= 0){ VR.state.fullCd = 3; VR.ui.toast('Lixeira cheia! Despeje no Aterro!'); }
        continue;
      }
      VR.state.trashItems.splice(i,1);
      if (VR.state.cargo === 0) VR.ui.toast('Agora leve ao Aterro!');
      VR.state.cargo++; VR.economy.updateCargoChip();
      const gold = tr.kind === 'gold';
      VR.state.combo = Math.min(9, VR.state.combo + (gold ? 3 : 1));
      VR.state.comboT = 3; VR.economy.updateCombo();
      VR.particles.floatTxt(tr.x, tr.y-16, gold ? 'COMBO +3!' : '+1 lixo', gold ? '#c8930a' : '#3f6b35');
      VR.particles.burstFx(tr.x, tr.y, gold ? '#ffce3a' : '#3ecf6e', gold ? 10 : 6, 130);
      VR.sfx.collectAt(VR.state.combo);
    }
  }
}
  return { spawnDebris, spawnTrash, collectTrash };
})();
