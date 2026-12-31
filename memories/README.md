# Happy New Year 2027, Ruchi! 🥳 (Best-Friend Scrapbook Surprise)

A cozy, nostalgic, scrapbook-inspired New Year 2027 web gift for Ruchi — built with pure HTML, CSS, and JavaScript for GitHub Pages (countdown removed for immediate access).

## Folder Setup (Works With `memories/` or Root!)

`script.js` automatically checks both `./VIDEO01.mp4` and `./memories/VIDEO01.mp4` (and lowercase variants), so **either** of these GitHub layouts works out of the box:

**Option A — Everything inside `memories/` (open `https://<username>.github.io/<repo>/memories/`):**
```text
memories/
├── index.html
├── style.css
├── script.js
├── README.md
├── VIDEO01.mp4
└── VIDEO02.mp4
```

**Option B — Site files at root, videos inside `memories/` (open `https://<username>.github.io/<repo>/`):**
```text
/
├── index.html
├── style.css
├── script.js
├── README.md
└── memories/
    ├── VIDEO01.mp4
    └── VIDEO02.mp4
```

> **GitHub Pages Tip:** Keep `VIDEO01.mp4` and `VIDEO02.mp4` under 100 MB (H.264 video + AAC audio) and pushed normally via Git (not Git LFS) so Chrome, Safari, and mobile browsers stream them smoothly.
