"""Generate the English audio library from src/data/sentences.json.

Every clip is an ordinary mp3, so any of them can be replaced by a human
recording: save it over the file of the same name and rebuild.

    public/audio/en/normal/<sentence id>.mp3
    public/audio/en/slow/<sentence id>.mp3
    public/audio/en/words/<word>.mp3

Setup (Kokoro is Apache-2.0; model files are on the kokoro-onnx releases page):
    pip install kokoro-onnx soundfile numpy      # ffmpeg must be on PATH
    python tools/generate_audio.py --models DIR [--only id,id] [--missing]
"""
import argparse, json, re, subprocess, tempfile
from pathlib import Path
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/audio/en"
VOICE = "af_heart"
CARRIER = ("Listen to this one.", "... Now say it again.")
LEAD_IN_HOPS = 118  # length of the first carrier sentence at speed 1, in 10 ms steps
SPEED = {"normal": 0.8, "slow": 0.52, "words": 0.75}

# Phonemes for text the model would otherwise misread or clip when it stands alone.
SENTENCE_PHONEMES = {"letter_a": "ˈeɪ."}
WORD_PHONEMES = {"a": "ˈʌ.", "an": "ˈæn.", "the": "ðˈʌ.", "of": "ˈʌv."}


def word_key(word):
    """Must match wordKey() in src/lib/content.ts."""
    return re.sub(r"[^a-z]", "", word.lower())


def cut_from_carrier(audio, rate, speed):
    """Return the phrase between the two long pauses of the carrier text.

    On its own, a very short or slow utterance often gets a stray syllable
    ("two" -> "a-two"). Spoken in the middle of a longer text it is clean.
    """
    hop = rate // 100
    level = np.array([np.sqrt((audio[i:i + hop] ** 2).mean())
                      for i in range(0, len(audio) - hop, hop)])
    quiet = level < level.max() * 0.03
    gaps, start = [], None
    for i, q in enumerate(quiet):
        if q and start is None:
            start = i
        elif not q and start is not None:
            if start > 0:
                gaps.append((i - start, start, i))
            start = None
    # The lead-in is always the same words, so its end is predictable.
    lead_in = LEAD_IN_HOPS / speed
    before = max((g for g in gaps if abs(g[1] - lead_in) < lead_in * 0.12), default=None)
    after = max((g for g in gaps if before and g[1] > before[2]), default=None)
    if not after or before[0] < 10 or after[0] < 10:
        raise ValueError(f"no clear pauses: {sorted(gaps, reverse=True)[:3]}")
    return audio[(before[2] - 6) * hop:(after[1] + 14) * hop]


def trim(audio, rate):
    level = np.abs(audio)
    loud = np.flatnonzero(level > level.max() * 0.012)
    pad_in, pad_out = int(rate * 0.04), int(rate * 0.14)
    return audio[max(0, loud[0] - pad_in): loud[-1] + pad_out]


def write_mp3(audio, rate, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    audio = trim(audio, rate)
    seconds = len(audio) / rate
    with tempfile.NamedTemporaryFile(suffix=".wav") as tmp:
        sf.write(tmp.name, audio, rate)
        fade = f"afade=t=in:d=0.01,afade=t=out:st={max(0, seconds - 0.06):.3f}:d=0.06"
        subprocess.run(
            ["ffmpeg", "-v", "error", "-y", "-i", tmp.name, "-af",
             f"{fade},apad=whole_dur=1.2,loudnorm=I=-17:TP=-1.5:LRA=7,atrim=0:{seconds:.3f}",
             "-ar", "44100", "-ac", "1", "-b:a", "96k", str(path)], check=True)
    print(f"{path.relative_to(ROOT)}  {seconds:.2f}s")


def main():
    args = argparse.ArgumentParser()
    args.add_argument("--models", required=True, type=Path)
    args.add_argument("--only", default="", help="comma-separated sentence ids or words")
    args.add_argument("--missing", action="store_true", help="skip clips that exist")
    args.add_argument("--kinds", default="normal,slow,words")
    args = args.parse_args()
    kinds = args.kinds.split(",")
    only = set(filter(None, args.only.split(",")))
    kokoro = Kokoro(str(args.models / "kokoro-v1.0.onnx"), str(args.models / "voices-v1.0.bin"))
    say = lambda text: kokoro.tokenizer.phonemize(text, "en-us")
    before, after = map(say, CARRIER)
    sentences = json.loads((ROOT / "src/data/sentences.json").read_text("utf-8"))

    def make(kind, name, text, phonemes):
        path = OUT / kind / f"{name}.mp3"
        if kind not in kinds or (only and name not in only) or (args.missing and path.exists()):
            return
        audio, rate = kokoro.create(f"{before} {phonemes or say(text if text[-1] in "!?." else text + ".")} {after}", voice=VOICE,
                                    speed=SPEED[kind], lang="en-us",
                                    is_phonemes=True, trim=False)
        try:
            write_mp3(cut_from_carrier(audio, rate, SPEED[kind]), rate, path)
        except ValueError as problem:
            print(f"FAILED {kind}/{name}: {problem}")

    words = {}
    for sid, s in sentences.items():
        for kind in ("normal", "slow"):
            make(kind, sid, s["text"], SENTENCE_PHONEMES.get(sid))
        if " " in s["text"]:
            for w in s["text"].split():
                words[word_key(w)] = re.sub(r"[!?.,]", "", w)
    for key, word in sorted(words.items()):
        make("words", key, word + ".", WORD_PHONEMES.get(key))


if __name__ == "__main__":
    main()
