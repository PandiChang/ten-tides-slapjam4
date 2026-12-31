// Headless sim for TEN TIDES post-fix verification (2026-12-31).
// Extracts the <script> from ../index.html, appends test hooks in-memory only
// (file on disk untouched), runs it in a vm with canvas/localStorage/Audio stubs.
'use strict';
const fs = require('fs'), vm = require('vm'), path = require('path'), assert = require('assert');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const js = html.match(/<script>([\s\S]*)<\/script>/)[1];
const hooks = `;globalThis.__t={get state(){return state},get best(){return best},
 get score(){return score},set score(v){score=v},get lives(){return lives},set lives(v){lives=v},
 get wave(){return wave},get timer(){return timer},get spawnT(){return spawnT},set spawnT(v){spawnT=v},
 get inv(){return boat.inv},set inv(v){boat.inv=v},get AC(){return AC},hit,reset};`;

function run(storage) {
  const handlers = {}, cvHandlers = {};
  let rafCb = null, resumeCalls = 0;
  const grad = { addColorStop() {} };
  const ctx = new Proxy({}, { get: (t, k) => {
    if (k === 'createLinearGradient' || k === 'createRadialGradient') return () => grad;
    if (k in t) return t[k];
    return () => {};
  }, set: (t, k, v) => (t[k] = v, true) });
  const cv = { style: {}, getContext: () => ctx,
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 720, height: 1280 }),
    addEventListener: (n, f) => cvHandlers[n] = f };
  class ACStub { constructor() { this.state = 'suspended'; this.currentTime = 0; this.destination = {}; }
    resume() { resumeCalls++; this.state = 'running'; return Promise.resolve(); }
    createOscillator() { return { type: '', frequency: { value: 0 }, connect: n => n, start() {}, stop() {} }; }
    createGain() { return { gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect: n => n }; } }
  const sandbox = { console, setTimeout, innerWidth: 720, innerHeight: 1280,
    document: { getElementById: () => cv },
    localStorage: storage,
    addEventListener: (n, f) => handlers[n] = f,
    requestAnimationFrame: cb => { rafCb = cb; } };
  sandbox.window = sandbox; sandbox.window.AudioContext = ACStub;
  vm.createContext(sandbox);
  vm.runInContext(js + hooks, sandbox); // throws here if top-level init dies
  let ts = 0, frames = 0;
  const step = secs => { const n = Math.round(secs * 60);
    for (let i = 0; i < n; i++) { const cb = rafCb; rafCb = null; assert(cb, 'rAF queue empty (frozen)'); ts += 1000 / 60; cb(ts); frames++; } };
  const pressBtn = () => cvHandlers.pointerdown({ preventDefault() {}, clientX: 360, clientY: 770 });
  return { t: sandbox.__t, step, pressBtn, frames: () => frames, resumeCalls: () => resumeCalls };
}
const thrower = { getItem() { throw new Error('SecurityError'); }, setItem() { throw new Error('SecurityError'); } };

// A: localStorage throws on get+set (sandboxed iframe / privacy mode) — P0-1
{
  const g = run(thrower);
  assert.strictEqual(g.t.state, 'title'); assert.strictEqual(g.t.best, 0);
  g.pressBtn(); assert.strictEqual(g.t.state, 'play');
  assert(g.resumeCalls() >= 1 && g.t.AC.state === 'running', 'AudioContext resume() P1-4');
  g.t.lives = 99; g.step(11);
  assert(g.t.wave >= 2, 'tide turned, wave=' + g.t.wave); const peakWaveA = g.t.wave;
  assert(g.t.timer > 8 && g.t.timer <= 10, 'timer reset ~10, got ' + g.t.timer);
  g.t.score = 500; g.t.lives = 1; g.t.inv = 0; g.t.hit({ x: 360, y: 1000 }); // setItem throws inside
  assert.strictEqual(g.t.state, 'over'); assert.strictEqual(g.t.best, 500);
  g.step(1); // rAF still alive after throwing setItem
  g.t.spawnT = 0.66; g.pressBtn();
  assert.strictEqual(g.t.state, 'play'); assert.strictEqual(g.t.score, 0);
  assert.strictEqual(g.t.spawnT, 0, 'reset() resets spawnT P2-7');
  g.step(2);
  console.log('A throwing-storage: PASS frames=' + g.frames() + ' peakWave=' + peakWaveA + ' resumeCalls=' + g.resumeCalls());
}
// B: normal storage, full flow 45s + best persisted
{
  const m = new Map([['tentides_best', '250']]);
  const store = { getItem: k => m.has(k) ? m.get(k) : null, setItem: (k, v) => m.set(k, String(v)) };
  const g = run(store);
  assert.strictEqual(g.t.best, 250);
  g.pressBtn(); g.t.lives = 999; g.step(45);
  assert(g.t.wave >= 5, 'wave after 45s=' + g.t.wave); const peakWaveB = g.t.wave;
  g.t.score = 777; g.t.lives = 1; g.t.inv = 0; g.t.hit({ x: 360, y: 1000 });
  assert.strictEqual(g.t.state, 'over'); assert.strictEqual(m.get('tentides_best'), '777');
  g.pressBtn(); assert.strictEqual(g.t.state, 'play'); g.step(1);
  console.log('B normal-storage 45s: PASS frames=' + g.frames() + ' peakWave=' + peakWaveB + ' storedBest=' + m.get('tentides_best'));
}
// C: corrupted stored values — P2-5 NaN guard
for (const bad of ['abc', '-50', 'NaN', '']) {
  const g = run({ getItem: () => bad, setItem() {} });
  assert.strictEqual(g.t.best, 0, 'best for ' + JSON.stringify(bad));
  g.pressBtn(); g.step(0.5);
  console.log('C corrupted ' + JSON.stringify(bad) + ': PASS best=0');
}
console.log('ALL SIM PASS');
