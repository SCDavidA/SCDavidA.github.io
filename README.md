# Lingua Notes — bilingual personal blog

A lightweight, responsive, bilingual (English / Simplified Chinese) static website. It uses plain HTML, CSS, and JavaScript and can be hosted on GitHub Pages without a build step.

## Preview locally

Run a static HTTP server from the repository root:

```bash
python3 -m http.server 8000
```

On Windows, use `py -m http.server 8000`.

Open the three independent pages:

- Home: `http://localhost:8000/`
- Journal: `http://localhost:8000/journal.html`
- Contact: `http://localhost:8000/contact.html`

The shared top navigation connects all three pages. The site keeps its embedded six-post starter set as a fallback. Loading editable JSON content requires HTTP(S), so opening an HTML file directly with a `file://` URL uses the fallback rather than the editable files.

## Edit content

- `content/site.json` — site title, bilingual tagline, contact email, language defaults, and theme colors.
- `content/posts-index.json` — ordered list of the article JSON filenames shown on the website.
- `content/posts/post-NNN.json` — one bilingual journal article per file.
- `assets/uploads/` — media uploaded through Pages CMS.
- `.pages.yml` — Pages CMS configuration starting point.

Each post contains a unique numeric `id`, a category (`linguistics`, `learning`, or `culture`), a date label, a cover symbol/style, and bilingual `title`, `desc`, and `body` fields.

### Add a post

1. Create a JSON file under `content/posts/`, following an existing post's structure.
2. Give it a new unique numeric `id`.
3. Include both `en` and `zh` values for its title, summary, and article paragraphs.
4. Add its filename to the `posts` array in `content/posts-index.json`.
5. Preview over HTTP(S), then test both languages, category filters, and the article dialog.

The Pages CMS configuration is an initial editing schema, not proof that a production admin workflow is already secured or fully tested. The post manifest is stored outside the collection directory to prevent it from being treated as an article. Keep the manifest synchronized when adding or removing a post; this CMS configuration does not automate that relationship.

## Safe publishing

- Work on a development branch first.
- Preview and test changes before proposing them to `main`.
- Merge only after the site owner has reviewed and explicitly approved the changes.
- AI-generated edits must remain proposals on a branch or in a draft pull request. AI must not merge or publish directly.
- Never place GitHub tokens, OAuth secrets, or AI API keys in browser code or public content files.

## GitHub Pages

The site remains a root-level static website. Keep the existing GitHub Pages source and deployment settings unchanged during this migration. Introduce a separate preview/release workflow only after it has been tested.

## Design notes

- Editorial direction: warm paper background, muted teal, soft coral, serif headlines, mono labels, and typographic illustrations.
- Responsive layout for mobile and desktop.
- Language toggle, category filters, and article reading dialog are implemented in plain JavaScript.
- Google Fonts are loaded online, with system fallback fonts if unavailable.

## Privacy

Publish only information intended to be public. Avoid adding personal account identifiers, private contact details, home addresses, phone numbers, student IDs, access tokens, or other unnecessary personal information to editable website content.
