# mympi-legal

Public pages for the My MPI Google Play listing:

| File | Purpose | Play Console field |
|---|---|---|
| `privacy.html` | Privacy policy (English + Bahasa Indonesia) | App content → Privacy policy |
| `delete-account.html` | How to request account deletion | Data safety → Delete account URL |
| `index.html` | Small landing page linking both | – |

Each page holds both languages and shows one, chosen by `?lang=en` / `?lang=id`,
then the visitor's last choice, then the browser language. Without JavaScript
both languages are shown.

## Before publishing

Replace every placeholder (search for `[`):

- `[NAMA PERUSAHAAN]` – full company name
- `[EMAIL KONTAK]` – email that receives privacy and deletion requests

Also confirm the promises the pages make are true in practice:

- Deletion within **30 days** of a request
- Sign-in records kept for **up to 1 year**

## Hosting on GitHub Pages

1. Create a new **public** repository, e.g. `mympi-legal`. Keep it separate from the app repository.
2. Push the contents of this folder to its `main` branch.
3. Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
4. After a minute the pages are live at
   `https://<username>.github.io/mympi-legal/privacy.html` and
   `https://<username>.github.io/mympi-legal/delete-account.html`.

Later, once the app has a public server, the same files can be copied into the app's `web/`
folder and the URLs in Play Console switched to that domain.
