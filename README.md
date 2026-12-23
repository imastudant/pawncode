# PawnCode — Official Website (PawnAI & Pawn 3D)

Ultra-lightweight, zero-build static website for **PawnAI** (`dev.zyvo.code`) and **Pawn 3D** (`dev.zyvo.pawn3d`), ready to host **100% free** on **Cloudflare Pages** (`pawncode.pages.dev` / `pawncode.js.org`) with APK downloads on **GitHub Releases**.

## Project Structure

```text
pawn-web/
├── index.html            # Unified landing hub
├── 404.html              # Custom 404 page
├── pawnai/index.html     # PawnAI showcase + interactive 4-tab preview
├── pawn3d/index.html     # Pawn 3D showcase + real screenshot gallery & lightbox
├── docs/index.html       # Install, MCP (127.0.0.1:8787/mcp), p3d CLI & FAQ
├── assets/
│   ├── style.css         # Minimalist obsidian design system
│   ├── app.js            # Mobile nav, tabs, copy buttons, lightbox
│   ├── config.js         # <-- Edit APK URLs, GitHub repo & versions here
│   ├── pawn3d-icon.png   # Official Pawn 3D icon
│   ├── favicon.svg       # Official PawnAI geometric Z mark
│   └── shots/*.webp      # Optimized real Pawn 3D screenshots
├── _headers              # Cloudflare Pages cache + security headers
├── robots.txt            # SEO crawler config
├── sitemap.xml           # SEO sitemap
└── tools/update_domain.py
```

---

## Deploy 100% Free (GitHub Releases + Cloudflare Pages)

> **Why GitHub Releases for APKs?** Cloudflare Pages limits individual files to **25 MB**. PawnAI's APK is **~101.5 MB**, so hosting APKs on GitHub Releases (up to **2 GB/file**, unlimited downloads) keeps the site blazing fast and reliable.

### Step 1 — Push this folder to GitHub
Create a free repository (e.g. `pawn-apps`) on GitHub, then push:

```bash
cd C:\Users\Admin\pawn-web
git init
git add .
git commit -m "Launch PawnAI & Pawn 3D website"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/pawn-apps.git
git push -u origin main
```

### Step 2 — Upload APKs to GitHub Releases
1. In your GitHub repo, open **Releases → Draft a new release**.
2. Tag it `v0.4.0` (or your current release tag) and publish.
3. Upload:
   - `C:\Users\Admin\Desktop\PawnAI-debug.apk` renamed to **`PawnAI.apk`**
   - `C:\Users\Admin\Desktop\Pawn3D.apk` (keep name **`Pawn3D.apk`**)
4. Update `YOUR_GITHUB_USERNAME` in **`assets/config.js`** (one file controls every Download button across the whole site), commit, and push.

### Step 3 — Deploy on Cloudflare Pages (Free Unlimited Bandwidth)
1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages → Create → Pages → Connect to Git**.
2. Pick your GitHub repository (`pawn-apps`).
3. Build settings:
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/`
4. Click **Save and Deploy**. Your site goes live in ~30 seconds at `https://<project>.pages.dev` with free global CDN + automatic HTTPS.

### Step 4 — Optional Free Custom Domain (DigitalPlat or Student Pack)
- **Free custom domain:** Claim a free `.dpdns.org`, `.us.kg`, or `.qzz.io` domain at [domain.digitalplat.org](https://domain.digitalplat.org), delegate nameservers to Cloudflare, and link it under **Cloudflare Pages → Custom domains**.
- **Student pack:** Claim a free 1-year `.tech` or `.me` domain via GitHub Student Developer Pack.
- After attaching your custom domain, update all canonical/SEO tags in one command:

```bash
python tools/update_domain.py your-domain.dpdns.org
```

---

## Local Preview

```bash
cd C:\Users\Admin\pawn-web
python -m http.server 8090
```
Open `http://127.0.0.1:8090/`.
