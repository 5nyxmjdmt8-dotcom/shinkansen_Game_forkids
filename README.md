# Super Shinkansen Adventure

An English listening adventure for children aged 3–4, made for iPad Safari (landscape first).
The child pulls a real Shinkansen along with a finger, picks an adventure by its picture (or on the way, at the fork), and clears each section
with one big touch. Every sentence is heard at the moment it happens on screen.

```
GO! ─ Which way? ─┬─ bridge: over the bridge ─ dark tunnel ─ under the sea ─ elephants ─ dinosaur ─ candy ─┬─ Rainbow Station
                  ├─ hill:   up and down ─ ice wall ─ rainbow jump ─ waterfall wash ─ outer space ─────────┤
                  └─ valley: down and up ─ pop the red, yellow, blue balloon ─ balloon flight ─────────────┘

GO! ─ farm, for two trains: a friend couples on ─ touch the cow, sheep, pig ─ push the rock together ─ mountain goat ─ Rainbow Station
GO! ─ building site, for two trains ─ find the excavator and dig ─ the dump truck and fill the hole ─ the bulldozer and mend the track ─ Rainbow Station
GO! ─ Seoul by night, for two trains ─ city lights ─ Han River bridge ─ rainbow fountain ─ red, blue, yellow fireworks ─ big fireworks ─ Rainbow Station
GO! ─ cherry blossom village (letter A), for two trains ─ find three hidden apples ─ big A, little a ─ what starts with A? ─ three stars ─ Rainbow Station
GO! ─ snow village (letter B), for two trains ─ five snowballs make a snowman ─ touch three snowflakes ─ big B, little b ─ what starts with B? ─ three stars ─ Rainbow Station
GO! ─ under the sea (letter C), for two trains ─ red, blue, yellow fish ─ count five fish ─ the big whale ─ big C, little c ─ what starts with C? ─ three stars ─ Rainbow Station
GO! ─ land of volcanoes (letter D), for two trains ─ feed the volcano big D and little d ─ find the dog, the dinosaur, the duck ─ what starts with D? ─ three stars ─ Rainbow Station
GO! ─ rainbow village (letter E, one step harder), for two trains ─ paint a rainbow in the order heard ─ how many colours? ─ which is missing? ─ big E, little e ─ what starts with E? ─ three stars ─ Rainbow Station
GO! ─ deep forest (letter F), one train ─ find the rabbit, then the bear and the fox in order ─ count three birds ─ who has long ears? ─ big F, little f ─ what starts with F? ─ three stars ─ Rainbow Station
```

From the fourth adventure on, two trains travel coupled together. The child picks both on a page before
the ride (`PairSelection.tsx`); a route is for two when it has `"double": true` in `journey.json`.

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

## Putting it on an iPad

`npm run build:ipad` puts the finished game in `docs/`, which GitHub Pages can serve as it is:
repository Settings → Pages → Deploy from a branch → this branch, folder `/docs`. Open the address in
Safari on the iPad, then Share → Add to Home Screen. It opens full screen, and after the first opening
it plays without internet. Run the command again and push to update; installed copies follow.

## Changing content

Content lives in `src/data/*.json`, separate from the components.

- `sentences.json`: every sentence with its Korean meaning. The key is also the audio file name.
- `journey.json`: the fork, and for each route the shape of the track and its `beats`. A beat's
  sentences (`say`) are spoken when the train's nose reaches `cue`; `holdAt` is how far the train may
  glide while the child is still listening. A `gate` stops the train until the child acts:
  `taps` touches, each answered by `each`, then `cheer`. With `tiptoe`, each touch moves the train part of the way. `auto` stretches are travelled without pulling.
- `trains.json`: trains. Each is drawn in `src/components/Train/Train.tsx`.

Scenery is placed in `src/components/JourneyScene/episodes.tsx` to match those positions.

`npm test` fails if a sentence has no audio, a sentence is unused, or a route cannot be finished.

## Audio

```
public/audio/en/normal/<sentence>.mp3
public/audio/en/slow/<sentence>.mp3
public/audio/en/words/<word>.mp3
```

The current clips are **synthesized** with Qwen3-TTS (Apache-2.0) in one invented voice, a preschool
teacher (`tools/voice`). The voice finds the melody of each sentence by itself; nothing is
retuned afterwards. To improve a sentence, make several takes, listen, and keep the best:

```bash
python tools/generate_audio.py takes takes --only up_the_hill --count 6
python tools/generate_audio.py use up_the_hill takes/up_the_hill.3.wav
```

`use` also takes a human recording. Rebuild afterwards; installed copies pick up changed files after
the next build is deployed. Slow clips are the same take slowed down. "Shh!" is made from noise.
