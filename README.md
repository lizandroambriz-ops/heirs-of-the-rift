# Heirs of the Rifts

*Os Herdeiros das Fendas*: a 3D adventure for the browser, for children aged 5 to 12, designed by a family. You protect a village, close eight rifts, turn into a dragon and fly to the islands. Maths, English and general culture are part of every chapter. It has 20 chapters, in Portuguese and English, with every line read aloud.

## Play

You need [Node.js](https://nodejs.org). Everything else is in this repository: no internet and no `npm install` needed to play.

```
node servir.cjs
```

Then open <http://localhost:8080>. The game is saved in the browser.

Two players can share one device. Playing on **two devices** is switched off here, because it needs a connection that only exists when the game runs inside Claude.

## Android app

`android/faz.sh` packs the whole game into one Android app that works with no internet, no account and no permissions (Android 7 or newer). The commands are at the top of that file. To move a saved game between devices, open Settings and choose "Move to another device": it copies the game as a short code.

## What is where

| Folder | What it holds |
|---|---|
| `site/` | The finished game. This is what `servir.cjs` opens |
| `site/tres/` | The 3D code. Edit this |
| `pecas/`, `remendos.cjs` | The page shell, the 3D styles, and the changes made to the original 2D code |
| `base2d/` | A copy of the 2D game's rules, story and voices, which this game is built from |
| `idioma/` | The English version: dictionary and translator |
| `voz3/`, `som/` | How the voices and the music were made |
| `android/` | The Android app: a small shell around `site/` |
| `teste/`, `robos/` | Robots that play the game and check it. The 20 "children" in `robos/criancas/` are invented players, not real children |
| `PLANO-3D.md` | The full notes: rules, map of the code, tests and history |

`site/jogo.js`, `site/jogo.en.js`, `site/tres-en/`, `site/estilo.css` and `site/index.html` are generated. Do not edit them by hand. The code comments and notes are in Portuguese.

## Build

```
node montar.cjs
```

It must end with `remendos todos aplicados`.

## Test

The tests need Google Chrome or Chromium.

```
npm install
npm test
```

That runs the flight and the caves. `npm run test:full` plays the whole story, closing the browser and carrying on from the saved game after every chapter (about ten minutes). The other tests are listed in `PLANO-3D.md`.

## Not in this repository

- The voice model (Kokoro) and the instrument samples (VSCO 2 CE and VCSL). They are only needed to record new voices or music.
- The 2D game itself, which is a separate project.

## Credits

- 3D: [three.js](https://threejs.org) (MIT). Fonts: Grenze and Grenze Gotisch (SIL OFL). Both are in `site/lib/`; see `THIRD-PARTY.md`.
- Flags: [country-flag-icons](https://gitlab.com/catamphetamine/country-flag-icons) (MIT, see `THIRD-PARTY.md`). Maps: made from [Natural Earth](https://www.naturalearthdata.com) (public domain).
- Voices: made with Kokoro-82M (Apache 2.0). Music: made with samples from VSCO 2 CE and VCSL (CC0).
