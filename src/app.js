/* ==========================================================================
   THE SECOND PRESIDENT — engine, rendering and state
   ========================================================================== */
(function () {
  "use strict";

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const clamp = (n, a, b) => Math.max(a == null ? 0 : a, Math.min(b == null ? 100 : b, n));
  const pad2 = (n) => String(n).padStart(2, "0");
  const ordinal = (n) => n + (["th", "st", "nd", "rd"][n] || (n % 10 === 1 && n % 100 !== 11 ? "st" : n % 10 === 2 && n % 100 !== 12 ? "nd" : n % 10 === 3 && n % 100 !== 13 ? "rd" : "th"));

  const SAVE_KEY = "einstein1952_save_v1";
  const PREF_SOUND = "einstein1952_sound";
  const PREF_VOLUME = "einstein1952_vol";

  const SCENE_BY_ID = {};
  [...MAIN_FILES, ...KIBBUTZ_SCENES].forEach((s) => { SCENE_BY_ID[s.id] = s; });
  const SCENES = SCHEDULE.map((id) => SCENE_BY_ID[id]);
  const FACTS_BY_ID = {};
  MAIN_FILES.forEach((f) => { FACTS_BY_ID[f.fact.id] = f.fact; });
  KIBBUTZ_SCENES.forEach((k) => { FACTS_BY_ID[k.meeting.fact.id] = k.meeting.fact; });
  Object.keys(BONUS_FACTS).forEach((id) => { FACTS_BY_ID[id] = BONUS_FACTS[id]; });
  const TOTAL_FACTS = MAIN_FILES.length + KIBBUTZ_SCENES.length + BONUS_ORDER.length;

  const ui = {
    screen: "title",
    state: null,
    modal: null,
    decline: false,
    musicOpen: false,
    soundOn: true,
    vol: 0.72
  };

  const titleRoot = $("#title-root");
  const gameRoot = $("#game-root");
  const modalRoot = $("#modal-root");
  const musicRoot = $("#music-root");
  const toastRoot = $("#toast-root");

  /* ------------------------------ STATE ------------------------------ */
  function freshState() {
    return {
      v: 1,
      scene: 0,
      phase: "choice",
      stats: { heart: 68, state: 56, peace: 48, wonder: 62 },
      k: { table: 50, children: 52, solidarity: 55, gate: 42 },
      rewinds: 1,
      reframed: false,
      choice: null,
      history: [],
      unlocked: [],
      snapshot: null,
      lastDeltas: null,
      collapsed: null,
      visited: [],
      hotspot: null,
      bonusStage: null,
      bonusChoice: null,
      labChoice: null,
      tentacle: null,
      quiz: { i: 0, score: 0, picked: null, answered: false },
      quizDone: false,
      startedAt: Date.now(),
      lastPlayed: Date.now()
    };
  }

  function normalizeState(s) {
    const f = freshState();
    if (!s || typeof s !== "object") return f;
    const out = Object.assign({}, f, s);
    out.stats = Object.assign({}, f.stats, s.stats || {});
    out.k = Object.assign({}, f.k, s.k || {});
    out.quiz = Object.assign({}, f.quiz, s.quiz || {});
    MAIN_KEYS.forEach((key) => { out.stats[key] = clamp(Number(out.stats[key]) || 0); });
    K_KEYS.forEach((key) => { out.k[key] = clamp(Number(out.k[key]) || 0); });
    out.history = Array.isArray(s.history) ? s.history : [];
    out.unlocked = Array.isArray(s.unlocked) ? s.unlocked.filter((id) => FACTS_BY_ID[id]) : [];
    out.visited = Array.isArray(s.visited) ? s.visited : [];
    out.scene = Math.max(0, Math.min(SCENES.length, Number(s.scene) || 0));
    out.rewinds = Math.max(0, Number.isFinite(s.rewinds) ? s.rewinds : 1);
    return out;
  }

  function readSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return null;
      const s = JSON.parse(raw);
      if (!s || s.v !== 1) return null;
      return s;
    } catch (e) { return null; }
  }

  function saveState() {
    if (!ui.state) return;
    ui.state.lastPlayed = Date.now();
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(ui.state)); } catch (e) { /* private mode, etc. */ }
  }

  function clampStats(o) {
    const out = {};
    Object.keys(o).forEach((k) => { out[k] = clamp(o[k]); });
    return out;
  }

  /* --------------------------- AUDIO / MUSIC -------------------------- */
  function ensureAudio() { MidiAudio.unlock(); }

  function syncMusic() {
    let key = "title";
    if (ui.screen === "game" && ui.state) key = musicForState();
    MidiAudio.setTrack(key);
  }

  function musicForState() {
    const st = ui.state;
    if (!st) return "title";
    if (st.scene >= SCENES.length) return "finale";
    const sc = SCENES[st.scene];
    if (sc.kind === "kibbutz") return "kibbutz";
    if (sc.id === "f12" && st.phase === "outcome") return "finale";
    return "desk";
  }

  function toggleSound() {
    ui.soundOn = !ui.soundOn;
    try { localStorage.setItem(PREF_SOUND, ui.soundOn ? "1" : "0"); } catch (e) {}
    MidiAudio.setEnabled(ui.soundOn);
    if (ui.soundOn) { MidiAudio.unlock(); MidiAudio.sfx("click"); }
    if (ui.screen === "title") renderTitleRoot(); else renderGameRoot({ keepScroll: true });
    renderMusic();
  }

  function setMusicPaused(v) {
    MidiAudio.setMusicPaused(v);
    renderMusic();
    if (!v) MidiAudio.sfx("click");
  }

  /* ------------------------------ HELPERS ----------------------------- */
  function factLabel(k) {
    return (META[k] && META[k].label) || (KMETA[k] && KMETA[k].label) || String(k).toUpperCase();
  }

  function fxPreview(fx) {
    if (!fx) return "";
    return Object.keys(fx).filter((k) => fx[k]).map((k) => {
      const v = fx[k], a = Math.abs(v);
      const arr = v > 0 ? (a >= 5 ? "▲▲" : "▲") : (a >= 5 ? "▼▼" : "▼");
      return `<span class="fx-chip ${v > 0 ? "up" : "dn"} fx-${k}">${factLabel(k)} ${arr}</span>`;
    }).join("");
  }

  function fxDeltas(deltas) {
    const d = deltas || {};
    return Object.keys(d).filter((k) => d[k]).map((k) => {
      const v = d[k];
      return `<span class="fx-chip delta ${v > 0 ? "up" : "dn"} fx-${k}">${factLabel(k)} ${v > 0 ? "+" : ""}${v}</span>`;
    }).join("");
  }

  function applyFx(fx) {
    const st = ui.state;
    const before = {};
    [...MAIN_KEYS, ...K_KEYS].forEach((k) => { before[k] = (k in st.stats) ? st.stats[k] : st.k[k]; });
    Object.keys(fx || {}).forEach((key) => {
      if (key in st.stats) st.stats[key] = clamp(st.stats[key] + fx[key]);
      else if (key in st.k) st.k[key] = clamp(st.k[key] + fx[key]);
    });
    const actual = {};
    [...MAIN_KEYS, ...K_KEYS].forEach((k) => {
      const after = (k in st.stats) ? st.stats[k] : st.k[k];
      if (after !== before[k]) actual[k] = after - before[k];
    });
    st.lastDeltas = actual;
    if (!st.collapsed) {
      const dead = MAIN_KEYS.find((k) => st.stats[k] <= 0);
      if (dead) st.collapsed = dead;
    }
    return actual;
  }

  function unlockFact(id) {
    const st = ui.state;
    if (!st || !FACTS_BY_ID[id]) return false;
    if (st.unlocked.indexOf(id) === -1) { st.unlocked.push(id); return true; }
    return false;
  }

  function advisorQuip(key, deltas) {
    const a = ADVISORS[key] || ADVISORS.helen;
    const d = deltas || {};
    let score = 0, pos = 0, neg = 0;
    a.focus.forEach((k) => { const v = d[k] || 0; score += v; if (v > 0) pos++; if (v < 0) neg++; });
    let mood = "mixed";
    if (score >= 3 && neg <= pos) mood = "good";
    else if (score <= -3) mood = "bad";
    else if (pos === 0 && neg === 0) mood = (score > 0 ? "good" : score < 0 ? "bad" : "mixed");
    const lines = a[mood] || a.mixed;
    const idx = (ui.state.history.length + ui.state.scene + key.charCodeAt(0)) % lines.length;
    return { mood, text: lines[idx] };
  }

  function advisorShortName(key) {
    const map = { ben: "Ben-Gurion", golda: "Meir", dayan: "Dayan", helen: "Dukas" };
    return map[key] || ADVISORS[key].name;
  }

  function currentScene() { return SCENES[ui.state.scene] || null; }

  function activeAdvisorKey() {
    const st = ui.state;
    if (!st || st.scene >= SCENES.length) return null;
    const sc = currentScene();
    if (sc.kind === "file" && (st.phase === "choice" || st.phase === "outcome")) return sc.advisor;
    if (sc.kind === "kibbutz" && (st.phase === "meeting" || st.phase === "outcome")) return sc.meeting.advisor;
    return null;
  }

  function quizSeal(score, done) {
    if (!done) return { short: "UNEXAMINED", title: "No viva was held", line: "The term ended before the examination." };
    if (score >= QUIZ.length) return { short: "HISTORIAN LAUREATE", title: "Historian Laureate", line: "A perfect paper. You actually read the Archive." };
    if (score >= 8) return { short: "HISTORIAN’S SEAL", title: "Historian’s Seal", line: "A strong paper. The record is safe in your hands." };
    if (score >= 6) return { short: "KEEPER OF THE RECORD", title: "Keeper of the Record", line: "A creditable paper. A few dates got away." };
    return { short: "STUDENT OF THE ALTERNATE", title: "Student of the Alternate", line: "A bold paper. The Archive is open for revision." };
  }

  function selectEnding(st) {
    if (st.collapsed) return ENDINGS["collapse_" + st.collapsed] || ENDINGS.caretaker;
    const s = st.stats, k = st.k;
    const allK = K_KEYS.every((key) => k[key] >= 55);
    const avgK = K_KEYS.reduce((a, key) => a + k[key], 0) / K_KEYS.length;
    const viva = st.quizDone ? st.quiz.score : 0;
    if (MAIN_KEYS.every((key) => s[key] >= 60) && allK && viva >= 8) return ENDINGS.unified;
    if (s.peace >= 80) return ENDINGS.peacemaker;
    if (s.wonder >= 80) return ENDINGS.prophet;
    if (s.state >= 72 && s.peace >= 60) return ENDINGS.president;
    if (avgK >= 68) return ENDINGS.kibbutznik;
    if (s.heart >= 65 && avgK >= 55) return ENDINGS.gooddoctor;
    return ENDINGS.caretaker;
  }

  function kibbutzEpilogue(st) {
    const vals = K_KEYS.map((k) => ({ k, v: st.k[k] }));
    const avg = vals.reduce((a, b) => a + b.v, 0) / vals.length;
    const low = vals.slice().sort((a, b) => a.v - b.v)[0];
    const visitedAny = st.history.some((h) => (SCENE_BY_ID[h.s] || {}).kind === "kibbutz");
    if (!visitedAny) return "Tel Or goes on with its fences, its question box and its chickens. The President never managed to visit. The fish pond does not notice.";
    if (vals.every((x) => x.v >= 65)) return "Tel Or enters the 1960s as one of the Galilee’s most unusual kibbutzim: its clinic is real, its question box is noisy, its table seats every kind of Sabbath, and its gate opens both ways. Visitors are told that the fish pond was designed by a President. It was not. He merely fell into it once, while thinking.";
    if (low.v < 45) {
      if (low.k === "table") return "Tel Or ends the decade tired and underfed. The dining hall is quiet; the old-timers eat at home. The arguments that once filled the yard have moved into small kitchens, where nobody has to share the soup.";
      if (low.k === "children") return "Tel Or’s children drift to the regional school and then to the city. The children’s house becomes a store-room for grain and old flags. The question box is still on the wall, empty.";
      if (low.k === "solidarity") return "Tel Or’s general meetings grow shorter and angrier. Members speak of “my plot” and “your fence.” The dining hall still serves lunch, but people stop lingering over it.";
      return "Tel Or’s gate stays shut. The village well is still low, and the two communities share only the road and the weather. The trefoil on the lab door fades in the sun.";
    }
    if (avg >= 65) return "Tel Or ends the decade with its fences mended and its arguments loud. The clinic has a second nurse, the children have a question box, and the kitchen has at least two recipes for fish. It is not utopia. It is a going concern — which, for a kibbutz, is a kind of miracle.";
    return "Tel Or survives the decade with its fences mended and its arguments loud. Some things worked; some are still being argued over in the dining hall. The fish pond is full, the question box is refilled weekly, and nobody has yet painted a President’s portrait on the water tower.";
  }

  /* ----------------------------- TOASTS ------------------------------- */
  let toastTimer = null;
  function showToast(text, kind) {
    toastRoot.innerHTML = `<div class="toast ${kind || ""}">${text}</div>`;
    toastRoot.firstElementChild.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { const el = toastRoot.firstElementChild; if (el) el.classList.remove("show"); }, 3400);
  }

  /* =============================== TITLE =============================== */
  const TICKER = [
    "EINSTEIN ACCEPTS PRESIDENCY",
    "“I AM DEEPLY MOVED,” SAYS PHYSICIST, “AND DEEPLY SURPRISED”",
    "KNESSET TO VOTE",
    "BEN-GURION: “WE ARE IN TROUBLE”",
    "KIBBUTZ TEL OR BUILDS CHICKEN COOP WITH A TREFOIL ON THE DOOR",
    "TREFOIL HAS EXISTED SINCE 1946",
    "PURPLE TENTACLE SPOTTED NEAR OUTHOUSE, 1993",
    "21 TRUE-HISTORY CARDS INSIDE",
    "MIDI SCORE: FOUR ORIGINAL TRACKS"
  ];

  function titleSaveLabel(save) {
    if (!save) return "";
    if (save.phase === "verdict") return "The term is complete";
    if (save.scene >= SCENES.length) return "The Open-Book Viva";
    const sc = SCENES[save.scene];
    if (!sc) return "The term is complete";
    if (sc.kind === "kibbutz") return "Sabbath " + sc.visitNo + " at Tel Or";
    return "File " + pad2(sc.fileNo) + " of 12";
  }

  function renderTitleRoot() {
    const save = readSave();
    let primaryLabel = "TAKE THE OATH", primaryAction = "new-term";
    if (save) {
      if (save.phase === "verdict") { primaryLabel = "READ THE VERDICT"; }
      else if (save.scene >= SCENES.length) { primaryLabel = "CONTINUE THE VIVA"; }
      else { primaryLabel = "CONTINUE THE TERM"; }
      primaryAction = "continue-save";
    }
    const tick = TICKER.map((t) => `<span class="tick-item">${t}</span><span class="tick-star">✦</span>`).join("");
    const savedLine = save
      ? `Saved term: <b>${titleSaveLabel(save)}</b> · Archive <b>${(save.unlocked || []).length}/${TOTAL_FACTS}</b>. <button class="link-btn" data-action="archive">Read the archive</button>`
      : `More than 22,000 words of alternate history, true facts and one chicken coop — comfortably an evening’s play (about 1–2 hours), all in one HTML file. Autosaves between chapters.`;

    titleRoot.innerHTML = `
      <div class="title-screen">
        <header class="masthead">
          <div class="mast-left"><span>VOL. I · NO. 2</span><span>REHOVOT · 1952</span></div>
          <div class="mast-title">THE SECOND PRESIDENT</div>
          <div class="mast-right">
            <span class="mast-price">PRICE: ONE TRUE FACT</span>
            <button class="mast-link" data-action="music" title="Open the MIDI player">${icon("music")} MIDI</button>
            <button class="mast-link" data-action="sound" title="Toggle all sound">${icon(ui.soundOn ? "volume" : "mute")} SOUND ${ui.soundOn ? "ON" : "OFF"}</button>
          </div>
        </header>

        <main class="title-grid">
          <div class="title-copy">
            <div class="kicker-row">
              <span class="kicker-tag red">AN ALTERNATE HISTORY</span>
              <span class="kicker-tag">THE HTML GAME</span>
              <span class="kicker-tag outline">${icon("trefoil")} 1946 → 1993</span>
            </div>
            <h1 class="title-logo"><span class="tl-einstein">EINSTEIN</span><span class="tl-year">1952</span></h1>
            <p class="title-tagline">The Second President</p>
            <p class="title-lede">Chaim Weizmann is dead. David Ben-Gurion has sent the letter to Princeton. This time, the answer is <em>yes</em>.</p>
            <p class="title-body">A physically improbable presidency in twelve state files and seven Sabbaths at Kibbutz Tel Or — thirty field notes, a chicken coop with a trefoil on its door, and an evening meeting each time the bell rings. Answer the letters. Keep your heart beating. Change the frame of reference. Learn what really happened. Meet the chickens.</p>
            <div class="feature-chips">
              <span>19 chapters</span><span>7 kibbutz Sabbaths</span><span>30 field notes</span><span>21 true-history cards</span><span>4 original MIDI tracks</span><span>1 tentacle (1993)</span>
            </div>
            <div class="title-actions">
              <button class="btn btn-primary btn-big" data-action="${primaryAction}">${primaryLabel} ${icon("arrow")}</button>
              ${save ? `<button class="btn btn-ghost btn-big" data-action="new-term">NEW TERM</button>` : ""}
              <button class="btn btn-ghost btn-big" data-action="help">${icon("info")} HOW TO PLAY</button>
            </div>
            <p class="save-note">${savedLine}</p>
          </div>

          <div class="title-art">
            <div class="poster-frame">
              ${EINSTEIN_POSTER}
              <div class="poster-stamp"><span>ALTERNATE</span><strong>HISTORY</strong><span>1952</span></div>
            </div>
            <div class="poster-caption">
              <span>FIG. 1 — THE PRESIDENT, UNLIKELY.</span>
              <span>Ink, halftone and wishful thinking.</span>
            </div>
          </div>
        </main>

        <div class="ticker" aria-hidden="true"><div class="ticker-track">${tick}${tick}</div></div>

        <footer class="title-foot">
          <span>An alternate-history game · dialogue imagined, history sourced in the Archive</span>
          <span>${icon("trefoil")} The trefoil has existed since 1946. The tentacle is from 1993. Keep up.</span>
        </footer>
      </div>`;
  }

  /* ============================== GAME UI ============================== */
  function statCell(key, val) {
    const m = META[key];
    return `<div class="stat ${val <= 15 ? "critical" : ""}" title="${m.desc}">
      <div class="stat-head"><span class="stat-name">${icon(m.icon)} ${m.label}</span><b class="stat-val">${val}</b></div>
      <div class="stat-track"><i style="width:${val}%;background:var(--c-${key})"></i></div>
    </div>`;
  }

  function renderHeader() {
    const st = ui.state;
    let progLabel, dateLabel;
    if (st.scene >= SCENES.length) {
      progLabel = st.phase === "quiz" ? "THE OPEN-BOOK VIVA" : "THE VERDICT";
      dateLabel = "NOVEMBER 1957 · AFTER THE TERM";
    } else {
      const sc = currentScene();
      progLabel = sc.kind === "file" ? `FILE ${pad2(sc.fileNo)} / 12` : `SABBATH ${sc.visitNo} / 7 · KIBBUTZ TEL OR`;
      dateLabel = `${sc.act} · ${sc.dateline}`;
    }
    const ticks = SCENES.map((s, i) => {
      const cls = [s.kind, i < st.scene ? "done" : i === st.scene && st.scene < SCENES.length ? "now" : ""].join(" ");
      return `<span class="ptick ${cls}" title="${s.kind === "file" ? "File " + pad2(s.fileNo) + ": " + s.title : "Sabbath " + s.visitNo + ": " + s.title}"></span>`;
    }).join("");
    return `<header class="topbar">
        <div class="brand">
          <div class="brand-seal" aria-hidden="true">${icon("trefoil")}</div>
          <div>
            <div class="brand-title">THE SECOND PRESIDENT</div>
            <div class="brand-sub">OFFICE OF ALBERT EINSTEIN · REHOVOT</div>
          </div>
        </div>
        <div class="progress">
          <div class="progress-top"><span class="progress-label">${progLabel}</span><span class="progress-date">${dateLabel}</span></div>
          <div class="progress-track" aria-hidden="true">${ticks}</div>
        </div>
        <div class="top-actions">
          <button class="chip-btn" data-action="archive" title="Open the true-history archive">${icon("book")} <span>ARCHIVE</span> <b>${st.unlocked.length}/${TOTAL_FACTS}</b></button>
          <button class="chip-btn" data-action="music" title="MIDI soundtrack">${icon("music")} <span>MIDI</span></button>
          <button class="chip-btn ${ui.soundOn ? "" : "off"}" data-action="sound" title="Toggle all sound">${icon(ui.soundOn ? "volume" : "mute")} <span>${ui.soundOn ? "SOUND ON" : "SOUND OFF"}</span></button>
          <button class="chip-btn" data-action="help" title="How to play">?</button>
          <button class="chip-btn danger" data-action="restart-ask" title="Start a new term">↺</button>
        </div>
      </header>
      <div class="statbar">
        ${MAIN_KEYS.map((k) => statCell(k, st.stats[k])).join("")}
        <div class="rewind-pill ${st.rewinds ? "" : "spent"}" title="The Relativity Clause lets you rewind one decision, once per term.">${icon("rewind")} RELATIVITY CLAUSE <b>${st.rewinds ? "×" + st.rewinds : "USED"}</b></div>
      </div>`;
  }

  function renderLeft() {
    const st = ui.state;
    const visits = st.history.filter((h) => (SCENE_BY_ID[h.s] || {}).kind === "kibbutz").length;
    const kbars = K_KEYS.map((k) => `<div class="kbar" title="${KMETA[k].desc}">
        <div class="kbar-head"><span>${icon(KMETA[k].icon)} ${KMETA[k].label}</span><b>${st.k[k]}</b></div>
        <div class="kbar-track"><i style="width:${st.k[k]}%;background:var(--c-${k})"></i></div>
      </div>`).join("");
    const recent = st.history.slice(-5).reverse();
    const histHtml = recent.length ? recent.map((h) => {
      const sc = SCENE_BY_ID[h.s];
      if (!sc) return "";
      const opt = (sc.kind === "file" ? sc.options : sc.meeting.options).find((o) => o.id === h.c);
      return `<li><span class="hist-tag">${sc.kind === "file" ? "FILE " + pad2(sc.fileNo) : "TEL OR " + sc.visitNo}</span><span class="hist-title">${opt ? opt.title : ""}</span></li>`;
    }).join("") : `<li class="empty">No decisions filed yet. The desk is very tidy.</li>`;

    return `
      <div class="panel">
        <h3>${icon("wonder")} THE FIELD</h3>
        <div class="radar-wrap">${radarSVG(st.stats)}</div>
        <p class="panel-note">Four dimensions, one presidency. If any one reaches zero, the term ends.</p>
      </div>
      <div class="panel kpanel">
        <h3>${icon("tree")} KIBBUTZ TEL OR</h3>
        ${kbars}
        <p class="panel-note">${visits ? `Sabbaths kept: ${visits} of 7. The Galilee is keeping count.` : "Seven Sabbaths await in the Galilee. Bring work clothes."}</p>
      </div>
      <div class="panel">
        <h3>${icon("rewind")} THE RED THREAD</h3>
        <ul class="hist-list">${histHtml}</ul>
      </div>`;
  }

  function renderRight() {
    const active = activeAdvisorKey();
    const st = ui.state;
    const sc = currentScene();
    let adviceText = null, isQuip = false;
    if (active && sc) {
      if (sc.kind === "file" && st.phase === "choice") adviceText = sc.advice;
      else if (sc.kind === "kibbutz" && st.phase === "meeting") adviceText = sc.meeting.advice;
      else if (st.phase === "outcome") { adviceText = advisorQuip(active, st.lastDeltas || {}).text; isQuip = true; }
    }
    const cards = Object.keys(ADVISORS).map((key) => {
      const a = ADVISORS[key];
      const on = key === active;
      return `<div class="advisor ${on ? "active" : ""}">
          <div class="advisor-head">
            <div class="advisor-pic">${portraitSVG(key)}</div>
            <div class="advisor-id"><div class="advisor-name">${a.name}</div><div class="advisor-role">${a.role} · <em>${a.epithet}</em></div></div>
            ${on ? `<span class="adv-dot" title="Currently speaking"></span>` : ""}
          </div>
          ${on && adviceText ? `<div class="advice"><span class="advice-mark">“</span>${adviceText}<span class="advice-by">— ${advisorShortName(key)}${isQuip ? " · after your decision" : ""}</span></div>` : ""}
        </div>`;
    }).join("");
    return `
      <div class="panel advisors-panel ${active ? "has-active" : "no-active"}">
        <h3>${icon("state")} AT THE TABLE</h3>
        <div class="advisors">${cards}</div>
        ${active ? "" : `<p class="panel-note">The advisers are in Jerusalem. The members of Tel Or are in the yard, and they have opinions of their own.</p>`}
      </div>
      <div class="panel quote-panel">
        <p>“God does not play dice. The President plays politics.”</p>
        <span>— campaign slogan, unauthorized</span>
      </div>`;
  }

  function renderFactCard(fact, opts) {
    const o = opts || {};
    const unlocked = ui.state && ui.state.unlocked.indexOf(fact.id) !== -1;
    const label = o.outcome ? (unlocked ? "FILED IN YOUR ARCHIVE" : "TRUE HISTORY") : (unlocked ? "IN YOUR ARCHIVE" : "TRUE-HISTORY CARD · FILED WHEN YOU DECIDE");
    return `<div class="fact-card ${unlocked ? "unlocked" : ""} ${o.extraClass || ""}">
        <div class="fact-head"><span class="fact-tag">${icon("book")} ${fact.tag}</span><span class="fact-num">${label}</span></div>
        <div class="fact-title">${fact.title}</div>
        <p>${fact.body}</p>
        <div class="sources">${(fact.sources || []).map((s) => `<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.label} ↗</a>`).join("")}</div>
      </div>`;
  }

  function renderDossier(ev, type, kscene) {
    const st = ui.state;
    const isMeeting = type === "meeting";
    const headNo = isMeeting ? `KIBBUTZ TEL OR · EVENING MEETING · ${pad2(kscene.visitNo)} / 07` : `PRESIDENTIAL BRIEF · No. ${pad2(ev.fileNo)} / 12`;
    const opts = ev.options.filter((o, i) => st.reframed || i < 3);
    const optsHtml = opts.map((o, i) => {
      const letter = ["A", "B", "C", "D"][i] || "?";
      return `<button class="option ${o.frame === 2 ? "second-frame" : ""}" data-action="choose" data-id="${o.id}" data-option-index="${i}">
          <span class="opt-letter">${letter}</span>
          <span class="opt-body">
            <span class="opt-top"><span class="opt-kind">${o.kind}</span>${o.frame === 2 ? `<span class="frame-tag">${icon("rewind")} FRAME 2</span>` : ""}<span class="opt-key">${i + 1}</span></span>
            <span class="opt-title">${o.title}</span>
            <span class="opt-text">${o.text}</span>
            <span class="fx-preview">${fxPreview(o.fx)}</span>
          </span>
        </button>`;
    }).join("");

    return `<article class="dossier ${isMeeting ? "meeting-dossier" : ""}">
        <div class="dossier-topline"><span class="file-no">${headNo}</span><span class="dossier-date">${ev.dateline}</span></div>
        ${isMeeting ? `<div class="kibbutz-ribbon">${icon("bell")} ${ev.kicker} · THE WHOLE KIBBUTZ IS IN THE DINING HALL</div>` : `<div class="act-ribbon">${icon("trefoil")} ${kscene ? "" : ""}${ev.act || ""}</div>`}
        <h2 class="dossier-title">${ev.title}</h2>
        ${ev.deck ? `<p class="deck">${ev.deck}</p>` : ""}
        <div class="body">${ev.body.map((p) => `<p>${p}</p>`).join("")}</div>
        ${renderFactCard(ev.fact, { extraClass: "pre" })}
        ${st.reframed
          ? `<div class="reframe-box"><div class="reframe-head">${icon("rewind")} SECOND FRAME OF REFERENCE <span>${ev.reframe.attribution}</span></div><p>${ev.reframe.text}</p></div>`
          : `<button class="reframe-btn" data-action="reframe"><span class="reframe-ico">${icon("rewind")}</span><span><b>CHANGE THE FRAME OF REFERENCE</b><small>Read the same file from another angle. A fourth response will appear.</small></span></button>`}
        <div class="options">${optsHtml}</div>
        <p class="options-note">${icon("info")} Arrows show the direction of an effect, not its size. Exact changes are filed after you decide. ${st.reframed ? "Frame 2 is open." : "You may reframe once before choosing."}</p>
      </article>`;
  }

  function renderOutcome(ev, choice, type, kscene) {
    if (!choice) return "";
    const st = ui.state;
    const isMeeting = type === "meeting";
    const quip = advisorQuip(ev.advisor, st.lastDeltas || {});
    const collapsed = st.collapsed;
    let nextLabel;
    if (collapsed) nextLabel = "FACE THE VERDICT";
    else if (isMeeting) nextLabel = "BACK TO THE DESK";
    else if (kscene && kscene.id === "f12") nextLabel = "THE OPEN-BOOK VIVA";
    else if (ev.id === "f12") nextLabel = "THE OPEN-BOOK VIVA";
    else nextLabel = "NEXT FILE";
    const collapseCopy = collapsed ? {
      heart: "Your heart has given out. The term cannot continue.",
      state: "The government has lost all confidence in the President. The term cannot continue.",
      peace: "The border has collapsed into war. The presidency is consumed by it.",
      wonder: "The presidency has become a decoration. There is nothing left to say."
    }[collapsed] : "";
    const headNo = isMeeting ? `KIBBUTZ TEL OR · EVENING MEETING · ${pad2(kscene.visitNo)} / 07` : `PRESIDENTIAL BRIEF · No. ${pad2(ev.fileNo)} / 12`;
    const stamp = `<div class="stamp" aria-hidden="true"><span>DECISION</span><strong>FILED</strong><span>${isMeeting ? "TEL OR" : "REHOVOT"}</span></div>`;

    return `<article class="dossier outcome">
        ${stamp}
        <div class="dossier-topline"><span class="file-no">${headNo} · OUTCOME</span><span class="dossier-date">${ev.dateline}</span></div>
        <div class="chosen-block">
          <span class="chosen-kind">${choice.kind || "DECISION"}</span>
          <h2 class="chosen-title">${choice.title}</h2>
        </div>
        <div class="body outcome-body">${choice.outcome.map((p) => `<p>${p}</p>`).join("")}</div>
        ${collapsed ? `<div class="alert-card danger"><b>${icon("heart")} THE TERM IS ENDING.</b> ${collapseCopy}${st.rewinds ? " You may still use the Relativity Clause to rewind this decision." : ""}</div>` : ""}
        <div class="outcome-block">
          <div class="block-label">WHAT MOVED</div>
          <div class="fx-deltas">${fxDeltas(st.lastDeltas) || `<span class="muted">Nothing measurable moved.</span>`}</div>
        </div>
        <div class="quip">
          <div class="quip-pic">${portraitSVG(ev.advisor)}</div>
          <div><div class="quip-label">${ADVISORS[ev.advisor].name} · ${ADVISORS[ev.advisor].role}${quip.mood === "bad" ? " · displeased" : quip.mood === "good" ? " · pleased" : " · reserving judgement"}</div><p>“${quip.text}”</p></div>
        </div>
        <div class="newspaper">
          <div class="news-kicker">THE MORNING PAPERS · ALTERNATE-HISTORY EDITION</div>
          <div class="news-headline">${choice.headline || "DECISION FILED IN JERUSALEM"}</div>
        </div>
        ${renderFactCard(ev.fact, { outcome: true, extraClass: "after" })}
        <div class="outcome-actions">
          ${st.rewinds > 0 && st.snapshot ? `<button class="btn btn-ghost rewind-btn" data-action="rewind" title="Return to the moment before this decision. Once per term.">${icon("rewind")} REWIND THIS FRAME <span class="pill">${st.rewinds} LEFT</span></button>` : ""}
          <button class="btn btn-primary btn-big" data-action="next" data-keynext="1">${nextLabel} ${icon("arrow")}</button>
        </div>
      </article>`;
  }

  function renderHub(sc) {
    const st = ui.state;
    const visited = st.visited || [];
    const normals = sc.hotspots.filter((h) => !h.free);
    const bonus = sc.hotspots.filter((h) => h.free);
    const done = normals.filter((h) => visited.indexOf(h.id) !== -1).length;
    const ready = done >= 2;
    const markers = sc.hotspots.map((h) => {
      const vis = visited.indexOf(h.id) !== -1;
      const blocked = !h.free && !vis && done >= 2;
      const cls = ["hotspot", h.free ? "bonus" : "", vis ? "visited" : "", blocked ? "blocked" : "", (h.edge || h.x > 86) ? "edge" : ""].join(" ");
      const stateBit = h.free ? `<em class="bonus-tag">BONUS</em>` : `<em class="hs-check">${vis ? "✓" : ""}</em>`;
      return `<button class="${cls}" style="left:${h.x}%;top:${h.y}%" data-action="hotspot" data-id="${h.id}" ${blocked || vis ? "disabled" : ""} aria-label="${h.label}${h.free ? " (bonus stop)" : ""}${vis ? " — visited" : ""}">${icon(h.icon)}<span>${h.label}</span>${stateBit}</button>`;
    }).join("");
    const bonusDone = bonus.filter((h) => visited.indexOf(h.id) !== -1).length;
    const bellLabel = ready ? "RING THE EVENING BELL" : `VISIT ${2 - done} MORE PLACE${(2 - done) === 1 ? "" : "S"}`;

    return `<div class="chapter-head">
        <div class="chapter-line"><span class="kicker-chip">SABBATH ${sc.visitNo} OF 7 · KIBBUTZ TEL OR</span><span class="chapter-title">${sc.title}</span></div>
        <div class="visit-hint">${icon("info")} Explore <b>two</b> places from the yard, then ring the bell for the evening meeting.${bonus.length ? " The glowing <b>BONUS</b> pins are extra; they do not count toward your two." : ""}</div>
      </div>
      <div class="comic">
        <div class="panorama">
          ${kibbutzPanorama(sc, sc.id === "k4")}
          <div class="caption cap-tl">${sc.caption1}</div>
          <div class="caption cap-br">${sc.caption2}</div>
          <div class="hotspot-layer">${markers}</div>
          <div class="comic-badge">${icon("trefoil")} TEL OR · ${sc.visitNo}/7</div>
          <div class="scan-lines" aria-hidden="true"></div>
        </div>
        <div class="comic-bar">
          <div class="visit-pips">
            <span class="vlabel">PLACES VISITED</span>
            <span class="vpipe ${done >= 1 ? "on" : ""}"></span><span class="vpipe ${done >= 2 ? "on" : ""}"></span><b>${done}/2</b>
            ${bonus.length ? `<span class="bonus-count">${icon("trefoil")} bonus ${bonusDone}/${bonus.length}</span>` : ""}
          </div>
          <button class="btn btn-amber bell-btn" data-action="ring-bell" ${ready ? "" : "disabled"} data-keynext="${ready ? "1" : ""}">${icon("bell")} ${bellLabel}</button>
        </div>
        <p class="comic-footnote">${icon("info")} <b>Beneath a Galilee Sky.</b> A deliberate splash of comic-book ink and rust: thick outlines, bad weather, a small orange sun, power lines, and a chicken coop with a trefoil on the door. The history inside is real; the chickens are fictional.</p>
      </div>`;
  }

  function renderHotspot(sc) {
    const st = ui.state;
    const h = sc.hotspots.find((x) => x.id === st.hotspot);
    if (!h) return renderHub(sc);
    const collapsed = st.collapsed;
    return `<div class="chapter-head">
        <div class="chapter-line"><span class="kicker-chip">FIELD NOTE · ${h.label}</span><span class="chapter-title">${h.title}</span></div>
      </div>
      <div class="comic-panel vcomic">
        <div class="caption cap-inline">${sc.caption1} — ${h.label}</div>
        <div class="vcomic-grid">
          <div class="vcomic-art">
            <span class="art-halftone" aria-hidden="true"></span>
            ${icon(h.icon, "big-ico")}
            <small>TEL OR · ${sc.visitNo}/7</small>
          </div>
          <div class="vcomic-text">
            <div class="field-kicker">FIELD NOTE · SABBATH ${sc.visitNo} · ${h.label}</div>
            <h2>${h.title}</h2>
            ${h.body.map((p) => `<p>${p}</p>`).join("")}
            <div class="fx-deltas">${fxDeltas(st.lastDeltas) || `<span class="muted">Nothing measurable moved.</span>`}</div>
            ${collapsed ? `<div class="alert-card danger"><b>${icon("heart")} THE TERM IS ENDING.</b> This visit has pushed one of your dimensions to zero. There is no rewinding a field note — face the verdict.</div>` : ""}
            <button class="btn btn-amber" data-action="hotspot-next" data-keynext="1">${collapsed ? "FACE THE VERDICT" : "BACK TO THE YARD"} ${icon("arrow")}</button>
          </div>
        </div>
        <p class="comic-footnote">${icon("info")} Field notes do not count as decisions and cannot be rewound. They do feed the two of you: the President and the kibbutz.</p>
      </div>`;
  }

  function renderBonus(sc) {
    const st = ui.state;
    const h = sc.hotspots.find((x) => x.id === st.hotspot);
    if (!h || !h.options) return renderHub(sc);
    const isTentacle = h.special === "tentacle";
    const art = isTentacle
      ? `<div class="tentacle-wrap">${TENTACLE_ART}<div class="adv-verbs"><span>PUSH</span><span>PULL</span><span>TALK TO</span><span>USE</span><span>GIVE</span><span class="verb-note">a 1993 interface, in 1954</span></div></div>`
      : `<div class="lab-art"><span class="art-halftone" aria-hidden="true"></span>${icon("flask", "big-ico")}${icon("trefoil", "big-trefoil")}<small>THE OLD CHICKEN COOP · EST. 1954 · POULTRY DEPT.</small></div>`;
    const captions = h.caption.map((c) => `<div class="caption inline-cap">${c}</div>`).join("");

    if (st.bonusStage === "outcome") {
      const opt = h.options.find((o) => o.id === st.bonusChoice);
      if (!opt) return renderHub(sc);
      const fact = FACTS_BY_ID[h.special === "lab" ? "lab" : "trefoil"];
      return `<div class="chapter-head">
          <div class="chapter-line"><span class="kicker-chip">${isTentacle ? "BONUS INTERLUDE · 1993" : "BONUS FACT · THE CHICKEN COOP"}</span><span class="chapter-title">${h.title}</span></div>
        </div>
        <div class="comic-panel bonus-panel ${isTentacle ? "tentacle-panel" : "lab-panel"}">
          <div class="bonus-art-col">${art}</div>
          <div class="bonus-text-col">
            <div class="field-kicker">${isTentacle ? "A CAMEO FROM THE WRONG DECADE" : "BONUS FIELD NOTE · DOES NOT COUNT TOWARD YOUR TWO"}</div>
            <h2>${opt.title}</h2>
            ${opt.outcome.map((p) => `<p>${p}</p>`).join("")}
            <div class="fx-deltas">${fxDeltas(st.lastDeltas)}</div>
            <div class="bonus-fact-note">${icon("book")} <b>Bonus fact added to your Archive:</b> ${fact.title}</div>
            <button class="btn btn-amber" data-action="back-hub" data-keynext="1">BACK TO THE YARD ${icon("arrow")}</button>
          </div>
        </div>
        <p class="comic-footnote">${icon("info")} ${isTentacle ? "The trefoil is period-appropriate (1946). The tentacle is from 1993. It does not count as one of your two visits, and it cannot be rewound — time travel is hard enough already." : "The bonus lab pin does not count toward your two visits. The science is real; the coop is fiction."}</p>`;
    }

    const opts = h.options.map((o, i) => {
      const letter = ["A", "B", "C", "D"][i] || "?";
      return `<button class="option ${isTentacle ? "tentacle-option" : ""}" data-action="bonus-choose" data-id="${o.id}" data-option-index="${i}">
          <span class="opt-letter">${letter}</span>
          <span class="opt-body">
            <span class="opt-top"><span class="opt-kind">${o.label}</span><span class="frame-tag">BONUS</span></span>
            <span class="opt-title">${o.title}</span>
            <span class="opt-text">${o.text}</span>
            <span class="fx-preview">${fxPreview(o.fx)}</span>
          </span>
        </button>`;
    }).join("");

    return `<div class="chapter-head">
        <div class="chapter-line"><span class="kicker-chip">${isTentacle ? "BONUS INTERLUDE · 1993" : "BONUS FACT · ATOMIC LAB"}</span><span class="chapter-title">${h.title}</span></div>
      </div>
      <div class="comic-panel bonus-panel ${isTentacle ? "tentacle-panel" : "lab-panel"}">
        <div class="bonus-panels">
          <div class="bonus-captions">${captions}</div>
          <div class="bonus-art-col">${art}</div>
          <div class="bonus-text-col">
            <div class="field-kicker">${isTentacle ? "OUTHOUSE · BEYOND THE FISH POND · LATE" : "THE OLD CHICKEN COOP · 2:15 P.M."}</div>
            <h2>${h.title}</h2>
            ${h.intro.map((p) => `<p>${p}</p>`).join("")}
            <p class="bonus-caveat">${icon("info")} Bonus stop: it does not count toward your two visits, and it cannot be rewound. Reply carefully.</p>
          </div>
        </div>
        <div class="options bonus-options">${opts}</div>
      </div>
      <p class="comic-footnote">${icon("info")} ${isTentacle ? "The trefoil has existed since 1946, which makes this cameo technically period-appropriate. The 1993 tentacle is an affectionate fan visit." : "Radioisotopes are real; the chicken coop laboratory is fiction. Choosing a sample unlocks a bonus true-history card."}</p>`;
  }

  function renderQuiz() {
    const st = ui.state;
    const qz = st.quiz;
    const q = QUIZ[qz.i];
    const total = QUIZ.length;
    const answered = qz.answered, picked = qz.picked;
    const correct = answered && picked === q.answer;
    const pips = QUIZ.map((_, i) => `<span class="qpip ${i < qz.i ? "done" : i === qz.i ? "now" : ""}"></span>`).join("");
    const opts = q.options.map((text, i) => {
      const cls = answered ? (i === q.answer ? "correct" : i === picked ? "wrong" : "muted") : "";
      const mark = answered && i === q.answer ? "✓" : answered && i === picked ? "✕" : "";
      return `<button class="quiz-opt ${cls}" data-action="quiz-answer" data-idx="${i}" ${answered ? "disabled" : ""}>
          <span class="q-letter">${["A", "B", "C"][i]}</span><span class="q-text">${text}</span>${mark ? `<span class="q-mark">${mark}</span>` : ""}
        </button>`;
    }).join("");
    const explanation = answered ? `<div class="quiz-explain ${correct ? "good" : "bad"}">
        <div class="quiz-verdict">${correct ? "✓ CORRECT" : "✕ NOT QUITE"}</div>
        <p>${q.why}</p>
      </div>
      <div class="outcome-actions">
        <button class="btn btn-primary btn-big" data-action="quiz-next" data-keynext="1">${qz.i + 1 < total ? "NEXT QUESTION" : "READ THE VERDICT"} ${icon("arrow")}</button>
      </div>` : "";

    return `<article class="dossier quiz">
        <div class="dossier-topline"><span class="file-no">THE OPEN-BOOK VIVA · QUESTION ${pad2(qz.i + 1)} / ${total}</span><span class="dossier-date">THE HISTORICAL RECORD · NOVEMBER 1957</span></div>
        <div class="quiz-progress">${pips}<span class="quiz-score">SCORE <b>${qz.score}</b> / ${total}</span></div>
        <p class="deck">One last examination before the verdict — of the <em>real</em> history, not the alternate one. You may consult the Archive at any time (button above). Historians do.</p>
        <h2 class="quiz-question">${q.q}</h2>
        <div class="quiz-opts">${opts}</div>
        ${explanation}
        ${!answered ? `<p class="options-note">${icon("info")} Choose an answer. There is no penalty for consulting the Archive; there is a small penalty for guessing.</p>` : ""}
      </article>`;
  }

  function verdictMeter(key, val, meta) {
    return `<div class="vmeter"><div class="vmeter-head"><span>${icon(meta.icon)} ${meta.label}</span><b>${val}</b></div><div class="vmeter-track"><i style="width:${val}%;background:var(--c-${key})"></i></div><small>${meta.desc}</small></div>`;
  }

  function renderStinger(mode) {
    const copy = mode === "a"
      ? "Somewhere in 1993, a purple tentacle still owes you a favour. It has not forgotten. There is a postcard on your desk from a town that will not be founded for forty years; the stamp is a trefoil."
      : mode === "b"
        ? "The purple tentacle went home with a jar of pickles and a story about an old physicist who asked too many questions. In 1993, it tells the story at parties. Nobody believes the part about the fish pond."
        : "The trefoil on the outhouse door remains. Occasionally it glows. The government has classified it as “irrigation.” In 1993, a purple tentacle tells its therapist that it was once impounded by the President of Israel. The therapist says that sounds like a rich fantasy.";
    return `<div class="stinger">${TENTACLE_STINGER}<div><div class="stinger-kicker">${icon("trefoil")} AFTER-CREDITS STINGER · 1993</div><p>${copy}</p><small>A fan cameo from 1993. The trefoil, at least, is period-appropriate: 1946.</small></div></div>`;
  }

  function renderVerdict() {
    const st = ui.state;
    const e = selectEnding(st);
    const notes = LEGACY_NOTES.filter((n) => st.history.some((h) => h.s === n.s && h.c === n.c)).slice(0, 8);
    const kEpi = kibbutzEpilogue(st);
    const viva = st.quizDone ? st.quiz.score : null;
    const seal = quizSeal(viva, st.quizDone);
    const mainBars = MAIN_KEYS.map((k) => verdictMeter(k, st.stats[k], META[k])).join("");
    const kBars = K_KEYS.map((k) => verdictMeter(k, st.k[k], KMETA[k])).join("");
    const archiveCount = st.unlocked.length;
    const realLink = `<div class="sources"><a href="https://www.history.com/articles/albert-einstein-presidency-israel" target="_blank" rel="noopener noreferrer">History.com: When Einstein Was Asked to Become President of Israel ↗</a><a href="https://www.gov.il/en/pages/ben_zvi_elections" target="_blank" rel="noopener noreferrer">Gov.il: Ben-Zvi’s election, 8 December 1952 ↗</a></div>`;

    return `<article class="dossier verdict">
        <div class="dossier-topline"><span class="file-no">THE VERDICT · 1952–1957</span><span class="dossier-date">REHOVOT · AFTER THE LAST FRAME</span></div>
        <div class="verdict-kicker">${e.kicker}</div>
        <h2 class="verdict-title">${e.title}</h2>
        <p class="verdict-sub">${e.sub}</p>
        <div class="body verdict-body">${e.body.map((p) => `<p>${p}</p>`).join("")}</div>
        <div class="verdict-seal">${icon("trefoil")}<div><b>${seal.short}</b><span>Open-Book Viva · ${st.quizDone ? st.quiz.score + " / " + QUIZ.length : "not taken"}</span></div></div>

        <div class="verdict-grid">
          <div class="verdict-card"><h3>THE PRESIDENT</h3>${mainBars}</div>
          <div class="verdict-card"><h3>THE KIBBUTZ</h3>${kBars}</div>
        </div>

        <div class="verdict-section">
          <h3>TRACES YOU LEFT IN THE RECORD</h3>
          ${notes.length ? `<ul class="legacy-list">${notes.map((n) => `<li>${n.text}</li>`).join("")}</ul>` : `<p class="muted">The record is mostly blank. You were there; it remembers the furniture.</p>`}
        </div>

        <div class="verdict-section kibbutz-verdict">
          <h3><span class="mini-cap">SABBATH REPORT</span> KIBBUTZ TEL OR, 1957</h3>
          <p>${kEpi}</p>
        </div>

        <div class="verdict-section viva-verdict">
          <h3><span class="mini-cap">OPEN-BOOK VIVA</span> ${seal.title}</h3>
          ${viva === null
            ? `<p class="muted">The term ended before the viva. Your archive holds ${archiveCount} of ${TOTAL_FACTS} true-history cards.</p>`
            : `<p><b>${viva} / ${QUIZ.length}</b> correct. ${seal.line} Your archive holds <b>${archiveCount} / ${TOTAL_FACTS}</b> true-history cards.</p>`}
        </div>

        ${st.tentacle ? renderStinger(st.tentacle) : ""}

        <div class="verdict-real">
          <div class="fact-head"><span class="fact-tag">${icon("book")} THE REAL HISTORY</span><span class="fact-num">${archiveCount} / ${TOTAL_FACTS} CARDS COLLECTED</span></div>
          <p>In reality, Einstein declined the presidency on 18 November 1952. Yitzhak Ben-Zvi became Israel’s second president, serving until 1963. Einstein died in Princeton on 18 April 1955. Every file in this game carries a true-history card; the alternate timeline is fiction, but the dates, laws, bombs, ships, speeches and trefoils are not.</p>
          ${realLink}
        </div>

        <div class="outcome-actions">
          <button class="btn btn-primary btn-big" data-action="new-term">BEGIN A NEW TERM</button>
          <button class="btn btn-ghost btn-big" data-action="archive">${icon("book")} OPEN THE ARCHIVE</button>
        </div>
        <p class="fineprint">A work of alternate-history fiction. Dialogue and inner lives are imagined; historical facts are sourced in the Archive. The purple visitor is an affectionate fan cameo. MIDI score: four original loops composed for this game, embedded as Standard MIDI Files and synthesized live in your browser.</p>
      </article>`;
  }

  function renderStage() {
    const st = ui.state;
    if (st.scene >= SCENES.length) return st.phase === "quiz" ? renderQuiz() : renderVerdict();
    const sc = currentScene();
    if (sc.kind === "file") {
      if (st.phase === "outcome") return renderOutcome(sc, sc.options.find((o) => o.id === st.choice), "file");
      return renderDossier(sc, "file");
    }
    if (st.phase === "hotspot") return renderHotspot(sc);
    if (st.phase === "bonus") return renderBonus(sc);
    if (st.phase === "meeting") return renderDossier(sc.meeting, "meeting", sc);
    if (st.phase === "outcome") return renderOutcome(sc.meeting, sc.meeting.options.find((o) => o.id === st.choice), "meeting", sc);
    return renderHub(sc);
  }

  function renderGameRoot(opts) {
    const o = opts || {};
    const prev = o.keepScroll && $(".stage", gameRoot) ? $(".stage", gameRoot).scrollTop : 0;
    gameRoot.innerHTML = `<div class="game-shell">
        ${renderHeader()}
        <div class="board">
          <aside class="side side-left" aria-label="Field and kibbutz ledger">${renderLeft()}</aside>
          <section class="stage" id="stage" aria-live="polite">${renderStage()}</section>
          <aside class="side side-right ${activeAdvisorKey() ? "has-active" : "no-active"}" aria-label="Advisers">${renderRight()}</aside>
        </div>
      </div>`;
    if (o.keepScroll) $(".stage", gameRoot).scrollTop = prev;
  }

  /* ============================== MODALS =============================== */
  function renderModal() {
    if (!ui.modal) { modalRoot.innerHTML = ""; return; }
    let inner = "";
    if (ui.modal === "letter") inner = renderLetterModal();
    else if (ui.modal === "help") inner = renderHelpModal();
    else if (ui.modal === "archive") inner = renderArchiveModal();
    else if (ui.modal === "confirm-restart") inner = renderConfirmModal();
    modalRoot.innerHTML = `<div class="modal-backdrop" data-action="modal-backdrop"><div class="modal-wrap">${inner}</div></div>`;
    const card = $(".modal-card", modalRoot);
    if (card) card.scrollTop = 0;
  }

  function renderLetterModal() {
    const save = readSave();
    if (ui.decline) {
      return `<div class="modal-card letter-card declined">
          <div class="declined-stamp" aria-hidden="true">DECLINED</div>
          <div class="letter-head"><span>PRINCETON, NEW JERSEY</span><span>18 NOVEMBER 1952</span></div>
          <p class="letter-salutation">My dear Mr. Prime Minister,</p>
          <p>I am deeply moved by the offer from our State of Israel, and at once saddened and ashamed that I cannot accept it. All my life I have dealt with objective matters; I lack both the natural aptitude and the experience to deal properly with people and to exercise official functions.</p>
          <p class="letter-sign">Yours sincerely,<br><strong>Albert Einstein</strong></p>
          <div class="letter-note">${icon("book")} <b>What really happened:</b> Einstein declined on 18 November 1952. Yitzhak Ben-Zvi was elected Israel’s second president on 8 December. The 20th century proceeded without a President Einstein — which is why this page is now a blank sheet of paper.</div>
          <div class="modal-actions"><button class="btn btn-primary btn-big" data-action="letter-reconsider">RECONSIDER</button><button class="btn btn-ghost" data-action="close-modal">LEAVE HISTORY ALONE</button></div>
        </div>`;
    }
    return `<div class="modal-card letter-card">
        <div class="letter-head"><span>PRINCETON, NEW JERSEY</span><span>17 NOVEMBER 1952</span></div>
        <div class="letter-from">Professor Albert Einstein<br>Institute for Advanced Study<br>Princeton, New Jersey</div>
        <p class="letter-salutation">My dear Professor,</p>
        <p>The President of Israel is dead. The State is five years old; its President is a ceremonial office, which is to say an office of symbols. We have soldiers and ministers enough. What we lack is a conscience with a window facing the world.</p>
        <p>The Knesset will elect you. I ask you to accept.</p>
        <p class="letter-sign">Yours sincerely,<br><strong>David Ben-Gurion</strong><br>Prime Minister of Israel</p>
        <div class="letter-note">${icon("info")} This is the point where history forks. In reality, the offer was conveyed in a letter from Ambassador Abba Eban, and Einstein declined on 18 November 1952. Here, the next move is yours.${save ? " <b>Accepting will replace your saved term.</b>" : ""}</div>
        <div class="modal-actions">
          <button class="btn btn-primary btn-big" data-action="letter-accept">ACCEPT THE PRESIDENCY ${icon("arrow")}</button>
          <button class="btn btn-ghost" data-action="letter-decline">DECLINE — HISTORY AS USUAL</button>
        </div>
      </div>`;
  }

  function renderConfirmModal() {
    const save = readSave();
    return `<div class="modal-card confirm-card">
        <div class="file-no">THE PRESIDENT’S RESIDENCE · A DIFFICULT CONVERSATION</div>
        <h3>Begin a new term?</h3>
        <p>This will replace your saved term${save ? ` (<b>${titleSaveLabel(save)}</b>, Archive ${(save.unlocked || []).length}/${TOTAL_FACTS})` : ""}. True-history cards from this term will be filed under “experience.”</p>
        <div class="modal-actions">
          <button class="btn btn-primary" data-action="confirm-new-term">YES, BEGIN AGAIN ${icon("arrow")}</button>
          <button class="btn btn-ghost" data-action="close-modal">KEEP MY TERM</button>
        </div>
      </div>`;
  }

  function renderHelpModal() {
    return `<div class="modal-card help-card">
        <div class="modal-head"><div><div class="file-no">HOW TO PLAY</div><h3>The Second President</h3></div><button class="modal-close" data-action="close-modal" aria-label="Close">${icon("close")}</button></div>
        <div class="help-body">
          <h4>One term, nineteen chapters</h4>
          <p>You alternate between <b>state files</b> at the President’s desk (12 of them) and <b>Sabbaths at Kibbutz Tel Or</b> (7). Each is a self-contained illustrated scene. A full term is more than 22,000 words — roughly 1–2 hours of play, and more if you read the Archive. Progress autosaves after every decision.</p>
          <h4>Four dimensions</h4>
          <p><b>Heart</b> (body and spirit), <b>State</b> (confidence of the government, Knesset and army), <b>Peace</b> (calm on the borders) and <b>Wonder</b> (public imagination and moral authority). Choices move them. If any reaches zero, your term ends early. Arrows on the buttons show direction, not size; exact changes appear after you decide.</p>
          <h4>Change the frame of reference</h4>
          <p>On every file and evening meeting you may click <b>Change the Frame of Reference</b> once. It reveals a second angle on the problem and opens a fourth response marked <b>Frame 2</b>. Frame 2 options are usually subtler and stronger, but they are not free.</p>
          <h4>The Relativity Clause</h4>
          <p>Once per term you may <b>rewind</b> a decision after reading its outcome and try a different response. Your true-history cards stay learned. Field notes, bonus stops and the viva cannot be rewound.</p>
          <h4>Kibbutz Tel Or</h4>
          <p>Sabbaths are explored in two steps. First, click <b>two</b> places in the yard: each gives a short vignette and small changes to both the President and one of the kibbutz’s four values (<b>Table, Children, Solidarity, Open Gate</b>). Then ring the evening bell for a full decision with the members. On the fourth Sabbath, two glowing <b>BONUS</b> pins appear; they do not count toward your two places.</p>
          <h4>True-history cards</h4>
          <p>Every file and every evening meeting unlocks a card of real history — dates, laws, agreements, deaths and all. Bonus pins unlock two more. Cards are kept in the <b>Archive</b> (button at the top, or press A). The alternate timeline is fiction; the cards are not.</p>
          <h4>The Open-Book Viva</h4>
          <p>After the last file, a ten-question examination on the real history. It is open-book: open the Archive whenever you like. A score of 8 or more is a condition for the game’s best ending, <em>The Unified Field</em>.</p>
          <h4>Sound &amp; MIDI</h4>
          <p>The score is four original loops embedded as real Standard MIDI Files and synthesized live in your browser. Click <b>MIDI</b> to pause, change volume, or download the current <code>.mid</code>. Click <b>Sound</b> to mute everything. (Browsers require one click before audio can begin.)</p>
          <h4>Keys</h4>
          <p><kbd>1</kbd>–<kbd>4</kbd> choose a response · <kbd>R</kbd> change the frame · <kbd>Enter</kbd> continue · <kbd>A</kbd> archive · <kbd>M</kbd> mute/unmute · <kbd>Esc</kbd> close.</p>
          <h4>History and fiction</h4>
          <p>This is alternate history. Real people appear as characters; their dialogue and inner lives are imagined. Real events are summarised on the cards with links to sources. Kibbutz Tel Or is fictional; kibbutz life, the ma’abarot, Qibya, Dimona, the Lavon Affair and the 1953 Education Law are not. The purple tentacle is a fan cameo from 1993. The trefoil has existed since 1946.</p>
        </div>
        <div class="modal-actions"><button class="btn btn-primary" data-action="close-modal">BACK TO THE TERM</button></div>
      </div>`;
  }

  function unlockHint(id) {
    const f = FACTS_BY_ID[id];
    if (!f) return "";
    if (id === "lab") return "Visit the bonus ATOMIC LAB pin on the fourth Sabbath at Tel Or.";
    if (id === "trefoil") return "Visit the bonus OUTHOUSE pin on the fourth Sabbath at Tel Or.";
    const fm = MAIN_FILES.find((x) => x.fact.id === id);
    if (fm) return `Reach File ${pad2(fm.fileNo)} — “${fm.title}” — and make a decision.`;
    const km = KIBBUTZ_SCENES.find((x) => x.meeting.fact.id === id);
    if (km) return `Keep the ${ordinal(km.visitNo)} Sabbath at Tel Or and decide at the evening meeting.`;
    return "Not yet declassified.";
  }

  function renderArchiveModal() {
    const st = ui.state;
    const unlocked = st ? st.unlocked : [];
    const get = (list) => list.map((f) => f.id);
    const groups = [
      { title: "STATE FILES", sub: "the world as it was", facts: MAIN_FILES.map((f) => f.fact) },
      { title: "KIBBUTZ SABBATHS", sub: "the Galilee, the table and the neighbours", facts: KIBBUTZ_SCENES.map((k) => k.meeting.fact) },
      { title: "BONUS FACTS", sub: "the chicken coop and the outhouse", facts: BONUS_ORDER.map((id) => FACTS_BY_ID[id]) }
    ];
    const groupHtml = groups.map((g) => {
      const items = g.facts.map((fact) => {
        const open = unlocked.indexOf(fact.id) !== -1;
        if (open) {
          return `<div class="fact-card archive-item unlocked">
              <div class="fact-head"><span class="fact-tag">${icon("book")} ${fact.tag}</span><span class="fact-num">${fact.id === "lab" || fact.id === "trefoil" ? "BONUS" : "COLLECTED"}</span></div>
              <div class="fact-title">${fact.title}</div>
              <p>${fact.body}</p>
              <div class="sources">${(fact.sources || []).map((s) => `<a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.label} ↗</a>`).join("")}</div>
            </div>`;
        }
        return `<div class="fact-card archive-item locked">
            <div class="fact-head"><span class="fact-tag">${icon("lock")} SEALED CARD</span><span class="fact-num">NOT YET DECLASSIFIED</span></div>
            <div class="redacted r1"></div><div class="redacted r2"></div><div class="redacted r3"></div>
            <p class="unlock-hint">${icon("info")} ${unlockHint(fact.id)}</p>
          </div>`;
      }).join("");
      return `<section class="archive-group"><h4>${g.title} <span>${g.facts.length}</span> <em>${g.sub}</em></h4><div class="archive-grid">${items}</div></section>`;
    }).join("");

    return `<div class="modal-card archive-card">
        <div class="modal-head">
          <div><div class="file-no">THE PRESIDENT’S ARCHIVE</div><h3>True History Cards</h3></div>
          <div class="archive-count"><b>${unlocked.length}</b><span>/ ${TOTAL_FACTS} collected</span></div>
          <button class="modal-close" data-action="close-modal" aria-label="Close archive">${icon("close")}</button>
        </div>
        <p class="archive-intro">Every chapter carries a card of real history. Unlocked cards show what actually happened, with sources. Sealed cards tell you where they are found. ${st && st.phase === "quiz" ? "<b>The viva is open-book — read as much as you like.</b>" : ""}</p>
        <div class="archive-body">${groupHtml}</div>
        <div class="modal-actions"><button class="btn btn-primary" data-action="close-modal">CLOSE THE ARCHIVE</button></div>
      </div>`;
  }

  function renderMusic() {
    if (!ui.musicOpen) { musicRoot.innerHTML = ""; return; }
    const key = MidiAudio.currentTrack() || (ui.screen === "game" ? musicForState() : "title");
    const meta = MIDI_TRACKS[key] || MIDI_TRACKS.title;
    const paused = MidiAudio.isMusicPaused();
    const playing = MidiAudio.isPlaying() && ui.soundOn && !paused;
    const tracks = Object.keys(MIDI_TRACKS).map((k) => `<span class="${k === key ? "on" : ""}">${MIDI_TRACKS[k].name}</span>`).join("");
    musicRoot.innerHTML = `<div class="popover-backdrop" data-action="music-close"></div>
      <div class="music-pop" role="dialog" aria-label="MIDI soundtrack">
        <div class="music-head"><span class="file-no">${icon("music")} ORIGINAL MIDI SCORE</span><button class="modal-close small" data-action="music-close" aria-label="Close MIDI player">${icon("close")}</button></div>
        <div class="music-now">
          <div class="eq ${playing ? "on" : ""}" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
          <div><div class="music-track">${meta.name}</div><div class="music-sub">${meta.bpm} BPM · ${Math.round(meta.duration)}s loop · ${key}.mid · Standard MIDI File</div></div>
        </div>
        <div class="music-controls">
          <button class="btn btn-ghost" data-action="music-pause">${icon(paused ? "play" : "pause")} ${paused ? "PLAY MUSIC" : "PAUSE MUSIC"}</button>
          <button class="btn btn-ghost" data-action="sound">${icon(ui.soundOn ? "volume" : "mute")} ${ui.soundOn ? "MUTE ALL SOUND" : "UNMUTE ALL SOUND"}</button>
        </div>
        <label class="vol-row" for="music-vol"><span>VOLUME</span><input id="music-vol" type="range" min="0" max="100" value="${Math.round(ui.vol * 100)}"></label>
        <button class="btn btn-amber" data-action="music-download">${icon("download")} SAVE ${key}.mid</button>
        <p class="music-note">Real Standard MIDI Files are embedded in this page. The browser parses them and synthesizes every note live with Web Audio — no samples, no network. Tracks change with the scene.</p>
        <div class="music-tracks">${tracks}</div>
      </div>`;
  }

  /* ============================== ACTIONS ============================== */
  function startNewGame() {
    ui.state = freshState();
    ui.screen = "game";
    ui.modal = null;
    ui.decline = false;
    ui.musicOpen = false;
    setupScene();
    MidiAudio.sfx("stamp");
    renderApp();
  }

  function setupScene() {
    const st = ui.state;
    const sc = currentScene();
    st.reframed = false;
    st.choice = null;
    st.snapshot = null;
    st.lastDeltas = null;
    st.visited = [];
    st.hotspot = null;
    st.bonusStage = null;
    st.bonusChoice = null;
    if (sc.kind === "file") st.phase = "choice";
    else st.phase = "hub";
    saveState();
    syncMusic();
  }

  function closeModal() {
    ui.modal = null;
    ui.decline = false;
    renderModal();
    MidiAudio.sfx("click");
  }

  function chooseOption(id) {
    const st = ui.state, sc = currentScene();
    if (!st || !sc) return;
    const ev = sc.kind === "file" ? sc : sc.meeting;
    const expectedPhase = sc.kind === "file" ? "choice" : "meeting";
    if (st.phase !== expectedPhase) return;
    const opt = ev.options.find((o) => o.id === id);
    if (!opt) return;
    if (opt.frame === 2 && !st.reframed) return;
    st.snapshot = {
      stats: clone(st.stats), k: clone(st.k), history: clone(st.history), unlocked: clone(st.unlocked),
      rewinds: st.rewinds, collapsed: null, phaseOnRewind: expectedPhase
    };
    applyFx(opt.fx);
    st.history.push({ s: sc.id, c: opt.id });
    st.choice = opt.id;
    st.phase = "outcome";
    st.reframed = false;
    const newly = unlockFact(ev.fact.id);
    saveState();
    syncMusic();
    renderGameRoot();
    MidiAudio.sfx(st.collapsed ? "bad" : "stamp");
    if (newly) {
      showToast(`True-history card unlocked · ${st.unlocked.length}/${TOTAL_FACTS} in the Archive`, "fact");
      setTimeout(() => MidiAudio.sfx("chime"), 240);
    }
  }

  function doRewind() {
    const st = ui.state;
    if (!st || !st.snapshot || st.rewinds <= 0) return;
    const snap = st.snapshot;
    const keepUnlocked = clone(st.unlocked);
    st.stats = clampStats(snap.stats);
    st.k = clampStats(snap.k);
    st.history = clone(snap.history);
    st.rewinds = Math.max(0, snap.rewinds - 1);
    st.collapsed = null;
    st.snapshot = null;
    st.reframed = false;
    st.choice = null;
    st.lastDeltas = null;
    st.unlocked = keepUnlocked;
    st.phase = snap.phaseOnRewind || "choice";
    saveState();
    syncMusic();
    MidiAudio.sfx("rewind");
    renderGameRoot();
    showToast("The frame rewinds. Choose again — the true-history card stays learned.", "rewind");
  }

  function enterEarlyVerdict() {
    const st = ui.state;
    st.scene = SCENES.length;
    st.phase = "verdict";
    st.quizDone = false;
    st.finishedAt = Date.now();
    st.snapshot = null;
    st.choice = null;
    st.lastDeltas = null;
    st.visited = [];
    st.hotspot = null;
    st.bonusStage = null;
    saveState();
    syncMusic();
    MidiAudio.sfx("bell");
    renderGameRoot();
    if (st.collapsed) showToast("The term has ended early. The verdict is ready.", "rewind");
  }

  function enterQuiz() {
    const st = ui.state;
    st.scene = SCENES.length;
    st.phase = "quiz";
    st.quiz = { i: 0, score: 0, picked: null, answered: false };
    st.quizDone = false;
    st.snapshot = null;
    st.choice = null;
    st.lastDeltas = null;
    st.visited = [];
    st.hotspot = null;
    st.bonusStage = null;
    saveState();
    syncMusic();
    MidiAudio.sfx("chime");
    renderGameRoot();
    showToast("All 19 chapters complete. The Open-Book Viva awaits.", "seal");
  }

  function doNext() {
    const st = ui.state;
    if (!st || st.scene >= SCENES.length) return;
    if (st.phase === "outcome") {
      if (st.collapsed) { enterEarlyVerdict(); return; }
      st.scene++;
      if (st.scene >= SCENES.length) { enterQuiz(); return; }
      setupScene();
      MidiAudio.sfx("page");
      renderGameRoot();
    }
  }

  function returnToHub() {
    const st = ui.state;
    st.phase = "hub";
    st.hotspot = null;
    st.bonusStage = null;
    st.bonusChoice = null;
    st.lastDeltas = null;
    saveState();
    syncMusic();
    MidiAudio.sfx("page");
    renderGameRoot();
  }

  function openHotspot(id) {
    const st = ui.state, sc = currentScene();
    if (!st || !sc || sc.kind !== "kibbutz" || st.phase !== "hub") return;
    const h = sc.hotspots.find((x) => x.id === id);
    if (!h || st.visited.indexOf(id) !== -1) return;
    const done = sc.hotspots.filter((x) => !x.free && st.visited.indexOf(x.id) !== -1).length;
    if (!h.free && done >= 2) return;
    if (h.special) {
      st.hotspot = id;
      st.phase = "bonus";
      st.bonusStage = "choice";
      st.bonusChoice = null;
      st.lastDeltas = null;
      saveState();
      MidiAudio.sfx(h.special === "tentacle" ? "gloop" : "click");
      renderGameRoot();
      return;
    }
    const actual = applyFx(h.fx || {});
    st.visited.push(id);
    st.hotspot = id;
    st.phase = "hotspot";
    st.lastDeltas = actual;
    saveState();
    MidiAudio.sfx("page");
    renderGameRoot();
  }

  function chooseBonus(id) {
    const st = ui.state, sc = currentScene();
    if (!st || !sc || sc.kind !== "kibbutz" || st.phase !== "bonus" || st.bonusStage !== "choice") return;
    const h = sc.hotspots.find((x) => x.id === st.hotspot);
    if (!h || !h.options) return;
    const opt = h.options.find((o) => o.id === id);
    if (!opt) return;
    applyFx(opt.fx || {});
    st.visited.push(h.id);
    st.bonusChoice = id;
    st.bonusStage = "outcome";
    if (h.special === "lab") st.labChoice = id;
    if (h.special === "tentacle") st.tentacle = id;
    const factId = h.special === "lab" ? "lab" : "trefoil";
    const newly = unlockFact(factId);
    saveState();
    MidiAudio.sfx(h.special === "tentacle" ? "gloop" : "chime");
    renderGameRoot();
    if (newly) {
      showToast(`Bonus fact unlocked · ${FACTS_BY_ID[factId].title}`, "fact");
      setTimeout(() => MidiAudio.sfx("chime"), 260);
    }
  }

  function ringBell() {
    const st = ui.state, sc = currentScene();
    if (!st || !sc || sc.kind !== "kibbutz" || st.phase !== "hub") return;
    const done = sc.hotspots.filter((x) => !x.free && st.visited.indexOf(x.id) !== -1).length;
    if (done < 2) return;
    st.phase = "meeting";
    st.reframed = false;
    st.snapshot = null;
    st.choice = null;
    st.lastDeltas = null;
    saveState();
    syncMusic();
    MidiAudio.sfx("bell");
    renderGameRoot();
  }

  function answerQuiz(idx) {
    const st = ui.state;
    if (!st || st.phase !== "quiz" || st.quiz.answered) return;
    const q = QUIZ[st.quiz.i];
    st.quiz.picked = idx;
    st.quiz.answered = true;
    if (idx === q.answer) { st.quiz.score++; MidiAudio.sfx("good"); }
    else MidiAudio.sfx("bad");
    saveState();
    renderGameRoot();
  }

  function nextQuizQuestion() {
    const st = ui.state;
    if (!st || st.phase !== "quiz" || !st.quiz.answered) return;
    if (st.quiz.i + 1 < QUIZ.length) {
      st.quiz.i++;
      st.quiz.picked = null;
      st.quiz.answered = false;
      saveState();
      MidiAudio.sfx("page");
      renderGameRoot();
      return;
    }
    st.quizDone = true;
    st.phase = "verdict";
    st.finishedAt = Date.now();
    saveState();
    syncMusic();
    MidiAudio.sfx("bell");
    renderGameRoot();
    showToast(`Viva complete · ${st.quiz.score}/${QUIZ.length} · ${quizSeal(st.quiz.score, true).short}`, "seal");
  }

  function onClick(e) {
    const el = e.target.closest ? e.target.closest("[data-action]") : null;
    if (!el) return;
    const action = el.dataset.action;
    if (action === "modal-backdrop") {
      if (e.target === el) closeModal();
      return;
    }
    e.preventDefault();
    switch (action) {
      case "new-term": {
        const save = readSave();
        if (save) { ui.modal = "confirm-restart"; renderModal(); }
        else { ui.modal = "letter"; ui.decline = false; renderModal(); MidiAudio.sfx("page"); }
        break;
      }
      case "restart-ask":
        ui.modal = "confirm-restart"; renderModal(); break;
      case "confirm-new-term":
        ui.modal = "letter"; ui.decline = false; renderModal(); MidiAudio.sfx("page"); break;
      case "letter-accept":
        startNewGame(); break;
      case "letter-decline":
        ui.decline = true; MidiAudio.sfx("bad"); renderModal(); break;
      case "letter-reconsider":
        ui.decline = false; MidiAudio.sfx("page"); renderModal(); break;
      case "continue-save": {
        const s = readSave();
        if (!s) { ui.modal = "letter"; ui.decline = false; renderModal(); break; }
        ui.state = normalizeState(s);
        ui.screen = "game";
        ui.modal = null;
        syncMusic();
        MidiAudio.sfx("page");
        renderApp();
        break;
      }
      case "help": ui.modal = "help"; renderModal(); break;
      case "archive": ui.modal = "archive"; renderModal(); break;
      case "close-modal": closeModal(); break;
      case "sound": toggleSound(); break;
      case "music": ui.musicOpen = !ui.musicOpen; renderMusic(); if (ui.musicOpen) MidiAudio.sfx("click"); break;
      case "music-close": ui.musicOpen = false; renderMusic(); break;
      case "music-pause": setMusicPaused(!MidiAudio.isMusicPaused()); break;
      case "music-download": {
        const key = MidiAudio.currentTrack() || (ui.screen === "game" ? musicForState() : "title");
        MidiAudio.downloadTrack(key);
        showToast(`Saved ${key}.mid — a real Standard MIDI File.`, "fact");
        break;
      }
      case "reframe": {
        const st = ui.state;
        if (!st || st.reframed) break;
        st.reframed = true;
        saveState();
        MidiAudio.sfx("page");
        renderGameRoot({ keepScroll: true });
        setTimeout(() => {
          const opt = $(".option.second-frame", gameRoot);
          if (opt && opt.scrollIntoView) opt.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 80);
        break;
      }
      case "choose": chooseOption(el.dataset.id); break;
      case "rewind": doRewind(); break;
      case "next": doNext(); break;
      case "hotspot": openHotspot(el.dataset.id); break;
      case "bonus-choose": chooseBonus(el.dataset.id); break;
      case "back-hub": returnToHub(); break;
      case "hotspot-next":
        if (ui.state.collapsed) enterEarlyVerdict(); else returnToHub();
        break;
      case "ring-bell": ringBell(); break;
      case "quiz-answer": answerQuiz(Number(el.dataset.idx)); break;
      case "quiz-next": nextQuizQuestion(); break;
      default: break;
    }
  }

  function onInput(e) {
    if (e.target && e.target.id === "music-vol") {
      ui.vol = clamp(Number(e.target.value) / 100, 0, 1);
      MidiAudio.setVolume(ui.vol);
      try { localStorage.setItem(PREF_VOLUME, String(Math.round(ui.vol * 100))); } catch (err) {}
    }
  }

  function onKey(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const key = e.key;
    if (key === "Escape") {
      if (ui.modal) { closeModal(); return; }
      if (ui.musicOpen) { ui.musicOpen = false; renderMusic(); return; }
      return;
    }
    if (ui.modal) return;
    if (e.target && e.target.closest && e.target.closest("input, textarea, select")) return;
    if (key === "m" || key === "M") { toggleSound(); return; }
    if (ui.screen !== "game" || !ui.state) return;
    if (key === "a" || key === "A") { ui.modal = "archive"; renderModal(); return; }
    if (key === "r" || key === "R") { const b = $('[data-action="reframe"]', gameRoot); if (b) b.click(); return; }
    if (["1", "2", "3", "4"].indexOf(key) !== -1) {
      const idx = Number(key) - 1;
      const btns = $$("button.option:not([disabled])", gameRoot);
      const b = btns.find((x) => Number(x.dataset.optionIndex) === idx) || btns[idx];
      if (b) { b.click(); e.preventDefault(); }
      return;
    }
    if (key === "Enter") {
      if (e.target && e.target.closest && e.target.closest("button, a")) return;
      const b = $("[data-keynext]", gameRoot);
      if (b && !b.disabled) { b.click(); e.preventDefault(); }
    }
  }

  function renderApp() {
    document.body.classList.toggle("in-game", ui.screen === "game");
    titleRoot.classList.toggle("hidden", ui.screen !== "title");
    gameRoot.classList.toggle("hidden", ui.screen !== "game");
    if (ui.screen === "title") renderTitleRoot(); else renderGameRoot();
    renderModal();
    renderMusic();
  }

  /* ================================ BOOT ================================ */
  function init() {
    try {
      const s = localStorage.getItem(PREF_SOUND);
      if (s === "0") ui.soundOn = false;
      const v = localStorage.getItem(PREF_VOLUME);
      if (v !== null && isFinite(Number(v))) ui.vol = clamp(Number(v) / 100, 0, 1);
    } catch (e) {}
    ui.state = readSave();
    if (!ui.soundOn) MidiAudio.setEnabled(false);
    MidiAudio.setVolume(ui.vol);
    MidiAudio.setTrack("title");

    const unlock = () => { ensureAudio(); };
    document.addEventListener("pointerdown", unlock, { once: true });
    document.addEventListener("keydown", unlock, { once: true });
    document.addEventListener("click", onClick);
    document.addEventListener("input", onInput);
    document.addEventListener("keydown", onKey);

    renderApp();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
