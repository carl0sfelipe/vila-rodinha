window.VR = window.VR || {};
window.VR.state = (function () {
  let mode = 'idle';
  const state = { pos: { x: 1140, y: 940 }, rot: 90, moveAng: 90, vel: 0, wps: [], wpi: 0, target: null, mission: null,
    hp: 100, deadT: 0, invT: 0, boost: 100, cp: 1, lap: 1, finished: false, wrongT: 0 };
  const keys = new Set();
  const raw = new Set();
  const magic = { thr: 0, steer: 0 };
  let gameMode = 'menu';
  let over = false;
  const race = { count: 0, goT: 0, winner: null, lastBeep: 99 };
  const p2 = { pos: { x: 140, y: 1300 }, rot: 0, moveAng: 0, vel: 0, hp: 100, deadT: 0, invT: 0, boost: 100, cp: 1, lap: 1, finished: false, wrongT: 0 };
  const cam1 = { x: 140, y: 1180, zoom: 0.8 };
  const cam2 = { x: 140, y: 1300, zoom: 0.8 };
  let skidT = 0, lastKmh = -1, puffT = 0;
  const puffs = [], skidMarks = [];
  const shots = [], sparks = [], rings = [], flames = [];
  let actionCd = 0, wSnd = 0, npcHonkCd = 0, camShake = 0, boosting = false, wasBoost = false;
  let hissCnt = 0, alertMax = 1;
  let combo = 0, comboT = 0, driftScore = 0, vortexT = 0, dumpMult = 1;
  let robber = null, fire = null, activeEvent = null, nextEventIn = 16;
  const trashItems = [], floats = [], smoke = [];
  const scorches = [], bigFlash = [];
  let trashTimer = 3, crashCd = 0;
  let cargo = 0, dumped = 0, totalDumped = 0, fullCd = 0, dumpT = 0, repairT = 0;

  return { state, keys, raw, magic, mode, gameMode, over, race, p2, cam1, cam2, skidT, lastKmh, puffT, puffs, skidMarks, shots, sparks, rings, flames, actionCd, wSnd, npcHonkCd, camShake, boosting, wasBoost, hissCnt, alertMax, combo, comboT, driftScore, vortexT, dumpMult, robber, fire, activeEvent, nextEventIn, trashItems, floats, smoke, scorches, bigFlash, trashTimer, crashCd, cargo, dumped, totalDumped, fullCd, dumpT, repairT };
})();

VR.state.coins = 0;
VR.state.stars = 0;
VR.state.hearts = 3;

VR.state.coins = 0;
VR.state.stars = 0;
VR.state.hearts = 3;
VR.state.buildings = [];
VR.state.trees = [];
VR.state.parked = [];
VR.state.manholes = [];
VR.state.patches = [];
VR.state.speckles = [];
VR.state.npcs = [];
VR.state.currentVeh = 'police';
