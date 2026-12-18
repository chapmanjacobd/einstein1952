# Einstein 1952 — The Second President

> An alternate-history HTML game. Chaim Weizmann is dead; Ben-Gurion has sent the letter to Princeton; this time the answer is *yes*.

![Title screen](shots/title.png)

A single self-contained HTML file: no external images, fonts, libraries, build step at runtime, or network requests. Open `einstein-1952.html` in a modern browser and play.

## Screenshots

<p align="center">
  <img src="shots/01-letter.png" alt="The opening letter from Ben-Gurion" width="48%">
  <img src="shots/02-first-dossier.png" alt="The first state dossier" width="48%">
  <br>
  <img src="shots/03-outcome.png" alt="A decision outcome" width="48%">
  <img src="shots/04-kibbutz-hub.png" alt="The Kibbutz Tel Or hub" width="48%">
  <br>
  <img src="shots/05-vignette.png" alt="A kibbutz vignette" width="48%">
  <img src="shots/06-meeting.png" alt="An evening meeting at the kibbutz" width="48%">
</p>

- **Built file:** `einstein-1952.html` (also at `~/html/games/einstein-1952.html` and `~/html/einstein/index.html`)
- **Length:** 19 chapters, 22,000+ narrative words, 35 decisions per playthrough — comfortably 1–2 hours, plus the Archive and the viva.
- **Interwoven threads:** 12 state files at the President's desk and 7 Sabbaths at Kibbutz Tel Or (30 field notes, 28 explorable vignettes, 2 bonus stops, and an evening meeting each visit). The kibbutz thread has 8,500+ narrative words of its own.
- **History:** 21 true-history cards with sources (12 state files, 7 kibbutz Sabbaths, 2 bonus cards) and an open-book viva of 10 questions. Every card is unlocked as you play and readable in the Archive.
- **Sound:** four original MIDI loops ("Jerusalem, 1952", "The President's Desk", "Beneath the Galilee Sky", "The Unified Field"). The MIDI panel can pause, adjust volume, and download the current track.
- **Art:** all original inline SVG — an ink-and-halftone poster portrait, geometric woodcut-style adviser portraits, and a kibbutz panorama in a deliberately weathered comic-ink / rust-and-teal style. Plus an unexpected outhouse visit.
- **Endings:** 7 full endings plus 4 early-collapse endings, selected from the four dimensions, four kibbutz values, and the viva; the epilogue lists the traces your specific choices left in the record.
- **Conveniences:** autosave to `localStorage`, continue/new term, archive modal, how-to-play, keyboard shortcuts, responsive layout down to phones.

## Playing

Open `einstein-1952.html` (double-click or serve statically). Audio begins after the first click, as browsers require.

- **The four dimensions:** Heart, State, Peace, Wonder. Any one reaching zero ends the term early.
- **Kibbutz Tel Or values:** Table, Children, Solidarity, Open Gate. These move separately and shape the kibbutz epilogue.
- **Absent-minded Albert:** once per file/meeting, let Albert make a hidden fourth choice. It commits immediately, with no preview and no second opinion.
- **Sabbaths:** explore two places in the yard (click pins), then ring the evening bell for the meeting. Bonus pins (the atomic chicken coop and the outhouse) are optional and do not count toward the two.
- **Open-book viva:** after the last file, answer 10 questions on the real history. The Archive stays available. 8+ correct is needed for the best ending, *The Unified Field*.
- **Keys:** `1`–`3` choose, `R` let Albert decide, `Enter` continue, `A` archive, `M` mute, `Esc` close.

## What is true and what is alternate

This is alternate history. Real people appear as fictionalised characters; their dialogue and inner lives are invented. Real events are summarised on the true-history cards with links to sources (History.com, gov.il, the National Library of Israel, the Atomic Heritage Foundation, ORAU, the Israel Ministry of Defense Archives, Wikipedia, and others).

The point of divergence is the offer of November 1952. In reality:

- Chaim Weizmann died on 9 November 1952.
- Abba Eban conveyed Ben-Gurion's offer in a letter dated 17 November.
- Einstein declined on 18 November 1952.
- Yitzhak Ben-Zvi was elected on 8 December 1952 and took office on 16 December.
- Einstein died in Princeton on 18 April 1955, aged 76.

Kibbutz Tel Or is fictional. The chickens are fictional. The 1946 radiation trefoil is period-appropriate.

## Project layout

```
einstein/
├── einstein-1952.html   built single-file game (also in ~/html/games/)
├── build.py             bundles src/* into the single HTML
├── make_midi.py         composes and writes the four .mid files + src/midi_data.js
├── src/
│   ├── template.html    HTML shell with injection points
│   ├── style.css        all presentation, responsive rules, animations
│   ├── svg.js           icons, portraits, poster, kibbutz panorama, outhouse art, radar
│   ├── midi.js          SMF parser, Web Audio synth, transport, SFX
│   ├── midi_data.js     generated: base64 Standard MIDI Files + metadata
│   ├── data_advisors.js advisers, quips, stat metadata
│   ├── data_main.js     the 12 state files
│   ├── data_kibbutz.js  the 7 Sabbaths at Tel Or
│   ├── data_end.js      bonus facts, quiz, endings, legacy notes, schedule
│   └── app.js           state machine, rendering, event handling, autosave
├── build/               generated .mid files (title, desk, kibbutz, finale)
└── shots/               screenshots from the smoke run (title, letter, dossier, outcome, hub, vignette, meeting)
```

## Rebuilding

From this directory:

```sh
python3 make_midi.py                 # optional: regenerate MIDI + src/midi_data.js
python3 build.py                     # writes ./einstein-1952.html
cp einstein-1952.html index.html     # for serving the folder at ~/html/einstein/
python3 build.py ~/html/games/einstein-1952.html
```

The build is a plain placeholder replacement; there is no npm/pip dependency. `build.py` produces the complete file with inline `<style>` and `<script>` sections.

## Architecture notes

- **State:** a single JSON object (stats, kibbutz values, unlocked cards, scene/phase, history, quiz state) is saved after every transition to `localStorage` under `einstein1952_save_v1`. Sound preference and volume are stored separately.
- **Scene schedule:** `SCHEDULE` in `data_end.js` interleaves `f1, k1, f2, f3, k2, f4, k3, f5, k4, f6, k5, f7, f8, k6, f9, f10, k7, f11, f12`, then the viva and verdict.
- **Options:** files and meetings each have four options (`a`, `b`, `c`, and hidden `d` with `frame: 2`). Outcome text, headline, FX, and fact card live beside each option.
- **Kibbutz hub:** normal hotspots are vignettes with small FX. `k4` adds two free special pins: `lab` and `outhouse`, each a three-option bonus scene with its own art.
- **Audio:** `midi.js` parses format-1 SMF (tempo map, running status, note on/off pairing), then schedules voices (FM-ish piano, FM bell, bass, plucked synth, detuned-saw strings, clarinet, drums/noise) through a compressor and convolution reverb. The four tracks are 400–600 notes each.
- **Art:** everything is inline SVG generated in `svg.js`; the kibbutz panorama has seven sky palettes keyed to the visit number and a conditional outhouse for the fourth Sabbath.
- **Accessibility:** real buttons, aria labels on icon-only controls, keyboard shortcuts, reduced-motion support, responsive stacking under 1040px and phone refinements under 640px.

## Known limitations / ideas for a later pass

- The MIDI synth is deliberately lightweight; instrument timbres are approximations, not General MIDI soundfont quality.
- The audio unlock listener is one-shot; if a browser creates a suspended context without a recognised gesture, toggling Sound off/on resumes it.
- Mobile pin labels can crowd the panorama on very narrow screens; a future pass could replace overlay labels with a numbered legend below 420px.
- No automated browser test suite is checked in; `shots/` documents the smoke path: start → accept letter → let Albert decide → outcome → kibbutz hub → two pins → evening meeting.
