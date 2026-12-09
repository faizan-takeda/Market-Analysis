# Medicine 2040 — V6 Static / GitHub Pages edition

## Open locally
Extract the complete archive into a folder. Double-click the root `index.html` (Chrome, Edge or another modern browser). Keep `assets/`, `studio/`, `data/` and `research.html` together. Do not open the page directly inside the ZIP or move only index.html. No Node.js, Python, localhost, installation or API keys are required. External publication links still need internet access.

## Host on GitHub Pages
Only publish if the entire research corpus is approved for the intended audience. GitHub Pages can expose the full datasets and strategy material, not just the displayed screens; a private repository does not necessarily make its Pages site private.

1. Create a repository (e.g. `medicine-2040`) under the approved GitHub account or organization.
2. Upload the *contents* of this ZIP to the root of the `main` branch. Include `.nojekyll` (or create an empty file with that name in the repository). Do not upload the ZIP itself.
3. Open Settings > Pages. Under Build and deployment select Deploy from a branch, then `main` and `/ (root)`; save.
4. Once GitHub reports the deployment is ready, open the Pages URL shown in Settings (typically `https://<account>.github.io/medicine-2040/`). Hash-based URLs such as `#analytics` and `research.html#/companies` are supported by static routing.

## What is included
This is a deployable static build, not a replacement for the V6 development source. All 22 original data files are byte-for-byte identical. The browser loads an equivalent JavaScript copy of the datasets from `studio/corpus.js`; if you update datasets, regenerate that file as well. V6 presentation and React/D3 bundle are preserved, with compatibility adjustments to script loading, paths and Q&A. The browser Q&A port retains the server's BM25 retrieval algorithm, with evidence inspection; external Gemini synthesis is intentionally unavailable in the static build. Keep the original server-enabled ZIP if you need Gemini or source development. There are no .env files or server-side credentials in this deployment package.

## Validation
`VALIDATION.json` records Chromium DOM fixture checks for 5 workspace screens, 39 research routes, 198 report readers, Q&A and evidence drawer; original data parity and static asset paths are checked. Seven search queries matched the original Python server's ranked IDs and scores. The environment's browser policy blocked direct file:// and localhost navigation, so the fixture is not a real end-to-end deployment test. GitHub Pages has not been deployed from this environment. Verify the root index locally and your published URL after uploading.
