# Victoria Educational and Welfare Foundation

Public-facing website prototype for the Victoria Educational and Welfare Foundation in Port Harcourt, Nigeria.

## Preview locally

Run `npm ci`, then `npm run build:vercel` and `python -m http.server 3000 --directory dist` and visit `http://localhost:3000/`. The build generates the public search index.

## Edit the homepage animation

The homepage renders the sculpture in the browser using Three.js. The source is in `src/threshold.js`, and the editable Blender model generator is in `src/sculpture.py`.

- Rebuild the JavaScript bundle with `npm ci` followed by `npm run build`.
- Regenerate the model with `blender --background --python src/sculpture.py`.
- The static hero artwork loads for visitors on reduced-motion or data-saving settings and when WebGL is unavailable.

## Edition 3

The public site uses direct contact links. Email actions open the visitor’s mail client. No server collects submissions or newsletter sign-ups. See [release status](RELEASE.md) for scope and outstanding work. PHASE-2.md is the earlier planning baseline.

See [design review and verification](DESIGN-REVIEW.md) for the public website changes and limitations.
