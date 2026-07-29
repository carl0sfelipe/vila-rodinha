window.VR = window.VR || {};
VR.economy = (() => {
function updateCargoChip(){
  VR.utils.$('cargoN').textContent = VR.state.cargo;
  VR.ui.chipCargo.classList.remove('pop'); void VR.ui.chipCargo.offsetWidth; VR.ui.chipCargo.classList.add('pop');
}
function updateCombo(){
  const el = VR.utils.$('comboHud');
  if (VR.state.combo > 0){
    el.classList.remove('hidden');
    VR.utils.$('comboN').textContent = 'x'+VR.state.combo;
    el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
  } else el.classList.add('hidden');
}

function gameOver(){
  VR.state.over = true;
  VR.utils.$('goStats').textContent = 'moedas: ' + VR.state.coins + '  ·  estrelas: ' + VR.state.stars + '  ·  corações: ' + VR.state.hearts;
  VR.utils.$('gameOver').classList.remove('hidden');
  VR.sfx.lose();
}
function addReward(key, n, chip){
  if (key === 'coins') VR.state.coins = Math.max(0, VR.state.coins + n);
  if (key === 'stars') VR.state.stars += n;
  if (key === 'hearts') VR.state.hearts = VR.utils.clamp(VR.state.hearts + n, 0, 5);
  chip.querySelector('b').textContent = { coins: VR.state.coins, stars: VR.state.stars, hearts: VR.state.hearts }[key];
  chip.classList.remove('pop'); void chip.offsetWidth; chip.classList.add('pop');
}
function missionStar(){
  VR.economy.addReward('stars', 1, VR.ui.chipStars);
  if (VR.state.stars % 5 === 0 && VR.state.hearts < 5){
    VR.economy.addReward('hearts', 1, VR.ui.chipHearts);
    VR.ui.toast('5 estrelas! Você ganhou +1 coração!');
    VR.sfx.star();
  }
}
  return { updateCargoChip, updateCombo, gameOver, addReward, missionStar };
})();
