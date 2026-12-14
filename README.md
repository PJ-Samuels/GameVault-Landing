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

## Contact & Discord forms (Google Apps Script)
Both forms post to the Apps Script in `apps-script/Code.gs`, which emails each submission to `gamevaultapp.info@gmail.com` with Reply-To set to the visitor.

1. Signed in as gamevaultapp.info@gmail.com, open https://script.google.com → **New project**, paste in `apps-script/Code.gs`, save.
2. Pick `testEmail` in the function menu → **Run** → approve the permissions. A test email should arrive.
3. **Deploy → New deployment → Web app**: Execute as **Me**, Who has access **Anyone** → Deploy, copy the Web app URL (ends in `/exec`).
4. Paste it into `FORM_ENDPOINT` in `src/config.ts`, then rebuild and deploy the site.

After editing the script later, use **Deploy → Manage deployments → Edit → Version: New version** so the URL stays the same. Optional: set `SHEET_ID` to log every submission to a Google Sheet.
