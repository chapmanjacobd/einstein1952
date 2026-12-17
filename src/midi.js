/* ==========================================================================
   MIDI ENGINE — parses the embedded Standard MIDI Files and plays them
   through a small Web Audio synthesizer. No samples, no libraries, no network.
   ========================================================================== */
const MidiAudio = (() => {
  let ctx = null, master = null, comp = null, musicIn = null, reverb = null, reverbGain = null;
  let noiseBuf = null;
  let parsed = {};
  let desired = null, playing = null; // playing = {key, timer, bus, send, start, idx, cycle}
  let enabled = true, musicPaused = false, volume = 0.72;
  let unlocked = false;

  const A4 = 440;
  const mtof = (m) => A4 * Math.pow(2, (m - 69) / 12);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ----------------------------- SMF parser ----------------------------- */
  function b64ToBytes(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function parseSMF(b64) {
    const d = b64ToBytes(b64);
    let pos = 0;
    const str = (n) => { let s = ""; for (let i = 0; i < n; i++) s += String.fromCharCode(d[pos + i]); pos += n; return s; };
    const u32 = () => { const v = (d[pos] << 24) | (d[pos + 1] << 16) | (d[pos + 2] << 8) | d[pos + 3]; pos += 4; return v >>> 0; };
    const u16 = () => { const v = (d[pos] << 8) | d[pos + 1]; pos += 2; return v; };
    const vlq = () => { let v = 0, b; do { b = d[pos++]; v = (v << 7) | (b & 0x7F); } while (b & 0x80); return v; };
    if (str(4) !== "MThd") throw new Error("Not a MIDI file");
    const hlen = u32();
    const format = u16(), ntrks = u16(), division = u16();
    pos = 8 + hlen; // skip any extra header bytes and land on the first chunk

    const rawTracks = [];
    for (let t = 0; t < ntrks; t++) {
      if (pos >= d.length) break;
      const id = str(4), len = u32(), end = pos + len;
      if (id !== "MTrk") { pos = end; continue; }
      const events = [];
      let tick = 0, status = 0;
      while (pos < end) {
        tick += vlq();
        let b = d[pos];
        if (b & 0x80) { status = b; pos++; } else { b = status; }
        if (status === 0xFF) {
          const type = d[pos++], mlen = vlq();
          if (type === 0x51 && mlen === 3) events.push({ tick, type: "tempo", us: (d[pos] << 16) | (d[pos + 1] << 8) | d[pos + 2] });
          pos += mlen;
          if (type === 0x2F) break;
          continue;
        }
        if (status === 0xF0 || status === 0xF7) { const mlen = vlq(); pos += mlen; continue; }
        const hi = status & 0xF0, ch = status & 0x0F;
        if (hi === 0xC0 || hi === 0xD0) {
          const a = d[pos++]; events.push({ tick, type: hi === 0xC0 ? "program" : "pressure", ch, a });
        } else {
          const a = d[pos++], b2 = d[pos++];
          events.push({ tick, type: hi, ch, a, b: b2 });
        }
      }
      pos = end;
      rawTracks.push(events);
    }

    // Tempo map (assume format 1 conductor track; fall back to first tempos found)
    const tempos = [{ tick: 0, us: 500000 }];
    rawTracks.forEach(tr => tr.forEach(e => { if (e.type === "tempo") tempos.push({ tick: e.tick, us: e.us }); }));
    tempos.sort((a, b) => a.tick - b.tick);
    const uniq = [];
    for (const t of tempos) { if (!uniq.length || uniq[uniq.length - 1].tick !== t.tick) uniq.push(t); else uniq[uniq.length - 1] = t; }
    const segs = [];
    let acc = 0;
    for (let i = 0; i < uniq.length; i++) {
      const t0 = uniq[i].tick, t1 = i + 1 < uniq.length ? uniq[i + 1].tick : Infinity;
      const us = uniq[i].us;
      segs.push({ t0, t1, startSec: acc, us });
      if (t1 !== Infinity) acc += ((t1 - t0) / division) * (us / 1e6);
    }
    const tickToSec = (tick) => {
      for (const s of segs) if (tick < s.t1) return s.startSec + ((tick - s.t0) / division) * (s.us / 1e6);
      const last = segs[segs.length - 1];
      return last.startSec + ((tick - last.t0) / division) * (last.us / 1e6);
    };

    const notes = [];
    rawTracks.forEach(tr => {
      let program = 0;
      const active = new Map();
      for (const e of tr) {
        if (e.type === "program") program = e.a;
        else if (e.type === 0x90 && e.b > 0) {
          const k = e.ch + ":" + e.a;
          if (!active.has(k)) active.set(k, []);
          active.get(k).push({ tick: e.tick, vel: e.b, program });
        } else if (e.type === 0x80 || (e.type === 0x90 && e.b === 0)) {
          const k = e.ch + ":" + e.a;
          const q = active.get(k);
          if (q && q.length) {
            const on = q.shift();
            const t = tickToSec(on.tick), t2 = tickToSec(e.tick);
            notes.push({ t, d: Math.max(0.04, t2 - t), p: e.a, v: on.vel, ch: e.ch, prog: on.program });
          }
        }
      }
    });
    notes.sort((a, b) => a.t - b.t || a.p - b.p);
    const end = notes.reduce((m, n) => Math.max(m, n.t + n.d), 0);
    return { notes, duration: end };
  }

  /* ------------------------- Synth infrastructure ------------------------ */
  function init() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = enabled ? 0.82 : 0.0001;
    comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16; comp.knee.value = 20; comp.ratio.value = 3.2; comp.attack.value = 0.006; comp.release.value = 0.24;
    master.connect(comp); comp.connect(ctx.destination);
    musicIn = ctx.createGain(); musicIn.gain.value = volume; musicIn.connect(master);

    // noise buffer
    const nb = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const nd = nb.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    noiseBuf = nb;

    // convolution reverb
    reverb = ctx.createConvolver();
    const len = Math.floor(ctx.sampleRate * 2.4);
    const ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const ch = ir.getChannelData(c);
      for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    }
    reverb.buffer = ir;
    reverbGain = ctx.createGain(); reverbGain.gain.value = 0.42;
    reverb.connect(reverbGain); reverbGain.connect(master);
  }

  function noiseSource(when, dur, type, freq, q, peak, bus) {
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = type || "bandpass"; f.frequency.value = freq || 2000; f.Q.value = q || 0.8;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), when + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, when + Math.max(0.03, dur));
    src.connect(f); f.connect(g); g.connect(bus);
    src.start(when, Math.random() * 1.5); src.stop(when + dur + 0.05);
  }

  function envGain(when, attack, hold, release, peak, bus) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), when + attack);
    if (hold > attack) g.gain.setValueAtTime(Math.max(0.0002, peak * 0.82), when + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, when + hold + release);
    g.connect(bus);
    return g;
  }

  /* ------------------------------ Voices --------------------------------- */
  function voicePiano(freq, when, dur, amp, bus) {
    const car = ctx.createOscillator(); car.type = "sine"; car.frequency.value = freq;
    const mod = ctx.createOscillator(); mod.type = "sine"; mod.frequency.value = freq * 2.003;
    const mg = ctx.createGain();
    const idx = Math.min(freq * 1.1, 900) * (0.5 + amp);
    mg.gain.setValueAtTime(idx, when);
    mg.gain.exponentialRampToValueAtTime(Math.max(1, idx * 0.06), when + 0.32);
    mod.connect(mg); mg.connect(car.frequency);
    const g = ctx.createGain();
    const peak = Math.max(0.0003, 0.26 * amp);
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(peak, when + 0.007);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak * 0.32), when + 0.32);
    g.gain.exponentialRampToValueAtTime(0.0001, when + Math.max(0.5, dur + 1.1));
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 3200;
    car.connect(g); g.connect(lp); lp.connect(bus);
    car.start(when); mod.start(when);
    const stop = when + Math.max(0.6, dur + 1.25);
    car.stop(stop); mod.stop(stop);
  }

  function voiceBell(freq, when, dur, amp, bus) {
    const car = ctx.createOscillator(); car.type = "sine"; car.frequency.value = freq;
    const mod = ctx.createOscillator(); mod.type = "sine"; mod.frequency.value = freq * 3.51;
    const mg = ctx.createGain();
    mg.gain.setValueAtTime(freq * 0.9 * amp, when);
    mg.gain.exponentialRampToValueAtTime(Math.max(1, freq * 0.04), when + 0.5);
    mod.connect(mg); mg.connect(car.frequency);
    const g = ctx.createGain();
    const peak = Math.max(0.0003, 0.15 * amp);
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(peak, when + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, when + Math.max(0.8, dur + 1.6));
    car.connect(g); g.connect(bus);
    car.start(when); mod.start(when);
    const stop = when + Math.max(0.9, dur + 1.8);
    car.stop(stop); mod.stop(stop);
  }

  function voiceBass(freq, when, dur, amp, bus) {
    const osc = ctx.createOscillator(); osc.type = "triangle"; osc.frequency.value = freq;
    const sub = ctx.createOscillator(); sub.type = "sine"; sub.frequency.value = freq;
    const g = envGain(when, 0.025, Math.max(0.03, dur * 0.75), 0.14, 0.34 * amp, bus);
    const sg = ctx.createGain(); sg.gain.value = 0.45; sub.connect(sg); sg.connect(g);
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 420;
    osc.connect(lp); lp.connect(g);
    osc.start(when); sub.start(when);
    const stop = when + dur + 0.25;
    osc.stop(stop); sub.stop(stop);
  }

  function voicePluck(freq, when, dur, amp, bus) {
    const osc = ctx.createOscillator(); osc.type = "triangle"; osc.frequency.value = freq;
    const osc2 = ctx.createOscillator(); osc2.type = "sawtooth"; osc2.frequency.value = freq * 2.001;
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.setValueAtTime(Math.min(5200, freq * 7), when); lp.frequency.exponentialRampToValueAtTime(Math.max(500, freq * 2.2), when + 0.22);
    const g = ctx.createGain();
    const peak = Math.max(0.0003, 0.2 * amp);
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(peak, when + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, when + Math.max(0.24, Math.min(0.65, dur + 0.22)));
    const g2 = ctx.createGain(); g2.gain.value = 0.22; osc2.connect(g2); g2.connect(lp);
    osc.connect(lp); lp.connect(g); g.connect(bus);
    osc.start(when); osc2.start(when);
    const stop = when + Math.max(0.3, Math.min(0.8, dur + 0.35));
    osc.stop(stop); osc2.stop(stop);
  }

  function voiceStrings(freq, when, dur, amp, bus) {
    const g = ctx.createGain();
    const peak = Math.max(0.0002, 0.055 * amp);
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(peak, when + 0.38);
    g.gain.setValueAtTime(peak * 0.9, when + Math.max(0.4, dur - 0.12));
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur + 0.45);
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 1250; lp.Q.value = 0.5;
    [-5.5, 5.5].forEach(det => {
      const o = ctx.createOscillator(); o.type = "sawtooth"; o.frequency.value = freq; o.detune.value = det;
      o.connect(lp); o.start(when); o.stop(when + dur + 0.55);
    });
    lp.connect(g); g.connect(bus);
  }

  function voiceClarinet(freq, when, dur, amp, bus) {
    const end = when + Math.max(0.08, dur);
    const g = ctx.createGain();
    const peak = Math.max(0.0003, 0.13 * amp);
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(peak, when + 0.035);
    g.gain.setValueAtTime(peak * 0.88, Math.max(when + 0.04, end - 0.04));
    g.gain.exponentialRampToValueAtTime(0.0001, end + 0.1);
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 1450; lp.Q.value = 0.7;

    const tri = ctx.createOscillator(); tri.type = "triangle"; tri.frequency.value = freq;
    const sq = ctx.createOscillator(); sq.type = "square"; sq.frequency.value = freq;
    const sqg = ctx.createGain(); sqg.gain.value = 0.16;
    const vib = ctx.createOscillator(); vib.frequency.value = 5.1;
    const vg = ctx.createGain(); vg.gain.setValueAtTime(0, when); vg.gain.linearRampToValueAtTime(5.5, when + Math.min(0.35, dur * 0.6));
    vib.connect(vg); vg.connect(tri.detune); vg.connect(sq.detune);
    tri.connect(lp); sq.connect(sqg); sqg.connect(lp); lp.connect(g); g.connect(bus);
    tri.start(when); sq.start(when); vib.start(when);
    const stop = end + 0.2;
    tri.stop(stop); sq.stop(stop); vib.stop(stop);
  }

  function voiceFlute(freq, when, dur, amp, bus) {
    const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = freq;
    const o2 = ctx.createOscillator(); o2.type = "triangle"; o2.frequency.value = freq * 2;
    const g2 = ctx.createGain(); g2.gain.value = 0.14; o2.connect(g2);
    const g = envGain(when, 0.08, Math.max(0.1, dur - 0.08), 0.2, 0.16 * amp, bus);
    o.connect(g); g2.connect(g);
    o.start(when); o2.start(when); o.stop(when + dur + 0.3); o2.stop(when + dur + 0.3);
  }

  function voiceDrum(note, when, amp, bus) {
    if (note === 35 || note === 36) {
      const o = ctx.createOscillator(); o.type = "sine";
      o.frequency.setValueAtTime(125, when); o.frequency.exponentialRampToValueAtTime(43, when + 0.11);
      const g = envGain(when, 0.006, 0.06, 0.16, 0.52 * amp, bus);
      o.connect(g); o.start(when); o.stop(when + 0.3);
      noiseSource(when, 0.035, "lowpass", 500, 0.5, 0.1 * amp, bus);
    } else if (note === 38 || note === 40) { // snare / brush
      noiseSource(when, 0.16, "bandpass", 1900, 0.7, 0.22 * amp, bus);
      const o = ctx.createOscillator(); o.type = "triangle"; o.frequency.value = 172;
      const g = envGain(when, 0.004, 0.02, 0.1, 0.1 * amp, bus);
      o.connect(g); o.start(when); o.stop(when + 0.2);
    } else if (note === 42 || note === 44) { // closed hat
      noiseSource(when, 0.045, "highpass", 7200, 0.6, 0.14 * amp, bus);
    } else if (note === 46) { // open hat
      noiseSource(when, 0.22, "highpass", 6500, 0.6, 0.13 * amp, bus);
    } else if (note === 51 || note === 59) { // ride
      noiseSource(when, 0.32, "bandpass", 6200, 0.9, 0.075 * amp, bus);
      noiseSource(when, 0.1, "highpass", 8500, 0.5, 0.045 * amp, bus);
    } else if (note === 49 || note === 57) { // crash
      noiseSource(when, 1.1, "highpass", 4200, 0.5, 0.16 * amp, bus);
    } else if (note === 54) { // tambourine
      noiseSource(when, 0.12, "bandpass", 5600, 0.9, 0.11 * amp, bus);
      noiseSource(when, 0.05, "highpass", 8000, 0.5, 0.06 * amp, bus);
    } else if (note === 39) { // hand clap
      noiseSource(when, 0.09, "bandpass", 2600, 0.8, 0.16 * amp, bus);
      noiseSource(when + 0.02, 0.08, "bandpass", 3100, 0.8, 0.12 * amp, bus);
    } else {
      noiseSource(when, 0.1, "bandpass", 3200, 0.8, 0.1 * amp, bus);
    }
  }

  function scheduleVoice(n, when, bus) {
    const amp = clamp(n.v / 100, 0.05, 1.2);
    const dur = Math.max(0.05, n.d);
    if (n.ch === 9) { voiceDrum(n.p, when, amp, bus); return; }
    const f = mtof(n.p), prog = n.prog;
    if (prog <= 7) voicePiano(f, when, dur, amp, bus);
    else if (prog <= 15) voiceBell(f, when, dur, amp, bus);
    else if (prog >= 32 && prog <= 39) voiceBass(f, when, dur, amp, bus);
    else if (prog === 45 || prog === 46) voicePluck(f, when, dur, amp, bus);
    else if (prog >= 40 && prog <= 55) voiceStrings(f, when, dur, amp, bus);
    else if (prog >= 64 && prog <= 71) voiceClarinet(f, when, dur, amp, bus);
    else if (prog >= 72 && prog <= 79) voiceFlute(f, when, dur, amp, bus);
    else voicePiano(f, when, dur, amp, bus);
  }

  /* --------------------------- Transport ------------------------------- */
  function stopPlayback(fade) {
    if (!playing) return;
    const p = playing; playing = null;
    clearInterval(p.timer);
    if (ctx && p.bus) {
      const t = ctx.currentTime, fd = Math.max(0.05, fade == null ? 0.35 : fade);
      try { p.bus.gain.cancelScheduledValues(t); p.bus.gain.setValueAtTime(p.bus.gain.value, t); p.bus.gain.linearRampToValueAtTime(0.0001, t + fd); } catch (e) {}
      setTimeout(() => { try { p.bus.disconnect(); p.send.disconnect(); } catch (e) {} }, (fd + 0.25) * 1000);
    }
  }

  function startPlayback(key) {
    if (!ctx || !enabled || musicPaused) return;
    if (!MIDI_TRACKS[key]) return;
    if (playing && playing.key === key) return;
    stopPlayback(0.45);
    if (!parsed[key]) parsed[key] = parseSMF(MIDI_TRACKS[key].b64);
    const data = parsed[key];
    const loopDur = MIDI_TRACKS[key].duration || data.duration;
    const bus = ctx.createGain();
    bus.gain.setValueAtTime(0.0001, ctx.currentTime);
    bus.gain.linearRampToValueAtTime(0.92, ctx.currentTime + 1.1);
    bus.connect(musicIn);
    const send = ctx.createGain(); send.gain.value = 0.26;
    bus.connect(send); send.connect(reverb);
    const p = { key, bus, send, idx: 0, cycle: 0, start: ctx.currentTime + 0.12, timer: null };
    playing = p;
    const horizon = 0.32;
    const tick = () => {
      if (!ctx || playing !== p) return;
      const now = ctx.currentTime;
      let guard = 0;
      while (guard++ < 400) {
        if (p.idx >= data.notes.length) { p.idx = 0; p.cycle++; }
        const n = data.notes[p.idx];
        const when = p.start + p.cycle * loopDur + n.t;
        if (when > now + horizon) break;
        if (when > now - 0.08) scheduleVoice(n, Math.max(when, now + 0.012), bus);
        p.idx++;
      }
    };
    tick();
    p.timer = setInterval(tick, 55);
  }

  function unlock() {
    init();
    if (!ctx) return;
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    unlocked = true;
    if (enabled && !musicPaused && desired && (!playing || playing.key !== desired)) startPlayback(desired);
  }

  function setTrack(key) {
    desired = key;
    if (!ctx || !enabled || musicPaused) return;
    if (key !== "silence") startPlayback(key);
    else stopPlayback(0.4);
  }

  function stopAll() {
    stopPlayback(0.4);
  }

  function setEnabled(v) {
    enabled = !!v;
    if (!ctx) { if (enabled) unlock(); return; }
    const t = ctx.currentTime;
    try {
      master.gain.cancelScheduledValues(t);
      master.gain.setValueAtTime(master.gain.value, t);
      master.gain.linearRampToValueAtTime(enabled ? 0.82 : 0.0001, t + 0.15);
    } catch (e) {}
    if (enabled) {
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      if (!musicPaused && desired && desired !== "silence") startPlayback(desired);
    } else stopPlayback(0.2);
  }

  function setMusicPaused(v) {
    musicPaused = !!v;
    if (musicPaused) stopPlayback(0.3);
    else if (ctx && enabled && desired && desired !== "silence") startPlayback(desired);
  }

  function setVolume(v) {
    volume = clamp(Number(v) || 0, 0, 1);
    if (musicIn && ctx) {
      try { musicIn.gain.setTargetAtTime(volume, ctx.currentTime, 0.03); } catch (e) {}
    }
  }

  function downloadTrack(key) {
    if (!MIDI_TRACKS[key]) return;
    const bytes = b64ToBytes(MIDI_TRACKS[key].b64);
    const blob = new Blob([bytes], { type: "audio/midi" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "einstein1952-" + key + ".mid";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  /* -------------------------------- SFX -------------------------------- */
  function sfx(name) {
    if (!enabled) return;
    if (!ctx) { init(); if (!ctx) return; }
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    const t = ctx.currentTime + 0.005;
    const out = master;
    const blip = (f1, f2, dur, peak, type, delay) => {
      const when = t + (delay || 0);
      const o = ctx.createOscillator(); o.type = type || "triangle";
      o.frequency.setValueAtTime(f1, when); o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), when + dur);
      const g = envGain(when, 0.008, dur * 0.5, dur * 0.7, peak, out);
      o.connect(g); o.start(when); o.stop(when + dur * 1.6);
    };
    switch (name) {
      case "click": blip(620, 420, 0.06, 0.07, "triangle"); break;
      case "page": noiseSource(t, 0.2, "bandpass", 1800, 0.9, 0.055, out); noiseSource(t + 0.05, 0.16, "highpass", 3000, 0.6, 0.025, out); break;
      case "stamp":
        noiseSource(t, 0.11, "lowpass", 360, 0.7, 0.42, out);
        blip(92, 42, 0.16, 0.5, "sine");
        break;
      case "good":
        blip(587.33, 587.33, 0.1, 0.075, "triangle");
        blip(880, 880, 0.2, 0.085, "triangle", 0.1);
        break;
      case "bad":
        blip(196, 185, 0.16, 0.07, "square");
        blip(155.56, 130.81, 0.24, 0.06, "square", 0.14);
        break;
      case "chime":
        [880, 1318.5, 1760].forEach((f, i) => {
          const when = t + i * 0.075;
          const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f;
          const g = envGain(when, 0.008, 0.12, 0.9, 0.075, out);
          o.connect(g); o.start(when); o.stop(when + 1.2);
        });
        break;
      case "bell":
        [523.25, 784, 1046.5, 1568].forEach((f, i) => {
          const when = t + i * 0.012;
          const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f;
          const g = envGain(when, 0.006, 0.25, 1.6, 0.11 / (1 + i * 0.35), out);
          o.connect(g); o.start(when); o.stop(when + 2.2);
        });
        noiseSource(t, 0.06, "highpass", 3800, 0.5, 0.05, out);
        break;
      case "rewind":
        {
          const when = t;
          const o = ctx.createOscillator(); o.type = "sawtooth";
          o.frequency.setValueAtTime(180, when); o.frequency.exponentialRampToValueAtTime(1100, when + 0.32);
          const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 800; f.Q.value = 2;
          const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, when); g.gain.exponentialRampToValueAtTime(0.08, when + 0.1); g.gain.exponentialRampToValueAtTime(0.0001, when + 0.38);
          o.connect(f); f.connect(g); g.connect(out); o.start(when); o.stop(when + 0.42);
        }
        break;
      case "gloop":
        blip(140, 540, 0.22, 0.12, "sine");
        blip(520, 110, 0.3, 0.1, "sine", 0.22);
        break;
      default: blip(500, 380, 0.05, 0.05, "triangle");
    }
  }

  return {
    unlock, setTrack, stopAll, setEnabled, setMusicPaused, setVolume, sfx, downloadTrack,
    isEnabled: () => enabled,
    isMusicPaused: () => musicPaused,
    currentTrack: () => desired,
    isPlaying: () => !!playing,
    parseSMF
  };
})();
