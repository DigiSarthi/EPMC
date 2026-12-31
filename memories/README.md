# Happy New Year 2027, Ruchi! 🥳 (Best-Friend Scrapbook Surprise)

A cozy, nostalgic, scrapbook-inspired New Year 2027 web gift dedicated to a best friend — built with pure HTML, CSS, and JavaScript for free GitHub Pages hosting.

## Project Structure

Place both video files in the **root folder** alongside `index.html` using these exact uppercase filenames:

```text
/
├── index.html
├── style.css
├── script.js
├── README.md
├── VIDEO01.mp4   <-- Place your song video here
└── VIDEO02.mp4   <-- Place your conversation video here
```

> **Note:** GitHub Pages filenames are case-sensitive. Keep them named `VIDEO01.mp4` and `VIDEO02.mp4`.

## How the Midnight Lock Works

- Stays locked until **January 1, 2027 at 12:00:00 AM IST (`Asia/Kolkata`, `UTC+05:30`)**.
- Automatically unlocks at midnight IST with a celebration transition and pastel confetti — no page refresh required.
- Opening or refreshing the site after midnight jumps straight to the unlocked experience and never re-locks.
- Both video sources stay detached from the DOM until midnight arrives.

## GitHub Pages Deployment Instructions

1. Create a **Public** repository on [GitHub](https://github.com) (e.g. `happy-new-year-ruchi`).
2. Add `index.html`, `style.css`, `script.js`, `README.md`, `VIDEO01.mp4`, and `VIDEO02.mp4` to the root directory.
   - **File size tip:** Keep each MP4 under 100 MB (ideally under 50 MB, H.264 + AAC) so GitHub accepts the push and mobile browsers stream smoothly.
3. Push to GitHub:
   ```bash
   git init
   git add index.html style.css script.js README.md VIDEO01.mp4 VIDEO02.mp4
   git commit -m "Launch New Year 2027 best-friend surprise for Ruchi"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo-name>.git
   git push -u origin main
   ```
4. Go to **Settings → Pages**, select **Deploy from a branch**, pick **`main`** and **`/ (root)`**, and click **Save**. Your live site will be published at `https://<your-username>.github.io/<your-repo-name>/`.

## Testing Locally Before Midnight

1. Temporarily change `TARGET_TIMESTAMP_ISO` at the top of `script.js` to `'2025-01-01T00:00:00+05:30'`.
2. Run a local server (e.g. `python3 -m http.server 8000`) and open `http://localhost:8000` to walk through the midnight reveal, both Polaroid video players, and the final note.
3. Change `TARGET_TIMESTAMP_ISO` back to `'2027-01-01T00:00:00+05:30'` and clear `localStorage` (`localStorage.removeItem('ruchi_bestie_newyear_2027_unlocked')`) before pushing live.
