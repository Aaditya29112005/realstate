# realstate

One-page, mobile-first lead-generation website for Godrej Golf Reserve, Global Business City, Greater Noida.

- `index.html` is the whole site (HTML, CSS and JS in one file). Images are in `img/`.
- Edit the `CONFIG` block near the bottom of `index.html` to set the WhatsApp number, phone, lead endpoint, Meta Pixel and GA4.
- `docs/apps-script.gs` is a Google Apps Script that saves leads to a Google Sheet. Deploy it as a web app and paste its URL into `CONFIG.LEAD_ENDPOINT`.

## Deploy

Static site, no build step. Import this repo in Vercel with the Framework Preset set to "Other".
