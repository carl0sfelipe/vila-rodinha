window.VR = window.VR || {};
VR.sfx = {
  coin(){ [988,1319,1568,2093].forEach((f,i)=>VR.audio.tone(f,.12,'triangle',.18,i*.07)); },
  horn(){ VR.audio.tone(392,.35,'square',.12); VR.audio.tone(494,.35,'square',.12); },
  siren(){ VR.audio.tone(600,.8,'sawtooth',.08,0,1200); VR.audio.tone(1200,.8,'sawtooth',.06,.1,600); },
  heal(){ [523,659,784,1047].forEach((f,i)=>VR.audio.tone(f,.25,'sine',.14,i*.09)); },
  star(){ [784,988,1175,1568].forEach((f,i)=>VR.audio.tone(f,.15,'triangle',.16,i*.06)); },
  pop(){ VR.audio.tone(700,.09,'square',.1,0,1400); },
  skid(){
    const AC = VR.audio.ctx, noiseBuf = VR.audio.noiseBuf; if (!AC || !noiseBuf) return;
    const t = AC.currentTime;
    const src = AC.createBufferSource(); src.buffer = noiseBuf;
    const f = AC.createBiquadFilter(); f.type='bandpass'; f.frequency.value=950; f.Q.value=1.4;
    const g = AC.createGain();
    g.gain.setValueAtTime(.14,t); g.gain.exponentialRampToValueAtTime(.001,t+.35);
    src.connect(f); f.connect(g); g.connect(AC.destination);
    src.start(t); src.stop(t+.4);
  },
  shoot(){ VR.audio.tone(900,.1,'square',.12,0,240); VR.audio.tone(1500,.07,'square',.08,.02,500); },
  pewHit(){ VR.audio.tone(520,.08,'triangle',.1,0,160); },
  water(){
    const AC = VR.audio.ctx, noiseBuf = VR.audio.noiseBuf; if (!AC || !noiseBuf) return;
    const t = AC.currentTime;
    const src = AC.createBufferSource(); src.buffer = noiseBuf;
    const f = AC.createBiquadFilter(); f.type='lowpass'; f.frequency.value = 750;
    const g = AC.createGain();
    g.gain.setValueAtTime(.1,t); g.gain.exponentialRampToValueAtTime(.001,t+.18);
    src.connect(f); f.connect(g); g.connect(AC.destination);
    src.start(t); src.stop(t+.2);
  },
  boost(){ VR.audio.tone(90,.55,'sawtooth',.14,0,720); VR.audio.tone(45,.55,'square',.1,0,230); },
  alarm(){ [0,.25,.5].forEach(w => { VR.audio.tone(880,.2,'square',.09,w); VR.audio.tone(660,.2,'square',.09,w+.12); }); },
  whoosh(){
    const AC = VR.audio.ctx, noiseBuf = VR.audio.noiseBuf; if (!AC || !noiseBuf) return;
    const t = AC.currentTime;
    const src = AC.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const f = AC.createBiquadFilter(); f.type='bandpass'; f.Q.value = 1.2;
    f.frequency.setValueAtTime(500,t); f.frequency.exponentialRampToValueAtTime(1400,t+.3);
    const g = AC.createGain();
    g.gain.setValueAtTime(.001,t); g.gain.linearRampToValueAtTime(.09,t+.1);
    g.gain.exponentialRampToValueAtTime(.001,t+.35);
    src.connect(f); f.connect(g); g.connect(AC.destination);
    src.start(t); src.stop(t+.4);
  },
  collectAt(c){ VR.audio.tone(500+c*110,.08,'square',.1,0,500+c*110+700); },
  wrench(){ VR.audio.tone(1300,.06,'square',.08,0,900); VR.audio.tone(2000,.05,'triangle',.06,.03,1500); },
  hiss(){
    const AC = VR.audio.ctx, noiseBuf = VR.audio.noiseBuf; if (!AC || !noiseBuf) return;
    const t = AC.currentTime;
    const src = AC.createBufferSource(); src.buffer = noiseBuf;
    const f = AC.createBiquadFilter(); f.type='highpass'; f.frequency.value = 2400;
    const g = AC.createGain();
    g.gain.setValueAtTime(.07,t); g.gain.exponentialRampToValueAtTime(.001,t+.15);
    src.connect(f); f.connect(g); g.connect(AC.destination);
    src.start(t); src.stop(t+.16);
  },
  collect(){ VR.audio.tone(1100,.07,'square',.09,0,1900); },
  crash(){
    const AC = VR.audio.ctx, noiseBuf = VR.audio.noiseBuf; if (!AC || !noiseBuf) return;
    const t = AC.currentTime;
    const src = AC.createBufferSource(); src.buffer = noiseBuf;
    const f = AC.createBiquadFilter(); f.type='lowpass'; f.frequency.value = 420;
    const g = AC.createGain();
    g.gain.setValueAtTime(.22,t); g.gain.exponentialRampToValueAtTime(.001,t+.22);
    src.connect(f); f.connect(g); g.connect(AC.destination);
    src.start(t); src.stop(t+.25);
    VR.audio.tone(95,.18,'sine',.2,0,50);
  },
  explosion(){
    const AC = VR.audio.ctx, noiseBuf = VR.audio.noiseBuf; if (!AC || !noiseBuf) return;
    const t = AC.currentTime;
    const src = AC.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const f = AC.createBiquadFilter(); f.type='lowpass';
    f.frequency.setValueAtTime(900,t); f.frequency.exponentialRampToValueAtTime(120,t+.5);
    const g = AC.createGain();
    g.gain.setValueAtTime(.32,t); g.gain.exponentialRampToValueAtTime(.001,t+.55);
    src.connect(f); f.connect(g); g.connect(AC.destination);
    src.start(t); src.stop(t+.6);
    VR.audio.tone(70,.5,'sine',.28,0,28);
    VR.audio.tone(420,.3,'sawtooth',.1,0,60);
  },
  win(){ [523,659,784,1047,1319].forEach((f,i)=>VR.audio.tone(f,.14,'triangle',.16,i*.07)); },
  lose(){ [440,330,262,196].forEach((f,i)=>VR.audio.tone(f,.2,'sine',.14,i*.12)); }
};
