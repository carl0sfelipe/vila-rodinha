window.VR = window.VR || {};
VR.audio = (function(){
  let AC = null, eng = null, noiseBuf = null;
  function ensureAudio(){
    if (!AC){
      AC = new (window.AudioContext || window.webkitAudioContext)();
      const o1 = AC.createOscillator(); o1.type='sawtooth'; o1.frequency.value = 45;
      const o2 = AC.createOscillator(); o2.type='square';   o2.frequency.value = 22;
      const f = AC.createBiquadFilter(); f.type='lowpass'; f.frequency.value=300; f.Q.value=2;
      const g = AC.createGain(); g.gain.value = 0;
      const lfo = AC.createOscillator(); lfo.frequency.value = 9;
      const lg = AC.createGain(); lg.gain.value = 6;
      lfo.connect(lg); lg.connect(o1.frequency);
      o1.connect(f); o2.connect(f); f.connect(g); g.connect(AC.destination);
      o1.start(); o2.start(); lfo.start();
      eng = { o1,o2,f,g };
      noiseBuf = AC.createBuffer(1, AC.sampleRate*.4, AC.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i=0;i<d.length;i++) d[i] = Math.random()*2-1;
    }
    if (AC.state === 'suspended') AC.resume();
  }
  function engine(kmh){
    if (!eng) return;
    const t = AC.currentTime, base = 45 + kmh*1.1;
    eng.o1.frequency.setTargetAtTime(base,t,.08);
    eng.o2.frequency.setTargetAtTime(base/2,t,.08);
    eng.f.frequency.setTargetAtTime(200+kmh*6,t,.1);
    eng.g.gain.setTargetAtTime(kmh>2?.055:0,t,.15);
  }
  function tone(freq,dur,type='sine',vol=.18,when=0,slideTo=null){
    if (!AC) return;
    const t = AC.currentTime + when;
    const o = AC.createOscillator(), g = AC.createGain();
    o.type = type; o.frequency.setValueAtTime(freq,t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo,t+dur);
    g.gain.setValueAtTime(0,t);
    g.gain.linearRampToValueAtTime(vol,t+.01);
    g.gain.exponentialRampToValueAtTime(.001,t+dur);
    o.connect(g); g.connect(AC.destination);
    o.start(t); o.stop(t+dur+.05);
  }
  return { ensureAudio, engine, tone, get ctx(){ return AC; }, get noiseBuf(){ return noiseBuf; } };
})();
