# CMS migration — Phase 1

## Safety contract
- All work is on `cms-phase1-content-model`; `main` is not modified.
- The live website continues to load the existing `index.html`, `style.css`, and `script.js`.
- Phase 1 adds editable content data and a Pages CMS configuration only. It does not change the live site's runtime.
- AI-generated changes must remain drafts until the site owner explicitly approves a pull request or merge.

## Current architecture
- Static HTML/CSS/vanilla JavaScript; no package manager or build step.
- `script.js` currently owns the bilingual translations and six article objects.
- GitHub Pages can continue serving the root directory as static files.

## Phase 1 changes
- Add `content/site.json` for site identity, language settings, contact and theme tokens.
- Add one JSON file per article under `content/posts/`.
- Add `.pages.yml` to describe those files to Pages CMS.
- Keep the current hard-coded runtime as a compatibility fallback until the data-loader migration is implemented and tested.

## Next phases
1. **Runtime migration:** load site settings and posts from JSON, with fallback data and clear error handling; test English/Chinese, filters, dialog, mobile layout, and direct file preview.
2. **Visual editor:** introduce GrapesJS in an isolated editor route; export only approved page/section data and preserve existing interactions.
3. **AI assistant:** route requests through a server-side worker; never expose API keys in browser code. AI creates proposed diffs/branches, not direct production commits.
4. **Release:** open a pull request, run automated checks and preview, obtain owner approval, then merge manually.

## Security and publishing
- Protect admin access with a real OAuth flow; a hidden URL is not authentication.
- Use least-privilege GitHub permissions.
- Store AI secrets only in server-side environment secrets.
- Do not enable automatic merge or direct AI pushes to `main`.
- Keep the GitHub Pages source and deployment configuration unchanged until the preview workflow is verified.
