# Karl Jingkun Hou, portfolio

A portfolio in two layers: a plain homepage that reads quickly, and a 3D version with a figure in front of a black hole.

## Run it

There is no build step. Serve the folder with any static server:

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Files

- `index.html`: the homepage and all styles
- `content.js`: CV text, projects and links
- `ui.js`: navigation, detail panels and the CV as a PDF
- `scene.js`: the 3D scene, including the figure, the rings and the black hole
- `holo.js`: the small black hole on the homepage
- `figure.js`: the figure's 3D model data
- `t-*.webp`, `hand-*.webp`: textures for the figure
- `logo-*`, `seals.webp`: logos of schools, employers and projects

three.js and jsPDF load from jsDelivr when they are needed.

Logos belong to their owners.
