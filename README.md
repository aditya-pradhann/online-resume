# Online résumé

Edit `src/data/resume.json` to update the page and download. Keep jobs and
roles in reverse chronological order. The first role supplies the current title.
All fields are public, including the phone number shown only in the PDF.

Use Node 20 and `npm ci` for a fresh checkout.

- `npm start` starts the React development server.
- `npm test -- --watchAll=false` runs the tests once.
- `npm run pdf` refreshes the direct PDF link under `public/static/`.
- `npm run build` regenerates the PDF, builds the website in `build/` and adds
  metadata and structured data to the production HTML.

The download button loads the PDF generator on demand. The direct link uses
the same generator's output as a fallback. Rebuild after editing the data to
refresh the static copy. Keep the PDF filename stable for existing links.
