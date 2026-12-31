# Sky Vanguard 3D

A 3D arcade shooter for the browser, seen through a VHS tape and a CRT. The enemy films every flight and studies it, so any habit you lean on gets an answer.

Ten missions, eleven bosses, twenty maps, 100 aircraft and 55 weapons. It plays on touch, keyboard and mouse, or a gamepad.

## Play

Play it at https://louisenda86.github.io/retrojet/

To run your own copy, open `index.html` in a browser. It is one file, but it needs an internet connection because it loads Three.js 0.170.0 from jsDelivr.

If the browser blocks modules on a local file, serve the folder instead:

    python3 -m http.server

Then go to http://localhost:8000.

## Controls

| Action | Touch | Keyboard and mouse | Gamepad |
| --- | --- | --- | --- |
| Fly | Drag | WASD, arrows or mouse | Left stick |
| Fire | Automatic | Space or left click | A or right trigger |
| Hold or free fire | Tap the first weapon | F | Press left stick |
| Secondary weapon | Tap the middle weapon | K or right click | X |
| Heavy weapon | Tap the big weapon | Q | Y |
| Dive or climb | Tap the tube | C | Left bumper |
| Roll | Double-tap | E | B |
| Boost | Second finger | Shift | Right bumper |
| Change weapon | Hold a weapon | 1, 2, 3 | Select (primary) |
| Pause | Pause button | Esc or P | Start |

## Build

Edit the files in `src/`, then run:

    python3 build.py

This joins `src/page.html`, `fonts.css` and the numbered modules into `index.html`. It needs Python 3 and nothing else.

| File | What it holds |
| --- | --- |
| `02-data.js` | Aircraft, weapons, maps, missions, bosses |
| `03-kit.js`, `04-models.js`, `04n-nodes.js` | Every 3D model, built in code |
| `05-render.js` | Cel shading, ink lines, glass, tape, tube and grain |
| `06-terrain.js`, `07-fx.js`, `08-audio.js` | Worlds, effects, sound |
| `08t-tape.js` | Habit tracking, enemy answers, story questions |
| `09-game.js`, `09t-systems.js` | Flight, combat, detection, sandbox rules, boss twists |
| `10-sigil.js`, `11-hud.js`, `12-screens.js` | Icons, HUD, menus |
| `13-app.js` | Saves, options, input, main loop |

## Fonts

Jacquard 24, Jersey 10 and Jersey 25 are under the SIL Open Font License. The licence texts are in `licenses/`.
