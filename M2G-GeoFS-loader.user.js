// ==UserScript==
// @name         Project M2G scenery loader for GeoFS
// @version      1.0
// @description  Loads .geofs.json scenes made by Project M2G
// @match        https://www.geo-fs.com/*
// @match        https://geo-fs.com/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==
(function () {
  'use strict';
  const RANGE = 15000;
  const ready = setInterval(() => {
    if (window.Cesium && window.geofs && geofs.api && geofs.api.viewer && document.body) {
      clearInterval(ready);
      start(window.Cesium, geofs.api.viewer);
    }
  }, 500);

  function start(C, viewer) {
    const scenes = [];
    let lift = 0, turn = 0, loading = 0;

    const box = document.createElement('div');
    box.style.cssText = 'position:fixed;left:10px;top:90px;z-index:100000;background:#17171aee;color:#f4f4f6;font:13px/1.4 system-ui,sans-serif;border-radius:12px;padding:10px 12px;width:230px';
    box.innerHTML = '<div style="display:flex;justify-content:space-between;cursor:pointer" data-k="head"><b>M2G scenery</b><span>&#9662;</span></div>' +
      '<div data-k="body"><p data-k="msg" style="margin:8px 0">Load a .geofs.json scene.</p>' +
      '<input type="file" accept=".json" data-k="file" style="display:none">' +
      '<button data-k="load">Load scene</button> <button data-k="go">Go there</button> <button data-k="clear">Clear</button>' +
      '<p style="margin:8px 0 0">Height <span data-k="hv">0</span> m<input type="range" min="-30" max="30" step="0.5" value="0" data-k="height" style="width:100%"></p>' +
      '<label><input type="checkbox" data-k="turn"> Turn buildings around</label></div>';
    document.body.appendChild(box);
    const el = k => box.querySelector('[data-k="' + k + '"]');
    const say = t => { el('msg').textContent = t; };
    for (const e of ['keydown', 'keyup', 'keypress', 'mousedown', 'wheel']) box.addEventListener(e, v => v.stopPropagation());
    for (const b of box.querySelectorAll('button')) b.style.cssText = 'cursor:pointer;border:0;border-radius:7px;padding:5px 9px;background:#f4f4f6;color:#111';
    el('head').onclick = () => { el('body').hidden = !el('body').hidden; };
    el('load').onclick = () => el('file').click();
    el('file').onchange = async () => {
      const file = el('file').files[0];
      el('file').value = '';
      if (!file) return;
      say('Reading ' + file.name + '…');
      try { add(JSON.parse(await file.text())); } catch (e) { say('Could not load: ' + e.message); }
    };
    el('height').oninput = () => { lift = +el('height').value; el('hv').textContent = lift; place(); };
    el('turn').onchange = () => { turn = el('turn').checked ? 180 : 0; place(); };
    el('clear').onclick = () => {
      for (const s of scenes) {
        s.dead = true;
        for (const o of s.objects) if (o.primitive) viewer.scene.primitives.remove(o.primitive);
        for (const u of Object.values(s.urls)) URL.revokeObjectURL(u);
      }
      scenes.length = 0;
      say('Cleared.');
    };
    el('go').onclick = () => {
      const s = scenes[scenes.length - 1];
      if (!s) return say('Load a scene first.');
      const lat = s.objects.reduce((a, o) => a + o.lat, 0) / s.objects.length;
      const lon = s.objects.reduce((a, o) => a + o.lon, 0) / s.objects.length;
      if (typeof geofs.flyTo === 'function') geofs.flyTo([lat, lon, 600, 0]);
      else say('Fly to ' + lat.toFixed(5) + ', ' + lon.toFixed(5));
    };

    function add(data) {
      if (!['m2g-geofs', 'm2f-geofs'].includes(data.format) || !Array.isArray(data.objects)) throw new Error('not a Project M2G GeoFS scene');
      if (!data.objects.length) throw new Error('the scene has no objects');
      if (scenes.some(s => s.name === data.name)) throw new Error('already loaded');
      const urls = {};
      for (const [id, b64] of Object.entries(data.models)) {
        const raw = atob(b64), bytes = new Uint8Array(raw.length);
        for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
        urls[id] = URL.createObjectURL(new Blob([bytes], { type: 'model/gltf-binary' }));
      }
      scenes.push({ name: data.name, urls, objects: data.objects.filter(o => urls[o.model]).map(o => Object.assign({}, o)) });
      const miss = (data.missing || []).length;
      say(data.name + ': ' + data.objects.length + ' objects' + (miss ? ', ' + miss + ' not available' : '') + '. Press "Go there".');
      tick();
    }

    function matrix(o) {
      const position = C.Cartesian3.fromDegrees(o.lon, o.lat, o.ground + o.height + lift);
      const hpr = new C.HeadingPitchRoll(C.Math.toRadians(o.heading + turn - 90), C.Math.toRadians(o.pitch || 0), C.Math.toRadians(o.bank || 0));
      const m = C.Transforms.headingPitchRollToFixedFrame(position, hpr);
      return C.Matrix4.multiplyByUniformScale(m, o.scale, m);
    }

    function place() {
      for (const s of scenes) for (const o of s.objects) if (o.primitive) o.primitive.modelMatrix = matrix(o);
    }

    async function create(s, o) {
      o.busy = true;
      loading++;
      try {
        const options = { url: s.urls[o.model], modelMatrix: matrix(o), allowPicking: false };
        const model = C.Model.fromGltfAsync ? await C.Model.fromGltfAsync(options) : C.Model.fromGltf(options);
        if (!s.dead) {
          o.primitive = viewer.scene.primitives.add(model);
          o.primitive.modelMatrix = matrix(o);
        }
      } catch (e) {
        o.failed = true;
        console.warn('M2G: could not load model', o.model, e);
      }
      o.busy = false;
      loading--;
    }

    function tick() {
      const camera = viewer.camera.positionWC;
      for (const s of scenes) {
        for (const o of s.objects) {
          const near = C.Cartesian3.distance(camera, C.Cartesian3.fromDegrees(o.lon, o.lat, o.ground || 0)) < RANGE;
          if (o.primitive) o.primitive.show = near;
          if (!near || o.failed || o.busy) continue;
          const h = viewer.scene.globe.getHeight(C.Cartographic.fromDegrees(o.lon, o.lat));
          if (h !== undefined && (o.ground === undefined || Math.abs(h - o.ground) > 0.2)) {
            o.ground = h;
            if (o.primitive) o.primitive.modelMatrix = matrix(o);
          }
          if (!o.primitive && o.ground !== undefined && loading < 6) create(s, o);
        }
      }
    }
    setInterval(tick, 1000);
  }
})();
