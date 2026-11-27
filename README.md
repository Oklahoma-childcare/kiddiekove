# Kiddie Kove Sulphur Inc — Website

A five-page, responsive, coastal-inspired website built specifically for **Kiddie Kove Sulphur Inc** (license **K830058205**) in Sulphur, Oklahoma. It is not the separately certified Ada provider.

## Quick start (Node.js 18+)

```bash
npm run dev
```

Open http://localhost:5173. No `npm install` is needed because there are no external JavaScript packages.

## Production build

```bash
npm run build
```

The ready-to-serve `dist/` folder is regenerated using the source assets and `scripts/build.mjs`.

**Vercel**: Framework preset **Other**, root folder containing `package.json`, build command `npm run build`, output directory `dist`.

## Editing

- Business information, social profile, navigation and page content: `scripts/build.mjs` (profile object at the top)
- Website styling and responsive layout: `site.css`
- Mobile menu and back-to-top: `site.js`
- Original supplied logo (not rotated or redesigned): `assets/kiddie-kove-original-logo.png`
- Favicon: `assets/favicon.svg`
- Rebuild after edits to regenerate all five pages and `dist`.

## Pages

- Home (`/`)
- Age groups (`/ages/`)
- Our Kove (`/our-kove/`)
- Questions (`/questions/`)
- Contact (`/contact/`)

## Source and image note

Generic Pexels photographs are illustrative only and are clearly described in alt text as not being photographs of the center. Replace these with authorized center photos when available.

The public website intentionally contains **no licensed capacity**, tuition figures, claim of current openings, or unverified Instagram link.

The Facebook URL is the one supplied for the exact Sulphur location in the master spreadsheet. Its page ownership could not be independently inspected; see `UNVERIFIED-ITEMS-AUDIT.md` for the verification caveat.
