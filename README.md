# MSc Thesis — Real-Time Vehicle Monitoring via OBD-II & Android

A complete academic website for the MSc thesis on vehicle telemetry, ELM327 optimization, and Android development.

## Site Structure

```
site/
├── index.html          Landing page / project overview
├── thesis.html         Chapter index (links to all 4 chapters)
├── chapter-1.html      Chapter 1 — Introduction
├── chapter-2.html      Chapter 2 — Theoretical Background
├── chapter-3.html      Chapter 3 — Implementation
├── chapter-4.html      Chapter 4 — Conclusion & Future Work
├── hardware.html       Hardware showcase — PP optimization deep-dive
├── dashboard.html      Android dashboard mockup (animated)
├── about.html          About & Download
├── css/style.css       Full design system
├── js/script.js        Navigation, scroll reveals, gauge animation
├── assets/
│   └── MSc_Thesis.docx Full thesis document (downloadable)
└── .nojekyll           Required for GitHub Pages
```

## Deploy to GitHub Pages

Follow these steps exactly. No tools to install beyond Git.

---

### Step 1 — Create a GitHub repository

1. Go to [github.com](https://github.com) and sign in.
2. Click the **+** icon (top-right) → **New repository**.
3. Name it `thesis` (or `obd2-thesis`, or anything you prefer).
4. Set it to **Public** (required for free GitHub Pages).
5. Leave everything else blank — **do not** add a README, .gitignore, or license here.
6. Click **Create repository**.

GitHub will show you a page with the empty repo URL. Copy the **HTTPS** URL — it looks like:
```
https://github.com/YOUR_USERNAME/thesis.git
```

---

### Step 2 — Initialize and push the site

Open a terminal (Mac: Terminal / VS Code terminal; Windows: Git Bash or PowerShell with Git).

Navigate to the folder where you unzipped the site files:
```bash
cd /path/to/site
```

Then run these commands one by one:

```bash
git init
git add .
git commit -m "Initial commit — MSc thesis website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/thesis.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `thesis` with your actual GitHub username and repo name.

---

### Step 3 — Enable GitHub Pages

1. On GitHub, open your repository.
2. Click **Settings** (tab near the top).
3. In the left sidebar, click **Pages**.
4. Under **Source**, select:
   - **Branch:** `main`
   - **Folder:** `/ (root)`
5. Click **Save**.

GitHub will show a banner: *"Your site is live at https://YOUR_USERNAME.github.io/thesis/"*

It takes **1–3 minutes** for the first build. Refresh the Pages settings page until the URL appears in green.

---

### Step 4 — Visit your site

Open: `https://YOUR_USERNAME.github.io/thesis/`

The landing page should load immediately. If you see a 404, wait 2 more minutes and try again — GitHub Pages has a short propagation delay on first publish.

---

## Customizing the site before publishing

Before you push, open `about.html` and replace these three placeholders:

| Placeholder | Replace with |
|---|---|
| `thesis@example.com` | Your actual email address |
| `github.com/yourusername` | Your GitHub profile or repo URL |
| `linkedin.com/in/yourprofile` | Your LinkedIn profile URL |

Also update the hero subtitle on `index.html` and the meta info in `about.html` (degree, institution, year) if you wish.

---

## Making updates after publishing

After any change to the HTML, CSS, or JS files:

```bash
git add .
git commit -m "Update: describe what you changed"
git push
```

GitHub Pages will rebuild automatically within 1–2 minutes.

---

## Notes

- The `.nojekyll` file tells GitHub Pages to serve the files directly without running the Jekyll static-site engine. This is required because the site uses underscores in filenames and custom asset paths.
- The thesis `.docx` file in `assets/` is served as a direct download — users click the button and the browser downloads the file.
- All fonts are loaded from Google Fonts (CDN) — the site requires an internet connection to display the correct typography.
- The dashboard page contains a live JavaScript animation of the RPM gauge — no external libraries required.
