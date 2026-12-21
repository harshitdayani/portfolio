# Harshit Dayani, portfolio

Live at **https://harshitt-dev.vercel.app**

![The opening screen: a 3D circuit board with a chip for each technology](public/og.jpg)

A single-page site in plain JavaScript, with 3D scenes drawn in three.js. There is no framework.

## Run it

Needs Node.js 20.19 or later (22.12 or later on version 22).

```bash
npm install
npm run dev
```

`npm run build` writes the finished site to `dist/`.

## Where things are

| File | What it does |
|---|---|
| `index.html` | All the page text except the work section |
| `src/stops.js` | Text for each project in the work section |
| `src/main.js` | Header, scrolling and the work tour's controls |
| `src/scene.js` | The 3D circuit board on the opening screen |
| `src/intro.js` | The opening animation drawn over the board |
| `src/work.js` | The 3D model for each project |
| `src/root.css`, `src/style.css` | Colours, type and layout |

## Worth knowing

- **Loading:** the 3D code loads separately, so the page text never waits for it.
- **Fallbacks:** visitors who prefer reduced motion, or whose browser has no WebGL, get a still picture and plain text.
- **Speed:** the board is redrawn only when something on it changes. The opening plays at a lower resolution, then sharpens when it ends.
