window.VR = window.VR || {};
VR.alerts = (() => {
  const alertEl = VR.utils.$('alert');
function showAlert(type, title, msg){
  alertEl.className = 'show ' + type;
  VR.utils.$('alertIco').innerHTML = type === 'robbery' ? VR.config.SIREN_SVG : VR.config.FLAME_SVG;
  VR.utils.$('alertTitle').textContent = title;
  VR.utils.$('alertMsg').textContent = msg;
  VR.state.alertMax = type === 'robbery' ? 100 : 26;
  VR.alerts.updateAlertBar();
}
function updateAlertBar(){
  const hp = !VR.state.activeEvent ? 0 : VR.state.activeEvent.type === 'robbery' ? (VR.state.robber ? VR.state.robber.hp : 0) : (VR.state.fire ? VR.state.fire.hp : 0);
  VR.utils.$('alertBar').style.width = (VR.utils.clamp(hp/VR.state.alertMax, 0, 1)*100) + '%';
}
function hideAlert(){ alertEl.className = 'hidden'; }
function endEvent(){
  VR.state.activeEvent = null;
  VR.alerts.hideAlert();
  VR.state.nextEventIn = 25 + Math.random()*20;
}

/* ================= LIXO PELA CIDADE (caminhão de lixo coleta) ================= */
  return { showAlert, updateAlertBar, hideAlert, endEvent };
})();
