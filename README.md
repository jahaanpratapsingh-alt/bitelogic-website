# BiteLogic website — ready to upload

This package contains the approved BiteLogic design as standalone static files, plus its editable React / Next.js source. It does not need a ChatGPT account, a ChatGPT Sites subscription, a database, or a server process to serve the built pages.

## What is in this ZIP?

- **website/** — ready-to-host main website, including all 19 pages and the `/start/` Instagram enquiry page.
- **ads/** — ready-to-host form-focused version for `go.bitelogic.in`. Its homepage is the Instagram enquiry page.
- **source/** — editable components, styles, content, images, fonts, package lock and build script.
- **VALIDATION.md** — build and export checks.

The main site is prepared for `https://bitelogic.in`. The WhatsApp number is +91 98106 14836 and the Instagram link is https://www.instagram.com/bitelogic.in/.

## Put it on GitHub

1. Extract this ZIP.
2. Create/open your repository.
3. Upload the contents of the `BiteLogic_Website` folder so that `website`, `ads`, `source` and this README are at the repository root. Upload the extracted files, not only the ZIP.
4. Connect that repository to your static hosting provider. For the already-built main website, use **no build command** and **publish/output directory `website`**.
5. For the ads subdomain, create a second static project from the same repository with **no build command** and **publish/output directory `ads`**.
6. Add `bitelogic.in` and `www.bitelogic.in` to the main host, and `go.bitelogic.in` to the ads host. Apply the exact DNS records that your chosen host gives you in Hostinger.

Uploading to a GitHub repository stores the files. Public hosting and DNS still need to be configured. No hosting or DNS changes were made when preparing this package.

These builds use root-relative asset paths. Serve them at a domain root, such as `bitelogic.in` or a static host's project subdomain. Do not serve them below a repository path like `username.github.io/repository-name/` without adapting the paths.

## Direct file upload to a host

Upload everything **inside `website/`** into the main domain's document root (for example, `public_html` if using an applicable Hostinger hosting plan). Keep `index.html`, `_next`, `brand`, `fonts`, `photos`, and the page folders at that root. Upload everything **inside `ads/`** into the ads subdomain's document root. A domain purchase alone is separate from a hosting plan.

## Edit and rebuild

Use Node.js 22.13 or newer. In `source/`, run:

```sh
npm ci
npm run build
```

The build exports both `../website/` and `../ads/`. Commit/upload the updated folders after rebuilding. To develop locally, run `npm run dev` from `source/`. To preview the built site, serve `website/` through an HTTP server; opening `index.html` through a `file://` URL is not a reliable website preview.

## Included behavior

- Original BiteLogic mascot, brand colors, photographs and fonts.
- Calmer scroll animation, logo loading animation, responsive layouts and mobile navigation.
- All 12 offerings across Management, Marketing and Support, with dedicated pages.
- Interactive product examples and discreet plus/check service selections.
- WhatsApp enquiry forms, selected services and website-offer message.
- Separate ads landing page with its short form and original animations.

The forms prepare a WhatsApp draft. The visitor completes sending in WhatsApp. There is no email inbox, spreadsheet, lead database or automatic background message sending. Service selections are stored in the visitor's current browser session.

The ads output includes the form homepage, a privacy page and a form-based 404 page. Its robots settings request no indexing. The main `/start/` page is also marked noindex.

## Source and media

The design comes from approved source revision `327248a8edd249bf257029bb01852b440f9d5a76`. Export changes replace the Sites/Vinext Worker build with Next.js static export, pre-generate the routes and provide a separate static ads build. The original deployed Site was not modified.

Photo provenance is in `source/PHOTOGRAPHY_SOURCES.md`. Application files contain no account credentials or environment secrets. Development dependencies and Git history are intentionally excluded from the ZIP.

Static-export reference: https://nextjs.org/docs/app/guides/static-exports
