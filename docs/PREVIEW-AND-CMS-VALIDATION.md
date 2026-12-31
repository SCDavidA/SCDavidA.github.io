# Isolated preview and Pages CMS validation

## Safety boundary

- All preview checks run from `cms-phase1-content-model`.
- The GitHub Pages source and deployment settings are not changed by this workflow.
- The preview workflow never deploys to GitHub Pages and never merges a pull request.
- PR #1 must remain a draft until the site owner explicitly approves further action.
- Pages CMS must be pointed at the development branch for testing, not `main`.

## Automated browser preview

The GitHub Actions workflow `.github/workflows/preview-checks.yml` starts a temporary Python HTTP server inside an isolated GitHub-hosted runner and runs Chromium tests with Playwright.

It checks:

1. JSON content files, bilingual fields, categories, unique IDs, and the post manifest.
2. The YAML syntax and key file/collection entries in `.pages.yml`.
3. HTTP page rendering and all six article cards.
4. English-to-Chinese language switching.
5. All three category filters.
6. Opening and closing an article dialog.
7. Fallback behavior when the index request fails.
8. Fallback behavior when an individual article request fails.
9. Desktop, tablet, and phone widths, including horizontal overflow.

Screenshots and Playwright reports are uploaded as the `development-preview-results` workflow artifact for seven days. These artifacts are test evidence, not a public website URL.

The workflow runs on pushes to this development branch and can also be started manually with GitHub Actions' workflow-dispatch control.

## Optional hosted preview

For a persistent, shareable preview URL, connect this repository to a separate Vercel project. Configure `main` as the Vercel production branch and leave GitHub Pages unchanged. Commits on `cms-phase1-content-model` should then create Vercel Preview Deployments rather than changing the live GitHub Pages site.

The Vercel project should use the repository root as its root directory and treat the site as a static HTML/CSS/JavaScript project with no build command. Do not add API keys or deployment tokens to repository files. Keep preview access limited to the intended reviewers where the hosting plan supports deployment protection.

## Pages CMS manual acceptance

The CMS uses GitHub OAuth, so the repository owner must complete the first sign-in and consent step.

1. Open the Pages CMS application and sign in with the GitHub account that can access this repository.
2. Select `SCDavidA/SCDavidA.github.io`.
3. Select `cms-phase1-content-model` as the branch for the test workspace. Do not select `main`.
4. Confirm the application reads `.pages.yml` and displays Site settings, Journal post index, and Journal posts.
5. Open an existing article and verify both language variants and the paragraph lists.
6. Create a temporary article with a unique title such as `CMS PREVIEW TEST — DELETE ME`, save it, and confirm the commit is made to the development branch.
7. Check whether the CMS also adds the new filename to `content/posts/index.json`. If it does not, the index must be updated separately; a collection save alone is not a complete publishing workflow.
8. Edit the temporary article and confirm the updated content is saved.
9. Delete the temporary article and verify both its file and index entry are removed. Confirm the other six articles still load.
10. Do not perform these create/edit/delete tests against `main`.

A successful YAML parse or a visible collection is not proof that OAuth, repository access, writes, or index synchronization work. Record each of those outcomes separately.

## Acceptance record

- [ ] GitHub Actions preview workflow completed successfully.
- [ ] Desktop, tablet, and phone screenshots reviewed.
- [ ] Pages CMS GitHub sign-in completed by the repository owner.
- [ ] CMS selected the development branch.
- [ ] Existing bilingual article opened successfully.
- [ ] Temporary article created and committed to the development branch.
- [ ] Temporary article edited successfully.
- [ ] Temporary article deleted successfully.
- [ ] Post index synchronized after create and delete.
- [ ] GitHub Pages source and production branch settings remain unchanged.
- [ ] PR #1 remains Open and Draft until explicit owner approval.
