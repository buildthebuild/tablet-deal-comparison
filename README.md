# Android Tablet Lot Comparison

A simple, interactive, mobile-friendly comparison page for evaluating wholesale Android tablet lots.

Focuses on:
- Price per unit
- Screen repair parts cost
- Key specifications with plain-English explanations (click the **?** icons)

## Live Site

GitHub Pages is enabled from the `main` branch root (`/`). The Pages API reports `html_url` as **http://mytablet.help/** (custom domain `mytablet.help`, HTTPS certificate state `approved`).

## Files

| File          | Purpose                                      |
|---------------|----------------------------------------------|
| `index.html`  | Main page structure and content              |
| `styles.css`  | Clean, responsive styling                    |
| `script.js`   | Interactive tooltips for the ? buttons       |
| `README.md`   | This file                                    |

## How to use / edit (Windows PowerShell)

There is no build step. The site is the files in the repo root (`index.html`, `styles.css`, `script.js`).

```powershell
Set-Location path\to\tablet-deal-comparison
Invoke-Item .\index.html
```

`Invoke-Item` opens `index.html` in your default browser. Alternatively, from this folder:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080/` in a browser.

- To add a new lot: copy one of the `<article class="card">` blocks in `index.html` and update the values.
- To change a tip explanation: edit the `tips` object in `script.js`.
- Prices and repair costs are hardcoded for clarity — update them when listings change.

## Current Lots Included

1. **Samsung Galaxy Tab A7 Lite (SM-T227U)** – Lot of 5 – $219 ($43.80/unit) – Screen parts $19.50
2. **Samsung Galaxy Tab A7 Lite (SM-T227U)** – Lot of 7 – $438.90 ($62.70/unit) – Screen parts $19.50
3. **TCL Tab 8 Plus (9138S)** – Lot of 10 – Screen parts ≈ $17.42

---

Built to be easy to understand and ready for GitHub Pages.
