# CMS migration — Phase 1

## Safety contract

- All implementation work is on the development branch `cms-phase1-content-model`; the production branch `main` is not modified by this phase.
- Keep the current GitHub Pages source and deployment settings unchanged until preview and regression testing have passed.
- This phase establishes a structured content model and a CMS configuration starting point. It is not yet a fully authenticated, production-ready admin service.
- AI may draft or propose changes only. The site owner must review and explicitly approve a pull request or merge; no automatic merge or direct AI publishing is allowed.
- Minimize identity data: use role descriptions such as “site owner” or “site administrator” in documentation and editable content. Do not repeat account handles or unconfirmed display names in website data or AI context. GitHub repository coordinates are used only when necessary to operate on the selected repository.

## Current architecture

- Static HTML/CSS/vanilla JavaScript; no package manager or build step.
- `script.js` contains bilingual interface translations and embedded post data as a compatibility fallback.
- GitHub Pages serves the root directory as static files.

## Phase 1 changes

- Add `content/site.json` for site name, bilingual tagline, contact address, language defaults, and theme tokens. It does not store a personal display name.
- Move the six existing bilingual journal entries into individual JSON files under `content/posts/`.
- Add `content/posts/index.json` as the ordered manifest of visible post filenames. New posts must be added to this manifest; removing a filename hides the post without deleting its file.
- Update `script.js` to load the manifest and post files asynchronously, validate required bilingual fields, and retain embedded starter data if JSON loading fails.
- Escape editable post text before inserting it into HTML, so post content is treated as text rather than executable markup.
- Add `.pages.yml` as a Pages CMS configuration starting point for site settings, the post collection, and the post index.
- Remove the unconfirmed display name from the About text and use a neutral bilingual introduction until the site owner chooses a public name.
- Update the README with the content editing workflow and local preview requirements.

## Validation still required before merge

- Run a JavaScript syntax check and parse every JSON file.
- Preview over HTTP(S), not only by opening the HTML as a `file://` URL.
- Verify English and Chinese rendering, all categories, article dialog content, empty/failed JSON loading fallback, and mobile layout.
- Verify the Pages CMS configuration in the actual CMS interface before relying on it for content editing. A configuration file alone does not prove that login, repository authorization, create/edit/delete, or index maintenance work.
- Confirm that the preview path does not change production deployment behavior.

## Next phases

1. **CMS hardening:** verify CMS sign-in and access boundaries; improve post creation/removal and index maintenance; move About/profile copy into an editable bilingual content file.
2. **Site settings integration:** load `content/site.json` safely at runtime and replace duplicated hard-coded settings while preserving the current visual design and interactions.
3. **Visual editor:** introduce a separate editor route only after the content structure is stable. Export approved page/section data and preserve existing interactions.
4. **AI assistant:** route requests through a server-side worker; never expose API keys in browser code. AI creates proposed diffs/branches and a preview, never direct production commits or automatic merges.
5. **Release:** run checks and preview, obtain explicit owner approval, then merge manually.

## Security and publishing

- A hidden admin URL is not authentication. Use a real OAuth flow or a trusted CMS authentication mechanism and verify repository permissions.
- Use least-privilege GitHub permissions.
- Store AI secrets only in server-side environment secrets.
- Do not enable automatic merge or direct AI pushes to `main`.
- Do not add unnecessary account identifiers or unconfirmed personal display names to site content, CMS fields, public documentation, or AI context.
- Preserve the current Pages deployment configuration until a tested preview/release process is available.
