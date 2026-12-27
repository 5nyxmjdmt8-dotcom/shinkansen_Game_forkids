"""Generate the English audio library from src/data/sentences.json.

Every clip is an ordinary mp3, so any of them can be replaced by a human
recording: `use` it as below, or save it over the file of the same name.

    public/audio/en/normal/<sentence id>.mp3
    public/audio/en/slow/<sentence id>.mp3      the same take, slowed down
    public/audio/en/words/<word>.mp3

One woman speaks everything. Her voice is in tools/voice: a preschool teacher
talking to a small child, lively in one recording and hushed in the other. The
model carries on from there, so it finds the melody of each sentence by itself;
pitch and rhythm are never edited. Takes differ, as a person's would, so make
several and keep the best one.

Setup (Qwen3-TTS is Apache-2.0; the model, 4.5 GB, comes from Hugging Face):
    pip install qwen-tts soundfile                     # ffmpeg must be on PATH
    python tools/generate_audio.py takes DIR [--only id,id] [--count 6] [--words]
    python tools/generate_audio.py use <id> DIR/<id>.3.wav [--words]
"""
import argparse, json, re, subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/audio/en"
VOICE = ROOT / "tools/voice"
MODEL = "Qwen/Qwen3-TTS-12Hz-1.7B-Base"
LIVELY = "Hi there! Are you ready? Here we go! Wow, look at that! It's a big, big train!"
HUSHED = LIVELY + " Shh... it's very quiet in here."
# Spoken in the hushed voice: the dark tunnel and the sleeping dinosaur.
QUIET = {"lets_go_into_the_tunnel", "its_dark", "the_dinosaur_is_sleeping", "lets_go_slowly"}
# Written the way they should sound, where the plain text came out a little flat.
SPOKEN = {
    "up_the_hill": "Up the hill?!",
    "up_up_up": "Up, up, up?!",
    "wash_wash_wash": "Wash! Wash! Wash!!",
}
SLOW = 0.74
BATCH = 8


def word_key(word):
    """Must match wordKey() in src/lib/content.ts."""
    if word != "I" and re.fullmatch(r"[A-Z]|[A-Za-z][!?.,]", word):
        return "letter_" + word[0].lower()
    return re.sub(r"[^a-z]", "", word.lower())


def lines(words):
    """What to say, by clip name."""
    texts = {k: s["text"] for k, s in json.loads((ROOT / "src/data/sentences.json").read_text("utf-8")).items()}
    if not words:
        return {**texts, **SPOKEN}
    return {word_key(w): w.strip("!?,.").capitalize() + "." for t in texts.values() if " " in t for w in t.split()}


def takes(folder, only, count, words):
    import soundfile as sf
    import torch
    from qwen_tts import Qwen3TTSModel

    model = Qwen3TTSModel.from_pretrained(MODEL, dtype=torch.bfloat16)
    texts = lines(words)
    chosen = only or [k for k in texts if k != "shh"]  # "Shh!" is a noise, not speech
    folder.mkdir(parents=True, exist_ok=True)
    for quiet in (True, False):
        ids = [k for k in chosen if (k in QUIET and not words) == quiet]
        if not ids:
            continue
        name, text = ("hushed", HUSHED) if quiet else ("lively", LIVELY)
        voice = model.create_voice_clone_prompt(ref_audio=str(VOICE / f"{name}.flac"), ref_text=text)
        jobs = [(k, n) for n in range(count) for k in ids]
        for i in range(0, len(jobs), BATCH):
            batch = jobs[i:i + BATCH]
            audio, rate = model.generate_voice_clone(
                text=[texts[k] for k, _ in batch], language=["English"] * len(batch),
                voice_clone_prompt=voice * len(batch), max_new_tokens=60)
            for (k, n), wave in zip(batch, audio):
                sf.write(folder / f"{k}.{n}.wav", wave, rate)
                print(folder / f"{k}.{n}.wav", flush=True)


def use(clip, source, words):
    """Trim the silence, even out the loudness and write the mp3s."""
    # The end is trimmed more gently, so that a soft last consonant survives.
    trim = ("silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.03,areverse,"
            "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.06,afade=t=in:d=0.04,areverse")
    for kind, tempo in [("words", 1)] if words else [("normal", 1), ("slow", SLOW)]:
        target = OUT / kind / f"{clip}.mp3"
        target.parent.mkdir(parents=True, exist_ok=True)
        plain = subprocess.run(
            ["ffmpeg", "-v", "error", "-i", str(source), "-af", f"{trim},atempo={tempo}", "-ar", "48000", "-ac", "1", "-f", "wav", "-"],
            check=True, capture_output=True).stdout
        seconds = len(plain) / 2 / 48000
        subprocess.run(
            ["ffmpeg", "-v", "error", "-y", "-i", "-", "-af",
             f"apad=whole_dur=1.2,loudnorm=I=-17:TP=-1.5:LRA=11,atrim=0:{seconds:.3f}",
             "-ar", "44100", "-b:a", "96k", str(target)], input=plain, check=True)
        print(f"{target}  {seconds:.2f}s")


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    commands = parser.add_subparsers(dest="command", required=True)
    make = commands.add_parser("takes")
    make.add_argument("folder", type=Path)
    make.add_argument("--only", default="")
    make.add_argument("--count", type=int, default=6)
    make.add_argument("--words", action="store_true", help="single words instead of sentences")
    keep = commands.add_parser("use")
    keep.add_argument("id")
    keep.add_argument("source", type=Path)
    keep.add_argument("--words", action="store_true")
    args = parser.parse_args()
    if args.command == "takes":
        takes(args.folder, [k for k in args.only.split(",") if k], args.count, args.words)
    else:
        use(args.id, args.source, args.words)


if __name__ == "__main__":
    main()
