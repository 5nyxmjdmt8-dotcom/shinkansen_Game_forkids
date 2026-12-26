# Super Shinkansen Adventure

An English listening adventure for children aged 3–4, made for iPad Safari (landscape first).
The child pulls a real Shinkansen along with a finger, chooses the way, and clears each section
with one big touch. Every sentence is heard at the moment it happens on screen.

```
GO! ─ Which way? ─┬─ bridge: over the bridge ─ dark tunnel ─ under the sea ─ elephants ─ dinosaur ─┬─ Rainbow Station
                  └─ hill:   up and down ─ ice wall ─ rainbow jump ─ waterfall wash ───────────────┘
```

Nothing can be failed. A child who does nothing is shown and told where to touch, twice; then the
story goes on by itself. Speaking the word also works when a grown-up has switched the microphone
on in the pause screen (off by default: browsers may send speech to their maker's servers).

| Page | What it is |
| --- | --- |
| `index.html` | English adventure (React + TypeScript, `src/`) |
| `tracing.html` | The original Korean letter-tracing game (`src/tracing/`), unchanged apart from a link |

## Commands

```
npm install
npm run dev       # http://127.0.0.1:5173
npm test          # content and ride-timing tests
npm run build     # type-check and build to dist/
npm run preview   # serve dist/ on http://127.0.0.1:4173
```

## Changing content

Content lives in `src/data/*.json`, separate from the components.

- `sentences.json`: every sentence with its Korean meaning. The key is also the audio file name.
- `journey.json`: the fork, and for each route the shape of the track and its `beats`. A beat's
  sentences (`say`) are spoken when the train's nose reaches `cue`; `holdAt` is how far the train may
  glide while the child is still listening. A `gate` stops the train until the child acts:
  `taps` touches, each answered by `each`, then `cheer`. With `tiptoe`, each touch moves the train part of the way. `auto` stretches are travelled without pulling.
- `trains.json`: trains.

Scenery is placed in `src/components/JourneyScene/episodes.tsx` to match those positions.

`npm test` fails if a sentence has no audio, a sentence is unused, or a route cannot be finished.

## Audio

```
public/audio/en/normal/<sentence>.mp3
public/audio/en/slow/<sentence>.mp3
public/audio/en/words/<word>.mp3
```

The current clips are **synthesized**: American English, Kokoro voice `af_heart` (Apache-2.0),
made by `tools/generate_audio.py`. To use a human recording, save it over the file of the same
name and rebuild. Installed copies pick up changed files after the next build is deployed.

The melody of each sentence is directed by hand in `tools/intonation.json`: for every word, the pitch
it starts and ends on and how far its vowel is stretched. "Up the hill!" climbs, "Down the hill!"
falls. To change how a sentence sounds, edit its numbers and run the tool with `--only <sentence>`.

Slow clips are spoken slowly by the voice, not stretched versions of the normal ones.
