# cv

CV of Andrés Felipe Domínguez Pallares. Built on [BartoszJarocki/cv](https://github.com/BartoszJarocki/cv) (MIT, original license kept in `LICENSE`).

## Edit

All content lives in `src/data/resume-data.ts`. The photo is `src/data/avatar.jpg`.

## Run

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build && pnpm verify   # 34 checks
```

## Deploy

Import this repo in Vercel (Next.js is detected automatically). After the first deploy, set `siteUrl` in `src/data/resume-data.ts` to the final address.

Changes from the template:

- Personal data, photo, and AD favicon/app icon.
- Redesigned link preview image (`src/app/opengraph-image.tsx`): teal card with your cut-out photo on a muted teal backdrop, text large enough to stay readable as a LinkedIn or WhatsApp thumbnail. The role line and tagline come from `preview` in `resume-data.ts`; the photo is `src/data/avatar-cutout.png` (swap the file to change it, keep the 3:4 ratio).
- New Certifications section (`src/app/components/certifications.tsx`), also included in the text and markdown versions and in `pnpm verify`.
- Next.js upgraded to 16.4.6 (fixes GHSA-rhh4-g77r-r9qj and GHSA-vvgp-ww4w-46vf); removed the now-stale `pnpm-workspace.yaml` exclusions.
- Removed the unused X (Twitter) icon and the template author's screenshot.
- Single-year entries show `2026` instead of `2026 - 2026`.
