# Victoria Educational and Welfare Foundation

Public-facing website prototype for the Victoria Educational and Welfare Foundation in Port Harcourt, Nigeria.

## Preview locally

Run `python -m http.server 3000` from this directory and visit `http://localhost:3000/`. The static site includes its built assets, so a Node installation is only needed to rebuild the animation bundle.

## Edit the homepage animation

The homepage renders the sculpture in the browser using Three.js. The source is in `src/threshold.js`, and the editable Blender model generator is in `src/sculpture.py`.

- Rebuild the JavaScript bundle with `npm ci` followed by `npm run build`.
- Regenerate the model with `blender --background --python src/sculpture.py`.
- The static hero artwork loads for visitors on reduced-motion or data-saving settings and when WebGL is unavailable.

## Prototype status

Programme availability is displayed on each programme page. Contact and volunteer enquiries generate a draft on the visitor’s device. A verified public inbox and submission backend are needed for live enquiries.
