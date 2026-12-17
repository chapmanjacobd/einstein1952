#!/usr/bin/env python3
"""Compose four original loops and write real Standard MIDI Files for the game."""
import base64, json, os, struct

PPQ = 480
ROOT = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(ROOT, "build")
JS_OUT = os.path.join(ROOT, "src", "midi_data.js")

def vlq(n: int) -> bytes:
    out = [n & 0x7F]
    n >>= 7
    while n:
        out.append((n & 0x7F) | 0x80)
        n >>= 7
    return bytes(reversed(out))

def meta(kind, data):
    return bytes([0xFF, kind]) + vlq(len(data)) + data

def track_chunk(events):
    # events: list of (tick, order, bytes)
    events = sorted(events, key=lambda e: (e[0], e[1]))
    body = bytearray()
    last = 0
    for tick, _, data in events:
        tick = max(tick, last)
        body += vlq(tick - last) + data
        last = tick
    body += vlq(0) + meta(0x2F, b"")
    return b"MTrk" + struct.pack(">I", len(body)) + bytes(body)

class Song:
    def __init__(self, name, bpm, beats_per_bar=4, ppq=PPQ):
        self.name = name
        self.bpm = bpm
        self.ppq = ppq
        self.beats_per_bar = beats_per_bar
        self.tracks = []
        self.tempo = int(round(60_000_000 / bpm))
        self.length_ticks = 0

    def add_track(self, name, channel, program=None, notes=(), swing=False):
        """notes: (start_beat, dur_beats, midi_pitch, velocity)"""
        ev = []
        ev.append((0, 0, meta(0x03, name.encode("ascii"))))
        if program is not None and channel != 9:
            ev.append((0, 1, bytes([0xC0 | channel, program])))
        for start, dur, pitch, vel in notes:
            s = start
            d = dur
            if swing and abs((s * 2) - round(s * 2)) < 1e-6 and int(round(s * 2)) % 2 == 1:
                s += 0.14
            t0 = max(0, int(round(s * self.ppq)))
            t1 = max(t0 + 10, int(round((s + max(0.05, d)) * self.ppq)))
            ev.append((t0, 3, bytes([0x90 | channel, int(pitch), max(1, min(127, int(vel)))])))
            ev.append((t1, 2, bytes([0x80 | channel, int(pitch), 0])))
            self.length_ticks = max(self.length_ticks, t1)
        self.tracks.append((name, ev))

    def write(self, path):
        conductor = [
            (0, 0, meta(0x03, self.name.encode("ascii"))),
            (0, 1, meta(0x51, struct.pack(">I", self.tempo)[1:])),
            (0, 2, meta(0x58, bytes([4, 2, 24, 8]))),
            (0, 3, meta(0x59, bytes([0xFF, 0]))),
        ]
        chunks = [track_chunk(conductor)]
        for _, ev in self.tracks:
            chunks.append(track_chunk(ev))
        with open(path, "wb") as f:
            f.write(b"MThd" + struct.pack(">IHHH", 6, 1, len(chunks), self.ppq))
            for c in chunks:
                f.write(c)

# note helpers ---------------------------------------------------------------
N = {}
names = {"C":0,"C#":1,"Db":1,"D":2,"D#":3,"Eb":3,"E":4,"F":5,"F#":6,"Gb":6,"G":7,"G#":8,"Ab":8,"A":9,"A#":10,"Bb":10,"B":11}
for octv in range(0, 9):
    for nm, pc in names.items():
        N[f"{nm}{octv}"] = 12 * (octv + 1) + pc

def p(x): return N[x] if isinstance(x, str) else x

def note(start, dur, pitch, vel=72):
    return (start, dur, p(pitch), vel)

def seq(start, spec, vel=72):
    """spec: list of (pitch, dur) or (pitch, dur, vel), consecutive."""
    out, t = [], start
    for item in spec:
        pitch, dur = item[0], item[1]
        v = item[2] if len(item) > 2 else vel
        if pitch is not None:
            out.append(note(t, dur, pitch, v))
        t += dur
    return out

def arp_bar(bar, chord, pattern, step=0.5, vel=56, dur=None, accents=()):
    """chord: list of midi pitches; pattern indices into chord (or 'off')."""
    out = []
    base = bar * 3 if False else bar
    for i, idx in enumerate(pattern):
        if idx is None:
            continue
        v = vel + (10 if i in accents else 0)
        out.append(note(base + i * step, dur if dur else step * 0.88, chord[idx], v))
    return out

# ============================================================================
# 1. TITLE — "Jerusalem, 1952" — 3/4, 84 BPM, 24 bars, D Freygish
# ============================================================================
def make_title():
    s = Song("Jerusalem, 1952", 84, 3)
    bpb = 3
    chords = {
        "Dm":  [N["D2"], N["A2"], N["D3"], N["F3"], N["A3"], N["D4"]],
        "Gm":  [N["G2"], N["D3"], N["G3"], N["Bb3"], N["D4"], N["G4"]],
        "Eb":  [N["Eb2"], N["Bb2"], N["Eb3"], N["G3"], N["Bb3"], N["Eb4"]],
        "Cm":  [N["C2"], N["G2"], N["C3"], N["Eb3"], N["G3"], N["C4"]],
    }
    prog = ["Dm","Dm","Gm","Dm","Eb","Dm","Cm","Dm",
            "Gm","Dm","Eb","Cm","Dm","Gm","Eb","Dm",
            "Dm","Dm","Gm","Dm","Eb","Dm","Cm","Dm"]
    piano = []
    pat = [0, 2, 3, 4, 3, 2]
    for bar, ch in enumerate(prog):
        c = chords[ch]
        piano += arp_bar(bar * 3, c, pat, vel=50, accents=(0,))
    # high piano answers in B section
    for bar in range(8, 16):
        t = bar * 3
        root = chords[prog[bar]][3] + 12
        piano += [note(t + 0.0, 0.5, chords[prog[bar]][5] + 12, 39), note(t + 2.0, 0.5, root + 12, 35)]
    bass = []
    for bar, ch in enumerate(prog):
        root = chords[ch][0]
        bass += [note(bar * 3 + 0.0, 1.8, root - 12, 74), note(bar * 3 + 1.5, 0.7, root - 5, 52), note(bar * 3 + 2.25, 0.65, root, 55)]
    strings = []
    for bar, ch in enumerate(prog):
        c = chords[ch]
        for i in (2, 3, 4):
            strings.append(note(bar * 3, 2.9, c[i], 36))
    # Clarinet melody
    mel = []
    A = [
        [("A4",.5),("D5",1.5),("Eb5",.5),("D5",.5)],
        [("C5",1),("Bb4",.5),("A4",1.5)],
        [("G4",.5),("Bb4",.5),("D5",1),("C5",.5),("Bb4",.5)],
        [("A4",2),("G4",.5),("F#4",.5)],
        [("G4",.5),("Bb4",.5),("Eb5",1),("D5",.5),("C5",.5)],
        [("D5",1),("C5",.5),("Bb4",.5),("A4",1)],
        [("G4",.5),("C5",.5),("Eb5",1),("D5",.5),("C5",.5)],
        [("D5",2.5)],
    ]
    B = [
        [("D5",.5),("G5",1.5),("F#5",.5),("G5",.5)],
        [("A5",1),("G5",.5),("F#5",.5),("D5",1)],
        [("Eb5",1),("G5",1),("Bb5",.5),("A5",.5)],
        [("G5",1),("F#5",.5),("Eb5",.5),("D5",1)],
        [("A4",.5),("D5",.5),("F#5",.5),("A5",.5),("G5",.5),("F#5",.5)],
        [("G5",1),("Bb5",.5),("A5",.5),("G5",1)],
        [("Eb5",.5),("G5",.5),("C5",.5),("Eb5",.5),("D5",.5),("C5",.5)],
        [("D5",2.5)],
    ]
    A2 = list(A)
    A2[7] = [("D5",1.5),("C5",.5),("Bb4",.5)]
    for sec_i, sec in enumerate((A, B, A2)):
        for bar_i, spec in enumerate(sec):
            start = (sec_i * 8 + bar_i) * 3
            mel += seq(start, [(q, d, 82) for q, d in spec])
    # add grace-note ornaments / echoes
    mel += [note(24+0.42, .12, "C#5", 55), note(48+0.42, .12, "Eb5", 55)]
    s.add_track("Clarinet", 0, 71, mel)
    s.add_track("Piano", 1, 0, piano)
    s.add_track("Bass", 2, 32, bass)
    s.add_track("Strings", 3, 48, strings)
    return s

# ============================================================================
# 2. DESK — "The President's Desk" — 4/4, 104 BPM, 16 bars, D minor swing
# ============================================================================
def make_desk():
    s = Song("The President's Desk", 104, 4)
    CH = {
        "Dm6": [N["D3"], N["F3"], N["A3"], N["B3"]],
        "Gm6": [N["G2"], N["Bb2"], N["D3"], N["E3"]],
        "A7":  [N["A2"], N["C#3"], N["E3"], N["G3"]],
        "Bb7": [N["Bb2"], N["D3"], N["F3"], N["Ab3"]],
    }
    prog = ["Dm6","Gm6","Dm6","A7","Dm6","Bb7","A7","Dm6"] * 2
    piano = []
    for bar, ch in enumerate(prog):
        t = bar * 4
        c = CH[ch]
        hits = [(0.0, 0.7, [c[1], c[2], c[3]], 58),
                (1.34, 0.5, [c[1], c[2], c[3]], 48),
                (2.0, 0.7, [c[0], c[2], c[3]], 56),
                (3.34, 0.5, [c[1], c[2], c[3]], 44)]
        for off, dur, pitches, vel in hits:
            for q in pitches:
                piano.append(note(t + off, dur, q, vel))
        piano.append(note(t, 1.0, c[0] - 12, 46))
    bass_lines = {
        "Dm6": ["D2", "F2", "A2", "B2"],
        "Gm6": ["G2", "Bb2", "D3", "A2"],
        "A7":  ["A2", "C#3", "E3", "G3"],
        "Bb7": ["Bb2", "D3", "F3", "Ab2"],
    }
    bass = []
    for bar, ch in enumerate(prog):
        line = bass_lines[ch]
        for i, nm in enumerate(line):
            bass.append(note(bar * 4 + i, 0.9, nm, 88 if i == 0 else 76))
    strings = []
    for bar, ch in enumerate(prog):
        c = CH[ch]
        for q in (c[1], c[2], c[3]):
            strings.append(note(bar * 4, 3.8, q + 12, 25))
    clar = []
    A = [
        [("D4",1.0),("F4",.5),("A4",1.5),("G4",.5),("F4",.5)],
        [("E4",.5),("D4",1.0),(None,.5),("D4",.5),("F4",.5),("G4",.5),("A4",.5)],
        [("Bb4",1.0),("A4",.5),("G4",.5),("F4",1.0),("D4",1.0)],
        [("E4",1.0),("F4",.5),("E4",.5),("C#4",1.5),(None,.5)],
        [("D4",.5),("F4",.5),("A4",.5),("C5",.5),("Bb4",.5),("A4",.5),("G4",.5),("F4",.5)],
        [("D4",.5),("F4",.5),("Bb4",1.0),("A4",.5),("G4",.5),("F4",.5),("D4",.5)],
        [("E4",.5),("G4",.5),("Bb4",.5),("A4",.5),("G4",.5),("F4",.5),("E4",.5),("C#4",.5)],
        [("D4",2.0),(None,.5),("A4",.5),("D5",.5),("C5",.5)],
    ]
    B = [
        [("D5",1.5),("C5",.5),("A4",.5),("F4",.5),("G4",.5),("A4",.5)],
        [("Bb4",1.0),("A4",.5),("G4",.5),("E4",1.0),("D4",1.0)],
        [("F4",.5),("A4",.5),("D5",.5),("C5",.5),("Bb4",.5),("A4",.5),("G4",.5),("F4",.5)],
        [("E4",1.0),("G4",.5),("Bb4",.5),("A4",1.5),(None,.5)],
        [("D5",.5),("D5",.5),("C5",.5),("A4",.5),("F4",.5),("A4",.5),("C5",.5),("Bb4",.5)],
        [("Bb4",1.0),("D5",.5),("F5",.5),("D5",.5),("Bb4",.5),("A4",.5),("G4",.5)],
        [("E4",.5),("A4",.5),("C#5",.5),("Bb4",.5),("A4",.5),("G4",.5),("E4",.5),("C#4",.5)],
        [("D4",2.5),(None,1.5)],
    ]
    for bar_i, spec in enumerate(A + B):
        start = bar_i * 4
        clar += seq(start, [(q, d, 80) for q, d in spec])
    # drums channel 9
    dr = []
    for bar in range(16):
        t = bar * 4
        # ride
        for b in range(4):
            dr.append(note(t + b, .2, 51, 58 if b in (1, 3) else 46))
        # hi-hat pedal on 2 and 4
        dr += [note(t + 1, .15, 44, 54), note(t + 3, .15, 44, 54)]
        # brushes / snare on 2 and 4, ghost notes
        dr += [note(t + 1, .25, 40, 42), note(t + 3, .25, 40, 48), note(t + 2.66, .15, 38, 24)]
        # feathered kick
        dr += [note(t, .25, 36, 46), note(t + 2, .25, 36, 40)]
    s.add_track("Clarinet", 0, 71, clar, swing=True)
    s.add_track("Piano", 1, 0, piano)
    s.add_track("Bass", 2, 32, bass)
    s.add_track("Strings", 3, 48, strings)
    s.add_track("Drums", 9, None, dr)
    return s

# ============================================================================
# 3. KIBBUTZ — "Beneath the Galilee Sky" — 4/4, 92 BPM, 16 bars, E Freygish
# ============================================================================
def make_kibbutz():
    s = Song("Beneath the Galilee Sky", 92, 4)
    CH = {
        "Em": [N["E2"], N["B2"], N["E3"], N["G3"], N["B3"], N["E4"]],
        "F":  [N["F2"], N["C3"], N["F3"], N["A3"], N["C4"], N["F4"]],
        "Dm": [N["D2"], N["A2"], N["D3"], N["F3"], N["A3"], N["D4"]],
        "Am": [N["A2"], N["E3"], N["A3"], N["C4"], N["E4"], N["A4"]],
    }
    prog = ["Em","F","Em","Dm","Em","Am","F","Em"] * 2
    pluck = []
    for bar, ch in enumerate(prog):
        c = CH[ch]
        pat = [0, 1, 2, 3, 4, 3, 2, 1]
        for i, idx in enumerate(pat):
            pluck.append(note(bar * 4 + i * 0.5, 0.42, c[idx], 70 if i in (0, 4) else 58))
    bass = []
    for bar, ch in enumerate(prog):
        root, fifth = CH[ch][0], CH[ch][1]
        bass += [note(bar * 4, 1.8, root - 12 if root - 12 >= 28 else root, 82),
                 note(bar * 4 + 2, 1.5, root, 66),
                 note(bar * 4 + 3.5, 0.45, fifth, 60)]
    strings = []
    for bar, ch in enumerate(prog):
        c = CH[ch]
        for q in (c[2], c[3], c[4]):
            strings.append(note(bar * 4, 3.8, q, 30))
    A = [
        [("E4",1.0),("F4",.5),("G#4",.5),("A4",1.0),("B4",1.0)],
        [("C5",1.0),("B4",.5),("A4",.5),("G#4",1.0),("F4",1.0)],
        [("E4",1.0),("G#4",.5),("B4",.5),("C5",1.0),("B4",.5),("A4",.5)],
        [("G#4",.5),("F4",.5),("E4",1.0),("D4",1.0),("F4",1.0)],
        [("E4",.5),("B4",.5),("E5",1.0),("D5",.5),("C5",.5),("B4",1.0)],
        [("A4",.5),("C5",.5),("E5",1.0),("D5",.5),("C5",.5),("B4",1.0)],
        [("C5",.5),("A4",.5),("F4",.5),("A4",.5),("C5",.5),("B4",.5),("A4",.5),("G#4",.5)],
        [("E4",2.0),(None,.5),("E4",.5),("F4",.5),("G#4",.5)],
    ]
    B = [
        [("B4",1.0),("E5",1.0),("D5",.5),("C5",.5),("B4",1.0)],
        [("C5",1.0),("A4",.5),("F4",.5),("A4",.5),("C5",.5),("B4",.5),("G#4",.5)],
        [("E4",.5),("G#4",.5),("B4",.5),("E5",.5),("D5",.5),("C5",.5),("B4",.5),("G#4",.5)],
        [("F4",.5),("A4",.5),("D5",.5),("C5",.5),("A4",.5),("F4",.5),("D4",.5),("F4",.5)],
        [("E4",.5),("B4",.5),("E5",.5),("F5",.5),("E5",.5),("D5",.5),("C5",.5),("B4",.5)],
        [("A4",.5),("C5",.5),("E5",.5),("C5",.5),("B4",.5),("A4",.5),("G#4",.5),("F4",.5)],
        [("E4",.5),("F4",.5),("G#4",.5),("A4",.5),("B4",.5),("C5",.5),("D5",.5),("C5",.5)],
        [("B4",1.0),("G#4",1.0),("E4",2.0)],
    ]
    clar = []
    for bar_i, spec in enumerate(A + B):
        clar += seq(bar_i * 4, [(q, d, 80) for q, d in spec])
    # answer phrases on pluck (high, soft) in second half
    for bar in range(8, 16):
        t = bar * 4
        c = CH[prog[bar]]
        pluck += [note(t + 3.0, .4, c[5] + 12, 50), note(t + 3.5, .4, c[4] + 12, 46)]
    dr = []
    for bar in range(16):
        t = bar * 4
        dr += [note(t, .3, 36, 72), note(t + 1.5, .2, 36, 44), note(t + 2.5, .2, 36, 54)]
        dr += [note(t + .5, .15, 54, 38), note(t + 1.5, .15, 54, 42), note(t + 2.5, .15, 54, 40), note(t + 3.5, .15, 54, 46)]
        dr += [note(t + 2, .25, 38, 34)]
        if bar % 4 == 3:
            dr += [note(t + 3.0, .15, 38, 32), note(t + 3.25, .15, 38, 40)]
    s.add_track("Clarinet", 0, 71, clar)
    s.add_track("Pluck", 1, 45, pluck)
    s.add_track("Bass", 2, 32, bass)
    s.add_track("Strings", 3, 48, strings)
    s.add_track("Percussion", 9, None, dr)
    return s

# ============================================================================
# 4. FINALE — "The Unified Field" — 3/4, 80 BPM, 24 bars, D minor -> D major
# ============================================================================
def make_finale():
    s = Song("The Unified Field", 80, 3)
    CH = {
        "Dm":  [N["D2"], N["A2"], N["D3"], N["F3"], N["A3"], N["D4"]],
        "Gm":  [N["G2"], N["D3"], N["G3"], N["Bb3"], N["D4"], N["G4"]],
        "C":   [N["C2"], N["G2"], N["C3"], N["E3"], N["G3"], N["C4"]],
        "F":   [N["F2"], N["C3"], N["F3"], N["A3"], N["C4"], N["F4"]],
        "Bb":  [N["Bb2"], N["F3"], N["Bb3"], N["D4"], N["F4"], N["Bb4"]],
        "A7":  [N["A2"], N["E3"], N["A3"], N["C#4"], N["E4"], N["G4"]],
        "D":   [N["D2"], N["A2"], N["D3"], N["F#3"], N["A3"], N["D4"]],
    }
    prog = ["Dm","Gm","C","F","Bb","Gm","A7","Dm",
            "Dm","Gm","C","F","Bb","Gm","A7","Dm",
            "Bb","C","Dm","Gm","Bb","C","A7","D"]
    piano = []
    pat = [0, 2, 3, 4, 3, 2]
    for bar, ch in enumerate(prog):
        c = CH[ch]
        piano += arp_bar(bar * 3, c, pat, vel=55, accents=(0,))
    bass = []
    for bar, ch in enumerate(prog):
        root = CH[ch][0]
        bass += [note(bar * 3, 1.8, root - 12 if root - 12 >= 26 else root, 74),
                 note(bar * 3 + 1.5, 0.7, root - 5 if root - 5 >= 26 else root, 54),
                 note(bar * 3 + 2.25, 0.65, root, 56)]
    strings = []
    for bar, ch in enumerate(prog):
        c = CH[ch]
        for q in c[1:6]:
            strings.append(note(bar * 3, 2.9, q, 34))
    # bell arpeggio on final bars
    bell = []
    for bar in (21, 22, 23):
        c = CH[prog[bar]]
        bell += [note(bar * 3 + 0.0, 1.0, c[3] + 24, 44), note(bar * 3 + 1.0, 1.0, c[4] + 12, 40), note(bar * 3 + 2.0, 1.2, c[5] + 12, 38)]
    A = [
        [("A4",1.0),("D5",1.0),("F5",1.0)],
        [("G5",1.5),("F5",.5),("D5",1.0)],
        [("E5",1.0),("C5",.5),("E5",.5),("G5",1.0)],
        [("F5",1.5),("A5",.5),("F5",1.0)],
        [("D5",1.0),("F5",1.0),("Bb5",1.0)],
        [("A5",1.0),("G5",.5),("F5",.5),("D5",1.0)],
        [("E5",.5),("G5",.5),("Bb5",.5),("A5",.5),("G5",.5),("E5",.5)],
        [("D5",2.0),(None,1.0)],
    ]
    B = [
        [("D5",.5),("F5",.5),("A5",1.0),("G5",.5),("F5",.5)],
        [("Bb5",1.5),("A5",.5),("G5",1.0)],
        [("E5",.5),("G5",.5),("C6",1.0),("Bb5",.5),("G5",.5)],
        [("A5",1.0),("F5",.5),("A5",.5),("C6",1.0)],
        [("Bb5",1.0),("A5",.5),("G5",.5),("F5",1.0)],
        [("G5",1.0),("D5",.5),("G5",.5),("Bb5",1.0)],
        [("A5",.5),("G5",.5),("E5",.5),("C#5",.5),("E5",.5),("G5",.5)],
        [("D5",2.5),(None,.5)],
    ]
    C = [
        [("D5",1.0),("F5",1.0),("Bb5",1.0)],
        [("C6",1.5),("Bb5",.5),("G5",1.0)],
        [("A5",1.0),("F5",.5),("A5",.5),("D6",1.0)],
        [("Bb5",1.0),("A5",.5),("G5",.5),("D5",1.0)],
        [("F5",.5),("Bb5",.5),("D6",1.0),("C6",.5),("Bb5",.5)],
        [("E5",.5),("G5",.5),("C6",.5),("Bb5",.5),("A5",.5),("G5",.5)],
        [("A5",1.0),("G5",.5),("E5",.5),("C#5",1.0)],
        [("D5",2.5)],
    ]
    clar = []
    for bar_i, spec in enumerate(A + B + C):
        clar += seq(bar_i * 3, [(q, d, 80) for q, d in spec])
    s.add_track("Clarinet", 0, 71, clar)
    s.add_track("Piano", 1, 0, piano)
    s.add_track("Bass", 2, 32, bass)
    s.add_track("Strings", 3, 48, strings)
    s.add_track("Bells", 4, 10, bell)
    return s

def b64(path):
    with open(path, "rb") as f:
        return base64.b64encode(f.read()).decode("ascii")

def main():
    os.makedirs(OUT, exist_ok=True)
    songs = {
        "title": make_title(),
        "desk": make_desk(),
        "kibbutz": make_kibbutz(),
        "finale": make_finale(),
    }
    meta = {}
    for key, song in songs.items():
        path = f"{OUT}/{key}.mid"
        song.write(path)
        # duration in seconds
        # bars = length / (ppq * beats_per_bar),  duration = bars * beats_per_bar * 60/bpm
        dur = song.length_ticks / song.ppq * 60.0 / song.bpm
        print(key, os.path.getsize(path), "bytes", round(dur, 2), "s", "tracks", len(song.tracks)+1)
        meta[key] = {"name": song.name, "bpm": song.bpm, "duration": round(dur, 2), "b64": b64(path)}
    with open(JS_OUT, "w", encoding="utf-8") as f:
        f.write("const MIDI_TRACKS = " + json.dumps(meta, indent=2) + ";\n")

if __name__ == "__main__":
    main()
