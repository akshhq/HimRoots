# HimRoots Pages showcase

This folder contains the reviewed static snapshot from the current local HimRoots storefront. GitHub Actions validates and publishes only `site/` at the existing `/HimRoots` base. The application in the repository root is not deployed by this workflow.

The showcase does not accept orders, payments, accounts or contact submissions. Private server files, local databases and reference-store content are not part of this snapshot.

For a later update, generate a fresh reviewed Pages snapshot from the local project, replace the staged `site/` as a unit and run `node preview/himroots-demo/verify-snapshot.mjs preview/himroots-demo/site /HimRoots` before committing. Publish with the **HimRoots catalogue preview** workflow on `main` and enter `reviewed-demo`.
