# Alan Magee picture/sound timeline. DUR is the measured
# voice.wav duration; every beat is anchored to words.json (sentence-by-sentence
# estimated timings) and sentences.json (exact sentence starts).
import json
import os
import wave

FPS = 30
_HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(_HERE)
VOICE = os.path.join(ROOT, "voice", "voice.wav")


def _voice_dur():
    with wave.open(VOICE, "rb") as w:
        return w.getnframes() / w.getframerate()


DUR = _voice_dur()                       # 67.599 s (measured)
TOTAL = int(round(DUR * FPS))
fr = lambda f: f / FPS

WORDS = json.load(open(os.path.join(ROOT, "voice", "words.json"), encoding="utf-8"))


def word_start(word, occurrence=0):
    """start time of the n-th occurrence of a word in words.json"""
    hits = [w for w in WORDS if w["word"] == word]
    return float(hits[occurrence]["start"])


def word_end(word, occurrence=0):
    hits = [w for w in WORDS if w["word"] == word]
    return float(hits[occurrence]["end"])


# sentence starts (exact, from sentences.json) -- the reliable anchors
SENT = {0: 0.0, 1: 4.203, 2: 9.848, 3: 13.497, 4: 17.561, 5: 22.236, 6: 25.635, 7: 28.59, 8: 31.018, 9: 34.361, 10: 37.594, 11: 40.993, 12: 45.64, 13: 49.76, 14: 53.186}

# ---- anchors from the narration (words.json / sentences.json) ----
# Legacy names kept so music.py / sfx.py / mix.py need no structural changes.
HOOK_END = SENT[1]                       # setting: Saint-Nazaire
SETTING_END = SENT[3]  # anti-aircraft fire
HOOP = SENT[2]
SLIP = SENT[2]  # seventh mission
BURST_SENT = 18.121
BURST = 14.387  # turret wrecked
NOWARN = SENT[5]
BLAST = 18.121  # wing torn away
WALL = 21.679  # thrown clear
GALLONS = 22.381  # the long fall
WAVE = SENT[6]  # luckily, station below
TEA = 31.501  # glass shattered
WAKE = SENT[12]  # hospital / POW
SNAP = 31.501  # glass roof
DIED2 = SENT[14]
LUCKILY = SENT[6]
UNLUCKY = SENT[7]
VAT = SENT[9]  # snow analogy
HOOPS = SENT[9]
STRAIN = SENT[10]  # surface gives way
BALLOON = SENT[11]  # breaking roof
POP = 43.997  # breaking panes
AFTER = SENT[12]  # treated / POW / freed
CENTURY = SENT[13]
THEATRE = SENT[14]  # memorial callback
STILL = SENT[14]
END = DUR

# music dropout: silent from the wing hit through the fall and glass roof,
# returning at "alive" on the station floor.
QUAKE = BURST_SENT
DROPOUT_START = QUAKE
RETURN = 33.072  # alive (music returns)
CRASH = SNAP
BOWL_ANALOGY = BALLOON
LAKE = THEATRE

# music sections (name, start, end) — also the mix level-automation sections.
# "action" is the 2 s build into the burst (snare roll into the dead stop);
# the burst itself is the dropout.
SECTIONS = [
    ("hook", 0.0, HOOK_END),
    ("setting", HOOK_END, SETTING_END),
    ("action", SETTING_END, QUAKE),
    ("dropout", QUAKE, RETURN),
    ("return", RETURN, BOWL_ANALOGY),
    ("bowl", BOWL_ANALOGY, AFTER),
    ("consequence", AFTER, LAKE),
    ("callback", LAKE, DUR),
]


def words(path):
    return json.load(open(path, encoding="utf-8"))
