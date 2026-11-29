# Lingua Notes — bilingual personal blog

A lightweight, responsive, bilingual (English / Simplified Chinese) static website for an English linguistics student. No framework, build step, database, or paid hosting required.

## Preview locally
1. Unzip this folder.
2. Open `index.html` in a browser.
3. For a more reliable local preview, use VS Code + the **Live Server** extension and click "Go Live".

## Personalize before publishing
Search and replace these placeholders:
- `[Your Name]` — your name in the About section (both languages are in `script.js`).
- `hello@example.com` — your public contact email (in `index.html`).
- `Lingua Notes` — your preferred site name, if different.

## Add or edit blog posts
Open `script.js` and find `const posts = [...]`.
Each post has:
- `cat`: `linguistics`, `learning`, or `culture`
- `date`: the small editorial label
- `symbol` and `visual`: cover-card design
- `title`, `desc`, `body`: each has `en` and `zh` versions

Duplicate one post object, change its `id` to a new unique number, and edit both language versions. The six sample entries are illustrative starter content; replace them with your own notes and cite sources where appropriate.

## Free publishing with GitHub Pages
1. Create / sign in to a GitHub account: https://github.com
2. Create a **public** repository named exactly `YOUR-USERNAME.github.io`.
3. Upload `index.html`, `style.css`, `script.js`, and this README to the repository root (not inside another folder).
4. Open repository **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**; select `main` and `/ (root)`, then Save.
6. Wait a few minutes. Your site will be available at `https://YOUR-USERNAME.github.io`.

GitHub Pages hosting is free for public repositories. A custom domain is optional and normally costs money. GitHub's menus may change slightly over time.

## Design notes
- Editorial / graphic-design direction: warm paper background, muted teal, soft coral, serif headlines, mono labels, abstract typographic shapes.
- Responsive layout for mobile and desktop.
- Language toggle, category filters, and article reading dialog are implemented in plain JavaScript.
- Google Fonts are loaded online; if unavailable, system fallback fonts are used.

## Before sharing publicly
Review contact details and personal information. Do not publish private phone numbers, home address, student ID, or other sensitive data.
