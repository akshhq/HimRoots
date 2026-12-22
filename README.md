# HimRoots | Himalayan Food & Wellness Storefront

[Development review](https://him-roots.vercel.app/) · [Source repository](https://github.com/akshhq/HimRoots)

A responsive black-and-gold product-led catalogue for Himalayan foods and wellness, with category and regional discovery, product galleries, pack selection and search. Current public review uses a temporary sample catalogue of 68 product examples across 17 main collections. Sample prices, packaging and listings do not represent approved merchant inventory.

## Development and deployment

The full current development project uses React, TypeScript/TSX, CSS and a static page generator. Private local backend experiments and PHP/MySQL hosting packages remain outside this public repository. This repository contains the reviewed static export (HTML, CSS, browser JavaScript and approved assets) for Vercel; it does not run the private backend.

Vercel Git integration is intended to build and deploy the repository's main branch automatically. GitHub Actions runs the static release verifier. The earlier GitHub Pages workflow and obsolete application files have been retired from the current tree. Previous Git history is preserved.

```sh
npm ci --ignore-scripts
npm test
npm run build
```

The build verifies the existing reviewed `site/` static export rather than compiling private source. For subsequent changes, regenerate the root-domain snapshot from the original local project after building it, review and test the output, replace `site/`, verify it again and commit only the reviewed static files. Vercel publishes `site/`. Do not add the private project, reference assets, merchant documents, secrets, customer data, databases or local hosting packages.

## Scope and security

- Public catalogue, search/filtering, responsive hero/category artwork and editorial pages.
- Guest cart and wishlist use browser-only storage; purchasing, account login, checkout and real transactions remain unavailable. No external API request or live order.
- Strict artifact allowlist, noindex header, restrictive CSP and release verification. Noindex is not access control.
- Real product information, policies, payment and shipping setup require merchant approval and staging validation.
- Commercial hosting needs a compatible external backend, separate from the static review. Do not use Vercel Hobby for commercial operation.
