# Shodan flash cards

Flash cards for the 60 judo techniques on the Judo Canada Shodan grading list. Each card has the name read aloud, the meaning, how the technique works, what it gets confused with, and an animation you can slow down and turn. There is also an examiner mode for two training partners, and a searchable list.

Thirty-six throws have detailed 3D figures so far:

- **Hand throws:** all seven
- **Hip throws:** all nine
- **Foot and leg throws:** all fourteen
- **Sacrifice throws:** tomoe-nage, sumi-gaeshi, ura-nage, yoko-otoshi, tani-otoshi and hane-makikomi

The other five throws and the 19 ground techniques use simple figures.

## Use it

The app is online at https://daichi-n-1990.github.io/shodan-flash-cards/

GitHub Pages rebuilds that page when `main` changes, usually within a couple of minutes. There is nothing to install or build. If you double-click `index.html` on your computer instead, the detailed figures won't load, because they need a web server.

## Your answers

Answers are saved in the browser you study in. They don't move between devices, and clearing the browser's site data erases them.

## What's in here

| File | What it is |
| --- | --- |
| `index.html` | The app: cards, examiner mode, list |
| `fig.js` | Draws the detailed figures; holds their steps, camera angles and red marks |
| `fig-body.json`, `clip-*.json` | The detailed figures and one recorded movement per throw |
| `moves.js` | The simple figures |
| `voice.js` | Recordings of the technique names |
| `three.min.js` | three.js r149, the 3D library |
| `build-kit.txt` | Source code and notes for making more detailed throws (the app doesn't load it) |

## Credits

- 3D drawing: [three.js](https://threejs.org), MIT licence
- Body model: [MakeHuman](https://github.com/makehumancommunity/makehuman), CC0
- Movements were worked out from watching the Kodokan's technique videos. No footage is included.
