# GameVault Landing

Vite + React + TypeScript + React Router rebuild of the Wix Studio prototype.

```bash
npm install
npm run dev      # http://localhost:5174
npm run build    # outputs dist/
```

## Routes
| Path | Page |
| --- | --- |
| `/` | Home |
| `/privacy-policy` | Privacy Policy |
| `/terms-and-conditions` | Terms & Conditions |
| `/delete-account` | Account deletion (Google Play) |

Unknown paths render a 404 page. `vercel.json` and `public/_redirects` (Netlify) rewrite all paths to `index.html` so deep links work.

## Where to edit
- CTA / Instagram links: `src/config.ts`
- Colors & layout: `src/styles.css`
- Media: `public/media/`
