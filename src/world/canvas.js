window.VR = window.VR || {};
window.VR.canvas = (() => {
  const cv = VR.utils.$('game');
  const ctx = cv.getContext('2d');
  let cw = 0, ch = 0, dpr = 1, vignette = null;

  function resize(){
    dpr = Math.min(devicePixelRatio || 1, 2);
    cw = innerWidth; ch = innerHeight;
    cv.width = cw*dpr; cv.height = ch*dpr;
    vignette = ctx.createRadialGradient(cw*dpr/2, ch*dpr/2, Math.min(cw,ch)*dpr*.42, cw*dpr/2, ch*dpr/2, Math.max(cw,ch)*dpr*.75);
    vignette.addColorStop(0,'rgba(23,50,94,0)');
    vignette.addColorStop(1,'rgba(23,50,94,.16)');
  }

  addEventListener('resize', resize);
  resize();

  const cam = { x: 1140, y: 940, zoom: 1 };

  function clampCamObj(camO, vw, vh){
    const hw = vw/2/camO.zoom, hh = vh/2/camO.zoom;
    camO.x = hw*2 >= VR.config.WORLD.w ? VR.config.WORLD.w/2 : VR.utils.clamp(camO.x, hw, VR.config.WORLD.w-hw);
    camO.y = hh*2 >= VR.config.WORLD.h ? VR.config.WORLD.h/2 : VR.utils.clamp(camO.y, hh, VR.config.WORLD.h-hh);
  }

  function clampCam(){ clampCamObj(cam, cw, ch); }

  const toWorld = (sx,sy) => ({ x: (sx-cw/2)/cam.zoom + cam.x, y: (sy-ch/2)/cam.zoom + cam.y });

  return { cv, ctx, cam, resize, clampCamObj, clampCam, toWorld,
    get cw(){return cw;}, get ch(){return ch;}, get dpr(){return dpr;}, get vignette(){return vignette;} };
})();
