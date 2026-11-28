/* Sound for the birthday page. Everything is synthesised with WebAudio (no audio files):
   soft background music, pen scratching, paper, curtains, crowd, traffic, news jingle,
   fireworks, chimes. window.SFX is used by app.js and extras.js. */
(() => {
  const A = window.AudioContext || window.webkitAudioContext;
  let ac = null, out = null, musicBus = null, fxBus = null, scene = null;
  let muted = false;
  try { muted = localStorage.getItem("snd") === "off"; } catch (e) {}
  const R = Math.random;

  function ctx() {
    if (!A) return null;
    if (!ac) {
      ac = new A();
      out = ac.createGain(); out.gain.value = muted ? 0 : 1;
      const comp = ac.createDynamicsCompressor();
      comp.threshold.value = -12; comp.ratio.value = 4;
      out.connect(comp); comp.connect(ac.destination);
      musicBus = ac.createGain(); musicBus.connect(out);
      fxBus = ac.createGain(); fxBus.connect(out);
    }
    if (ac.state === "suspended") ac.resume();
    return ac;
  }
  function bus() {
    const a = ctx(); if (!a) return null;
    if (!scene) { scene = a.createGain(); scene.connect(fxBus); }
    return scene;
  }
  let nb = null;
  function noiseBuf() {
    if (!nb) {
      nb = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
      const d = nb.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = R() * 2 - 1;
    }
    return nb;
  }
  /* a burst of filtered noise */
  function nz(o) {
    const a = ctx(); if (!a) return null;
    const t = a.currentTime + (o.t || 0), dur = o.dur || 0.2;
    const s = a.createBufferSource(); s.buffer = noiseBuf(); s.loop = true;
    s.playbackRate.value = o.rate || 1;
    const f = a.createBiquadFilter(); f.type = o.type || "bandpass"; f.frequency.value = o.f || 1000; f.Q.value = o.q || 1;
    if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + dur);
    const g = a.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(o.gain || 0.4, t + (o.attack || 0.005));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let last = g;
    if (o.pan !== undefined && a.createStereoPanner) { const p = a.createStereoPanner(); p.pan.value = o.pan; g.connect(p); last = p; if (o.pan2 !== undefined) p.pan.linearRampToValueAtTime(o.pan2, t + dur); }
    s.connect(f); f.connect(g); last.connect(o.dest || bus());
    s.start(t, R() * 1.5); s.stop(t + dur + 0.05);
    return { s, f, g };
  }
  /* a tone with a simple envelope */
  function tone(o) {
    const a = ctx(); if (!a) return null;
    const t = a.currentTime + (o.t || 0), dur = o.dur || 0.3;
    const osc = a.createOscillator(); osc.type = o.type || "sine"; osc.frequency.setValueAtTime(o.f, t);
    if (o.f2) osc.frequency.exponentialRampToValueAtTime(o.f2, t + (o.glide || dur));
    if (o.detune) osc.detune.value = o.detune;
    const g = a.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(o.gain || 0.2, t + (o.attack || 0.01));
    if (o.hold) g.gain.setValueAtTime(o.gain || 0.2, t + o.hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let node = osc;
    if (o.lp) { const f = a.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = o.lp; osc.connect(f); node = f; }
    node.connect(g); g.connect(o.dest || bus());
    osc.start(t); osc.stop(t + dur + 0.05);
    return osc;
  }
  /* loops are tracked so a scene can be stopped in one go */
  const loops = new Set();
  function loop(start) {
    const stop = start();
    const h = () => { loops.delete(h); try { stop(); } catch (e) {} };
    loops.add(h); return h;
  }
  function stopScene() {
    loops.forEach((h) => h());
    if (scene && ac) {
      const old = scene; scene = null;
      old.gain.setTargetAtTime(0, ac.currentTime, 0.08);
      setTimeout(() => old.disconnect(), 600);
    }
    if (window.speechSynthesis) speechSynthesis.cancel();
  }

  /* ---------- small effects ---------- */
  function key(kind) {
    nz({ dur: kind === "enter" ? 0.09 : 0.035, f: kind === "space" ? 900 : kind === "enter" ? 700 : 1800 + R() * 1600, q: 1.2, gain: kind === "enter" ? 0.9 : 0.55, attack: 0.001 });
    tone({ f: 120 + R() * 40, dur: 0.03, gain: 0.08, type: "square", lp: 600 });
  }
  /* a fountain pen scratching for ms milliseconds */
  function scribble(ms) {
    const a = ctx(); if (!a) return;
    const t0 = a.currentTime, end = t0 + ms / 1000;
    const s = a.createBufferSource(); s.buffer = noiseBuf(); s.loop = true;
    const hp = a.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 1600;
    const bp = a.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 3600; bp.Q.value = 0.9;
    const g = a.createGain(); g.gain.value = 0;
    s.connect(hp); hp.connect(bp); bp.connect(g); g.connect(bus());
    for (let t = t0; t < end - 0.03; t += 0.045 + R() * 0.06) {
      g.gain.setTargetAtTime(0.1 + R() * 0.16, t, 0.008);
      g.gain.setTargetAtTime(0.012, t + 0.025 + R() * 0.02, 0.012);
      bp.frequency.setTargetAtTime(2600 + R() * 2600, t, 0.02);
    }
    g.gain.setTargetAtTime(0, end, 0.02);
    s.start(t0, R()); s.stop(end + 0.2);
  }
  function paper() {
    for (let i = 0; i < 5; i++) nz({ t: i * 0.07 + R() * 0.04, dur: 0.12 + R() * 0.1, f: 2500 + R() * 3000, q: 0.7, gain: 0.25 });
  }
  function whoosh(dur = 0.8, from = 300, to = 2400, gain = 0.35) {
    nz({ dur, f: from, f2: to, q: 0.8, gain, attack: dur * 0.45 });
  }
  function flip() {
    nz({ dur: 0.32, f: 900, f2: 3200, q: 0.6, gain: 0.32, attack: 0.12 });
    nz({ t: 0.26, dur: 0.07, f: 1800, q: 1, gain: 0.4, attack: 0.002 });
  }
  function chime() {
    [[1318.5, 0], [1760, 0.12]].forEach(([f, t]) => {
      tone({ f, t, dur: 1.2, gain: 0.16 });
      tone({ f: f * 2.01, t, dur: 0.6, gain: 0.04 });
    });
  }
  function sparkle() {
    for (let i = 0; i < 10; i++) tone({ f: 1400 + R() * 2200, t: i * 0.06 + R() * 0.05, dur: 0.5, gain: 0.05 });
  }
  function pop() { tone({ f: 500, f2: 180, dur: 0.12, gain: 0.25, glide: 0.1 }); nz({ dur: 0.05, f: 2000, gain: 0.3 }); }
  function blow() {
    nz({ dur: 0.9, type: "lowpass", f: 700, f2: 300, gain: 0.55, attack: 0.15 });
    nz({ dur: 0.7, f: 1500, q: 0.5, gain: 0.15, attack: 0.1 });
  }
  function applause(dur = 3, level = 1) {
    const a = ctx(); if (!a) return;
    const n = Math.floor(dur * 34);
    for (let i = 0; i < n; i++) {
      const t = (i / n) * dur + R() * 0.03, x = t / dur;
      const env = Math.min(1, x * 5) * Math.min(1, (1 - x) * 2.5);
      nz({ t, dur: 0.02 + R() * 0.02, f: 900 + R() * 1800, q: 1.5, gain: (0.12 + R() * 0.2) * env * level, attack: 0.001, pan: R() * 1.6 - 0.8 });
    }
  }
  function beep(f = 1000) { tone({ f, dur: 0.22, gain: 0.18, hold: 0.12 }); }

  /* ---------- background beds ---------- */
  function murmur(level = 0.07) {
    return loop(() => {
      const a = ctx(), s = a.createBufferSource(); s.buffer = noiseBuf(); s.loop = true; s.playbackRate.value = 0.6;
      const f = a.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 480; f.Q.value = 0.7;
      const g = a.createGain(); g.gain.value = 0;
      g.gain.setTargetAtTime(level, a.currentTime, 0.5);
      const lfo = a.createOscillator(), lg = a.createGain(); lfo.frequency.value = 0.3; lg.gain.value = level * 0.4;
      lfo.connect(lg); lg.connect(g.gain);
      s.connect(f); f.connect(g); g.connect(bus()); s.start(); lfo.start();
      return () => { g.gain.setTargetAtTime(0, a.currentTime, 0.3); setTimeout(() => { s.stop(); lfo.stop(); }, 1200); };
    });
  }
  function projector() {
    return loop(() => {
      const a = ctx(), len = a.sampleRate;
      const b = a.createBuffer(1, len, a.sampleRate), d = b.getChannelData(0);
      for (let k = 0; k < 24; k++) { const p = Math.floor((k / 24) * len); for (let i = 0; i < 300; i++) d[p + i] += (R() * 2 - 1) * Math.pow(1 - i / 300, 2) * 0.6; }
      for (let i = 0; i < len; i++) d[i] += Math.sin((i / a.sampleRate) * 2 * Math.PI * 50) * 0.05;
      const s = a.createBufferSource(); s.buffer = b; s.loop = true;
      const g = a.createGain(); g.gain.value = 0.06;
      s.connect(g); g.connect(bus()); s.start();
      return () => s.stop();
    });
  }
  function curtain(dur = 3.4) {
    nz({ dur, type: "lowpass", f: 500, f2: 1400, q: 0.5, gain: 0.3, attack: dur * 0.3, pan: -0.5, pan2: -0.9 });
    nz({ dur, type: "lowpass", f: 520, f2: 1300, q: 0.5, gain: 0.3, attack: dur * 0.3, pan: 0.5, pan2: 0.9 });
    nz({ dur: dur * 0.9, f: 2200, q: 0.4, gain: 0.05, attack: dur * 0.4 });
  }
  /* a soft movie theme: strings swell, then a gentle melody */
  function score() {
    const ch = [[261.6, 329.6, 392, 493.9], [220, 261.6, 329.6, 392], [174.6, 220, 261.6, 349.2], [196, 246.9, 293.7, 392]];
    ch.forEach((c, k) => c.forEach((f) => [-7, 7].forEach((dt) => tone({ f, t: k * 2.4, dur: 2.8, gain: 0.025, type: "sawtooth", lp: 1300, attack: 0.8, detune: dt }))));
    const mel = [659.3, 587.3, 523.3, 587.3, 659.3, 784, 659.3, 523.3, 587.3, 523.3, 440, 493.9];
    mel.forEach((f, k) => tone({ f, t: 0.6 + k * 0.8, dur: 1.4, gain: 0.07, type: "triangle" }));
  }
  function traffic() {
    return loop(() => {
      const a = ctx(), s = a.createBufferSource(); s.buffer = noiseBuf(); s.loop = true; s.playbackRate.value = 0.5;
      const f = a.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 260;
      const g = a.createGain(); g.gain.value = 0; g.gain.setTargetAtTime(0.35, a.currentTime, 0.6);
      s.connect(f); f.connect(g); g.connect(bus()); s.start();
      const pass = () => { const l = R() < 0.5; nz({ dur: 1.6 + R(), type: "lowpass", f: 300, f2: 900, gain: 0.35, attack: 0.8, pan: l ? -0.9 : 0.9, pan2: l ? 0.9 : -0.9 }); };
      const horn = () => { const t = R() * 0.1, f0 = 330 + R() * 120; [f0, f0 * 1.26].forEach((fr) => tone({ f: fr, t, dur: 0.35 + R() * 0.3, gain: 0.05, type: "square", lp: 1500, hold: 0.25 })); };
      const ivA = setInterval(pass, 1700), ivB = setInterval(() => { if (R() < 0.6) horn(); }, 2600);
      pass();
      return () => { clearInterval(ivA); clearInterval(ivB); g.gain.setTargetAtTime(0, a.currentTime, 0.2); setTimeout(() => s.stop(), 800); };
    });
  }
  /* neon/bulbs flickering on */
  function buzz(dur = 1.2) {
    for (let t = 0; t < dur; t += 0.08 + R() * 0.12) {
      tone({ f: 100, t, dur: 0.05 + R() * 0.08, gain: 0.08, type: "sawtooth", lp: 2000 });
      nz({ t, dur: 0.02, f: 3000, gain: 0.15, attack: 0.001 });
    }
    return loop(() => {
      const a = ctx(), o = a.createOscillator(), g = a.createGain(), f = a.createBiquadFilter();
      o.type = "sawtooth"; o.frequency.value = 100; f.type = "lowpass"; f.frequency.value = 500;
      g.gain.value = 0; g.gain.setTargetAtTime(0.012, a.currentTime + dur, 0.2);
      o.connect(f); f.connect(g); g.connect(bus()); o.start();
      return () => o.stop();
    });
  }
  function tvOn() {
    nz({ dur: 0.7, type: "highpass", f: 2500, gain: 0.35, attack: 0.002 });
    tone({ f: 15000, dur: 0.8, gain: 0.01 });
    tone({ f: 60, dur: 0.15, gain: 0.3, type: "square", lp: 300 });
  }
  /* a breaking-news sting: timpani, brass stabs, pulsing strings */
  function newsJingle() {
    const timp = (t, f = 110) => { tone({ f, f2: f * 0.6, t, dur: 0.9, gain: 0.5, glide: 0.4 }); nz({ t, dur: 0.12, type: "lowpass", f: 900, gain: 0.4 }); };
    timp(0); timp(0.22, 98); timp(0.44, 82);
    const stab = (t, notes, len = 0.5) => notes.forEach((f) => [-9, 9].forEach((dt) => tone({ f, t, dur: len, gain: 0.05, type: "sawtooth", lp: 2400, attack: 0.02, hold: len * 0.6, detune: dt })));
    stab(0.66, [293.7, 349.2, 440]); stab(1.2, [233.1, 293.7, 349.2]); stab(1.74, [261.6, 329.6, 392]); stab(2.28, [293.7, 369.99, 440, 587.3], 1.6);
    for (let k = 0; k < 24; k++) tone({ f: [146.8, 146.8, 220, 146.8][k % 4], t: 0.66 + k * 0.135, dur: 0.12, gain: 0.05, type: "sawtooth", lp: 900 });
    timp(2.28, 73);
  }
  function crowd(level = 0.22) {
    return loop(() => {
      const a = ctx(), s = a.createBufferSource(); s.buffer = noiseBuf(); s.loop = true; s.playbackRate.value = 0.8;
      const f = a.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 850; f.Q.value = 0.5;
      const f2 = a.createBiquadFilter(); f2.type = "lowpass"; f2.frequency.value = 2500;
      const g = a.createGain(); g.gain.value = 0; g.gain.setTargetAtTime(level, a.currentTime, 0.8);
      const lfo = a.createOscillator(), lg = a.createGain(); lfo.frequency.value = 0.18; lg.gain.value = level * 0.35;
      lfo.connect(lg); lg.connect(g.gain);
      s.connect(f); f.connect(f2); f2.connect(g); g.connect(bus()); s.start(); lfo.start();
      // clap clap, clap-clap-clap
      const chant = () => [0, 0.5, 1.1, 1.35, 1.6].forEach((t) => { for (let j = 0; j < 14; j++) nz({ t: t + R() * 0.04, dur: 0.03, f: 1000 + R() * 1500, q: 1.4, gain: 0.12, attack: 0.001, pan: R() * 1.6 - 0.8 }); });
      const iv = setInterval(chant, 2600); chant();
      return () => { clearInterval(iv); g.gain.setTargetAtTime(0, a.currentTime, 0.3); setTimeout(() => { s.stop(); lfo.stop(); }, 1200); };
    });
  }
  function airhorn() {
    [233, 236, 466].forEach((f) => { const o = tone({ f, dur: 1.3, gain: 0.06, type: "sawtooth", lp: 1800, attack: 0.05, hold: 1 }); });
  }
  function cheer() { nz({ dur: 2.6, f: 900, q: 0.4, gain: 0.35, attack: 0.4 }); applause(2.6, 0.8); }
  /* fireworks: a whistle up, then a boom and crackle */
  function rocket(delay = 0, pan = 0) {
    tone({ f: 700, f2: 1900, t: delay, dur: 1.1, gain: 0.025, glide: 1 });
    nz({ t: delay, dur: 1, f: 2500, q: 2, gain: 0.04, attack: 0.3, pan });
    boom(delay + 1.05, pan);
  }
  function whistle(dur = 1, pan = 0) {
    tone({ f: 700, f2: 1900, dur, gain: 0.02, glide: dur });
    nz({ dur, f: 2500, q: 2, gain: 0.035, attack: dur * 0.3, pan });
  }
  function boom(delay = 0, pan = 0) {
    nz({ t: delay, dur: 1.6, type: "lowpass", f: 900, f2: 120, gain: 0.7, attack: 0.004, pan });
    tone({ f: 70, f2: 35, t: delay, dur: 0.9, gain: 0.35 });
    for (let i = 0; i < 18; i++) nz({ t: delay + 0.25 + R() * 1.2, dur: 0.015, f: 3000 + R() * 3000, gain: 0.08 + R() * 0.1, attack: 0.001, pan: pan + R() * 0.6 - 0.3 });
  }
  function ping() { tone({ f: 1046.5, dur: 0.5, gain: 0.12 }); tone({ f: 1568, t: 0.09, dur: 0.7, gain: 0.12 }); tone({ f: 3136, t: 0.09, dur: 0.3, gain: 0.02 }); }

  /* ---------- soft background music (an original gentle loop) ---------- */
  const music = (() => {
    let on = false, iv = null, next = 0, step = 0, ducked = false;
    const beat = 60 / 68;
    const C = [[261.6, 329.6, 392], [220, 261.6, 329.6], [174.6, 220, 261.6], [196, 246.9, 293.7]];
    const mel = [[659.3, 0, 784, 0, 659.3, 0, 587.3, 0], [523.3, 0, 659.3, 0, 587.3, 523.3, 0, 0], [440, 0, 523.3, 0, 587.3, 0, 659.3, 0], [587.3, 0, 0, 523.3, 493.9, 0, 0, 0]];
    function note(f, t, gain, dur, type = "sine") {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(gain, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(musicBus); o.start(t); o.stop(t + dur + 0.05);
    }
    function sched() {
      while (next < ac.currentTime + 0.6) {
        const bar = Math.floor(step / 8) % 4, k = step % 8, ch = C[bar], t = next;
        if (k === 0) {
          ch.forEach((f) => { const o = ac.createOscillator(), g = ac.createGain(), lp = ac.createBiquadFilter();
            o.type = "triangle"; o.frequency.value = f / 2; lp.type = "lowpass"; lp.frequency.value = 700;
            g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.03, t + 1.2); g.gain.linearRampToValueAtTime(0.0001, t + beat * 4.2);
            o.connect(lp); lp.connect(g); g.connect(musicBus); o.start(t); o.stop(t + beat * 4.3); });
          note(ch[0] / 4, t, 0.06, beat * 3.5);
        }
        const arp = [ch[0], ch[1], ch[2], ch[0] * 2][[0, 1, 2, 3, 2, 1, 2, 1][k]];
        note(arp, t, 0.035, 1.4); note(arp * 3, t, 0.006, 0.6);
        const m = mel[bar][k]; if (m && (Math.floor(step / 32) % 2 === 1)) { note(m, t, 0.05, 1.8); note(m * 2, t, 0.008, 0.9); }
        next += beat / 2; step++;
      }
    }
    return {
      start() { if (on || !ctx()) return; on = true; next = ac.currentTime + 0.1; musicBus.gain.setValueAtTime(0, ac.currentTime); musicBus.gain.linearRampToValueAtTime(ducked ? 0.12 : 1, ac.currentTime + 3); sched(); iv = setInterval(sched, 150); },
      stop() { if (!on) return; on = false; clearInterval(iv); musicBus.gain.setTargetAtTime(0, ac.currentTime, 0.4); },
      duck(d, level = 0.12) { ducked = d; if (ac) musicBus.gain.setTargetAtTime(d ? level : 1, ac.currentTime, 0.4); },
      get on() { return on; }
    };
  })();

  /* ---------- speech (uses a Bangla voice if the phone has one) ---------- */
  let voice = null;
  function pickVoice() {
    if (!window.speechSynthesis) return;
    const v = speechSynthesis.getVoices();
    voice = v.find((x) => /^bn[-_]BD/i.test(x.lang)) || v.find((x) => /^bn/i.test(x.lang)) || null;
  }
  if (window.speechSynthesis) { pickVoice(); speechSynthesis.addEventListener && speechSynthesis.addEventListener("voiceschanged", pickVoice); }
  function canSpeak() { pickVoice(); return !!voice && !muted; }
  function say(text, onStart, onEnd) {
    if (!canSpeak()) return false;
    const u = new SpeechSynthesisUtterance(text);
    u.voice = voice; u.lang = voice.lang; u.rate = 0.95; u.pitch = 1.05;
    u.onstart = onStart; u.onend = onEnd; u.onerror = onEnd;
    speechSynthesis.speak(u);
    return true;
  }

  function setMuted(m) {
    muted = m;
    try { localStorage.setItem("snd", m ? "off" : "on"); } catch (e) {}
    if (ac) out.gain.setTargetAtTime(m ? 0 : 1, ac.currentTime, 0.05);
    if (m && window.speechSynthesis) speechSynthesis.cancel();
  }
  document.addEventListener("visibilitychange", () => {
    if (!ac) return;
    if (document.hidden) ac.suspend(); else ac.resume();
  });

  window.SFX = {
    ctx, out: () => (ctx(), fxBus), bus, stopScene, music,
    key, scribble, paper, whoosh, flip, chime, sparkle, pop, blow, applause, beep,
    murmur, projector, curtain, score, traffic, buzz, tvOn, newsJingle, crowd, airhorn, cheer, rocket, whistle, boom, ping,
    say, canSpeak, setMuted, get muted() { return muted; }
  };
})();
