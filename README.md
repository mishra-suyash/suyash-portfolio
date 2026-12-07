# Suyash Mishra - Portfolio

Next.js (App Router, TypeScript, Tailwind v4) portfolio with two modes:

- **Terminal** (`/terminal`) - the default on desktop. 30+ commands, 12 colour themes, a virtual filesystem (`ls`, `cd`, `cat`, `tree`), clickable commands, Tab completion, history, and a few secrets.
- **GUI** (`/gui`) - neo-brutalist layout, the default on touch / narrow screens. 6 themes, project filter, bottom tab bar on mobile.

`/` picks the right mode (saved choice -> touch or narrow screen = GUI -> otherwise terminal). Both modes have a visible switch button; in the terminal run `gui`.

## Edit your content

Everything lives in `src/content/profile.ts` - update it once, both modes change.
Themes are in `src/lib/themes.ts`. Replace `public/suyash.jpg` and `public/files/Suyash_Mishra_Resume.pdf` to change the photo / CV.

## Develop & deploy

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # what Vercel runs
```

Push to GitHub and import the repo on vercel.com (framework: Next.js, no settings needed).
Set `siteUrl` in `src/content/profile.ts` to your final domain for correct SEO/OG URLs.

`data/` holds private documents and is git/vercel-ignored; it is never deployed.
