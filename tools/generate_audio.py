"""Generate the English audio library from src/data/sentences.json.

Every clip is an ordinary mp3, so any of them can be replaced by a human
recording: save it over the file of the same name and rebuild.

    public/audio/en/normal/<sentence id>.mp3
    public/audio/en/slow/<sentence id>.mp3
    public/audio/en/words/<word>.mp3

Left alone, the model reads short phrases flatly, so the melody of every
sentence is directed by hand in tools/intonation.json. Each word has
[start pitch, end pitch, vowel stretch]; pitch is in semitones above BASE_HZ.
"Up the hill!" climbs, "Down the hill!" falls.

Setup (Kokoro is Apache-2.0; model files are on the kokoro-onnx releases page):
    pip install kokoro-onnx onnx soundfile numpy      # ffmpeg must be on PATH
    python tools/generate_audio.py --models DIR [--only id,id] [--kinds normal,slow,words]
"""
import argparse, json, re, subprocess, tempfile
from pathlib import Path
import numpy as np
import onnx
import onnxruntime as ort
import soundfile as sf
from kokoro_onnx import Kokoro
from onnx import TensorProto, helper

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/audio/en"
VOICE = "af_heart"
RATE = 24000
FRAME = 600  # samples per duration step; pitch has two values per step
BASE_HZ = 190
# How much of the model's own small pitch movements to keep on top of the melody.
KEEP_DETAIL = 0.35
SPEED = 0.85
# Slow clips stretch vowels most, as a teacher does, so consonants stay crisp.
STRETCH = {"normal": (1.12, 1.05), "slow": (1.75, 1.3), "words": (1.25, 1.1)}
# Longer than this and one vowel starts to sound like two.
MAX_STRETCH = 2.3
WORD_MELODY = [6, -2, 1.2]
# The phrase is spoken between two exclamations; alone, it can get a stray first syllable.
CARRIER = ("wˈaʊ!", "tədˈɑː!")
PAUSE_STEPS = 14

WEAK_VOWELS = set("əɐᵊ")  # never drawn out: "tunnel" would turn into "tuh-nuh-nul"
VOWELS = set("aeiouæɑɐɒɔəɚɛɜɪʊʌᵻᵊAIOWYː")
WORD_PHONEMES = {"a": "ɐ", "an": "ɐn", "the": "ðə", "of": "əv", "at": "æt", "on": "ˈɔn", "is": "ɪz"}
SPECIAL_PHONEMES = {"brrr": "bɹɹˈɜːɹ", "uhoh": "ˈʌ, ˈoʊ", "hot": "hˈɑt"}
ALONE_PHONEMES = {"a": "ˈʌ", "an": "ˈæn", "the": "ðˈʌ", "of": "ˈʌv", "at": "ˈæt", "is": "ˈɪz"}
STOP_ENDINGS = set("ptkbdɡfvθðʧʤ")
HISS_ENDINGS = set("szʃʒ")


def word_key(word):
    """Must match wordKey() in src/lib/content.ts."""
    return re.sub(r"[^a-z]", "", word.lower())


def open_model(path, with_audio):
    """Load Kokoro with two extra inputs: a factor per phoneme length and per pitch value.

    Without audio only the planning half runs, which is much faster.
    """
    model = onnx.load(str(path))
    graph = model.graph

    def scale(tensor, name):
        for node in graph.node:
            for i, used in enumerate(node.input):
                if used == tensor:
                    node.input[i] = name + "_scaled"
        at = next(i for i, node in enumerate(graph.node) if tensor in node.output)
        graph.node.insert(at + 1, helper.make_node("Mul", [tensor, name], [name + "_scaled"]))
        graph.input.append(helper.make_tensor_value_info(name, TensorProto.FLOAT, None))

    scale("/encoder/Div_output_0", "length_factor")
    scale("/encoder/Squeeze_output_0", "pitch_factor")
    clip = next(n for n in graph.node if n.name == "/encoder/Clip").output[0]
    for tensor in (clip, "/encoder/Squeeze_output_0"):
        graph.output.append(helper.make_tensor_value_info(tensor, TensorProto.FLOAT, None))
    if not with_audio:
        del graph.output[0]
    return ort.InferenceSession(model.SerializeToString(), providers=["CPUExecutionProvider"])


class Director:
    def __init__(self, models):
        self.kokoro = Kokoro(str(models / "kokoro-v1.0.onnx"), str(models / "voices-v1.0.bin"))
        self.planner = open_model(models / "kokoro-v1.0.onnx", with_audio=False)
        self.speaker = open_model(models / "kokoro-v1.0.onnx", with_audio=True)
        self.voice = self.kokoro.get_voice_style(VOICE)

    def phonemes(self, word):
        spoken = self.kokoro.tokenizer.phonemize(re.sub(r"[!?.,]", "", word), "en-us")
        return spoken.strip()

    def run(self, session, tokens, lengths, pitch):
        return session.run(None, {
            "tokens": np.array([[0, *tokens, 0]], dtype=np.int64),
            "style": np.asarray(self.voice[len(tokens) - 1], dtype=np.float32),
            "speed": np.array([SPEED], dtype=np.float32),
            "length_factor": lengths.astype(np.float32),
            "pitch_factor": np.asarray(pitch, dtype=np.float32),
        })

    def speak(self, words, end, melody, kind, commas=()):
        """words: phonemes per word; melody: [start, end, stretch] per word."""
        text = CARRIER[0] + " "
        first = len(text)
        spans = []
        for i, word in enumerate(words):
            spans.append((len(text), len(text) + len(word)))
            text += word + (", " if i < len(commas) and commas[i] else " ")
        text = text[:-1] + end
        last = len(text) - 1
        text += " " + CARRIER[1]
        vocab = self.kokoro.tokenizer.vocab
        unknown = [c for c in text if c not in vocab]
        if unknown:
            raise ValueError(f"phonemes the model does not know: {unknown}")
        tokens = [vocab[c] for c in text]

        # Lengths. Index 0 is the padding token, so text position i is i + 1.
        vowel, consonant = STRETCH[kind]
        lengths = np.ones(len(tokens) + 2)
        for (a, b), (_, _, stretch) in zip(spans, melody):
            main = max(0, text[a:b].find("ˈ")) + a
            while text[main] not in VOWELS:
                main += 1
            for i in range(a, b):
                # Only the stressed vowel is drawn out further: "suuunny", not "suuunnyyy".
                if i > main and text[i] not in VOWELS:
                    stretch = 1
                full = text[i] in VOWELS and text[i] not in WEAK_VOWELS
                lengths[i + 1] = min(vowel * stretch, MAX_STRETCH) if full else consonant
        steps, raw = self.run(self.planner, tokens, lengths, [[1.0]])
        steps = steps.ravel()
        # One step each: a longer "!" turns into an audible breath.
        lengths[first - 1] = lengths[last + 1] = 0.01
        for i in (first - 1, last + 1):
            lengths[i + 1] *= PAUSE_STEPS / max(1.0, steps[i + 1])
        steps, raw = self.run(self.planner, tokens, lengths, [[1.0]])
        edges = np.concatenate([[0], np.cumsum(steps.ravel())]).astype(int)

        # Melody: a glide over each word's vowels, joined smoothly between words.
        raw = raw.ravel()
        times, targets = [], []
        for (a, b), (start, stop, _) in zip(spans, melody):
            vowels = [i for i in range(a, b) if text[i] in VOWELS]
            t0, t1 = 2 * edges[vowels[0] + 1], 2 * edges[vowels[-1] + 2]
            times += [t0 + 0.1 * (t1 - t0), t0 + 0.9 * (t1 - t0)]
            targets += [start, stop]
        frames = np.arange(len(raw))
        goal = np.interp(frames, times, targets)
        kernel = np.hanning(9) / np.hanning(9).sum()
        goal = np.convolve(np.pad(goal, 4, mode="edge"), kernel, "valid")
        voiced = raw > 60
        own = 12 * np.log2(np.maximum(raw, 60) / BASE_HZ)
        factor = np.ones(len(raw))
        for a, b in spans:
            part = np.zeros(len(raw), bool)
            part[2 * edges[a + 1]:2 * edges[b + 1]] = True
            part &= voiced
            if part.any():
                want = goal[part] + KEEP_DETAIL * (own[part] - np.median(own[part]))
                factor[part] = 2 ** ((want - own[part]) / 12)
        for i in (first - 1, last + 1):
            factor[2 * edges[i + 1]:2 * edges[i + 2]] = 0  # no voice in the pauses
        audio, _, _ = self.run(self.speaker, tokens, lengths, factor[None])

        # Start in the silence before the phrase. End where its last sound dies away,
        # because the model breathes out right after it; a final consonant keeps its release.
        audio = audio.ravel()
        begin = quietest(audio, edges[first + 1] - 6, edges[first + 1])
        done = edges[last + 1]
        if text[last - 1] in STOP_ENDINGS:
            finish = (done + 1) * FRAME
        elif text[last - 1] in HISS_ENDINGS:
            # Cut short, a hiss sounds like a "t": let it fade out instead.
            finish = (done + 1) * FRAME
            fade = np.linspace(1, 0, 6 * FRAME) ** 1.5
            audio[finish - len(fade):finish] *= fade
        else:
            finish = quietest(audio, done - 3, done)
        return audio[begin:finish]


def quietest(audio, start, stop):
    """Sample position of the quietest 25 ms between two duration steps, or the first of several."""
    hop = FRAME // 4
    level = [np.sqrt((audio[i:i + FRAME] ** 2).mean()) for i in range(start * FRAME, (stop - 1) * FRAME, hop)]
    return start * FRAME + hop * int(np.argmin(level)) + FRAME // 2


def hush(seconds):
    """"Shh!" The model cannot hold a hiss without sliding into a vowel, so this one is made from noise."""
    count = int(RATE * seconds)
    noise = np.random.default_rng(1).standard_normal(count)
    freq = np.fft.rfftfreq(count, 1 / RATE)
    # The two broad peaks of an English "sh".
    shape = np.exp(-(((freq - 2900) / 900) ** 2)) + 0.6 * np.exp(-(((freq - 5200) / 1500) ** 2))
    hiss = np.fft.irfft(np.fft.rfft(noise) * shape, count)
    t = np.linspace(0, 1, count)
    swell = np.interp(t, [0, 0.12, 0.35, 0.7, 1], [0, 0.8, 1, 0.7, 0])
    return 0.3 * swell * hiss / np.abs(hiss).max()


def trim(audio):
    loud = np.flatnonzero(np.abs(audio) > np.abs(audio).max() * 0.012)
    return audio[max(0, loud[0] - int(RATE * 0.04)):]


def write_mp3(audio, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    audio = trim(audio)
    seconds = len(audio) / RATE
    with tempfile.NamedTemporaryFile(suffix=".wav") as tmp:
        sf.write(tmp.name, audio, RATE)
        fade = f"afade=t=in:d=0.01,afade=t=out:st={max(0, seconds - 0.05):.3f}:d=0.05"
        subprocess.run(
            ["ffmpeg", "-v", "error", "-y", "-i", tmp.name, "-af",
             f"{fade},apad=whole_dur=1.2,loudnorm=I=-17:TP=-1.5:LRA=7,atrim=0:{seconds:.3f}",
             "-ar", "44100", "-ac", "1", "-b:a", "96k", str(path)], check=True)
    print(f"{path}  {seconds:.2f}s", flush=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--models", required=True, type=Path)
    parser.add_argument("--only", default="", help="comma-separated sentence ids or words")
    parser.add_argument("--kinds", default="normal,slow,words")
    args = parser.parse_args()
    only = set(filter(None, args.only.split(",")))
    kinds = args.kinds.split(",")
    director = Director(args.models)
    sentences = json.loads((ROOT / "src/data/sentences.json").read_text("utf-8"))
    melodies = json.loads((ROOT / "tools/intonation.json").read_text("utf-8"))

    singles = {}
    for sid, sentence in sentences.items():
        words = sentence["text"].split()
        if len(words) != len(melodies[sid]):
            raise SystemExit(f"{sid}: intonation.json needs one entry per word")
        if len(words) > 1:
            singles.update({word_key(w): w for w in words})
        if only and sid not in only:
            continue
        if sid == "shh":
            for kind in kinds:
                if kind != "words":
                    write_mp3(hush(1.3 if kind == "slow" else 0.9), OUT / kind / "shh.mp3")
            continue
        spoken = [WORD_PHONEMES.get(word_key(w)) or SPECIAL_PHONEMES.get(word_key(w)) or director.phonemes(w) for w in words]
        commas = [w.endswith(",") for w in words]
        end = sentence["text"][-1] if sentence["text"][-1] in "!?" else "!"
        for kind in kinds:
            if kind != "words":
                write_mp3(director.speak(spoken, end, melodies[sid], kind, commas), OUT / kind / f"{sid}.mp3")
    if "words" in kinds:
        for key, word in sorted(singles.items()):
            if not only or key in only:
                spoken = ALONE_PHONEMES.get(key) or director.phonemes(word)
                write_mp3(director.speak([spoken], ".", [WORD_MELODY], "words"), OUT / "words" / f"{key}.mp3")


if __name__ == "__main__":
    main()
