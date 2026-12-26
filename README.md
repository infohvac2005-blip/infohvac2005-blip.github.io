# Horizon Website — هورايزون | Horizon
Static website (HTML/CSS/JS, no build step, no spend). Arabic RTL + English, WhatsApp quotation https://wa.me/966535579502.
No invented prices/clients/projects. Design = أفكار تصميم للإلهام. Legal footer name + primary domain still Abd decisions.

## Folder
```
horizon-website/
  index.html          ← the website (publish this folder)
  assets/style.css, assets/app.js
  netlify.toml        ← Netlify config (publish = .)
  requirements.txt    ← empty: stdlib only
  serve.py            ← local preview server
  .venv/              ← Python virtual environment (local only, do NOT upload)
  PUBLISH.md          ← step-by-step publishing options
```

## Preview on this device / your device
```bash
cd horizon-website
python3 -m venv .venv          # create virtual environment (once)
source .venv/bin/activate      # Windows: .venv\Scripts\activate
python serve.py                # http://localhost:8000
```
On your phone on same Wi-Fi: `python serve.py --host 0.0.0.0` then open `http://<computer-IP>:8000`.
Local preview is NOT public internet publishing.

## Publish (free, no domain purchase)
See **PUBLISH.md**: 1) Netlify Drop (easiest), 2) GitHub Pages, 3) Google Drive limitations.

## Mini store + customer tracking (2026-12-23)
Marketplace-style store in `#store`: search, 65-field category rail (1,000 products), dense product cards
(2-col mobile), color/size/bundle variants, quick-view detail, wishlist, enquiry list →
WhatsApp with reference code. Original Horizon design; no invented prices/ratings/sales.
Tracking: UTM source capture + click/enquiry events (`assets/tracking.js`), owner panel at
`?owner=1`, full process in `TRACKING.md`, follow-up sheet `customer-tracking-template.csv`.
Order buttons activate when Abd's AliExpress Portals links are pasted into `assets/products.js`.
