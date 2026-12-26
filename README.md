# Shinkansen English Adventure

An English listening journey for children aged 4–7, made for iPad Safari (landscape first).
The child picks a real Shinkansen, rides it, and hears each English sentence at the moment it
happens on screen.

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
- `journeys.json`: track shape, tunnel position and `beats`. A beat's `cue` is the track position
  where its sentence is spoken; `holdAt` is how far the train may glide while the child is still
  listening; `times` is how often the sentence is said.
- `trains.json`, `alphabet.json`: trains and stations.

`npm test` fails if a sentence has no audio, or a beat no longer matches its scene.

## Audio

```
public/audio/en/normal/<sentence>.mp3
public/audio/en/slow/<sentence>.mp3
public/audio/en/words/<word>.mp3
```

The current clips are **synthesized**: American English, Kokoro voice `af_heart` (Apache-2.0),
made by `tools/generate_audio.py`. To use a human recording, save it over the file of the same
name and rebuild. Installed copies pick up changed files after the next build is deployed.

Slow clips are spoken slowly by the voice, not stretched versions of the normal ones.
