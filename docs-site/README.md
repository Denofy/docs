# The documentation as a website

[Docusaurus](https://docusaurus.io) makes a website from the Markdown files in [`docs/`](../docs/index.md). It is in English only. The forum doesn't need this folder: its rule of having no dependencies doesn't apply here, because these packages only run while the pages are built. The result is a folder with plain files.

```bash
cd docs-site
npm ci
npm start
```

This opens the pages in the browser and shows every change at once. The search only works in the finished website: `npm run build`, then `npm run serve`.

## Writing

- The guides for beginners are in `docs/guide/`. The files with names in capitals are the reference.
- A new page has to be added to [sidebars.ts](sidebars.ts), or it isn't in the menu.
- Write plain Markdown that also looks right on GitHub, and link to files: `[Themes](../THEMES.md)`. Links to files outside of `docs/` lead to GitHub on the website.
- A link that leads nowhere stops the build, also in the checks of a pull request.

## Putting it online

Build in the folder above. The website then answers on port 8080:

```bash
docker build -f docs-site/Dockerfile -t denofy-docs .
```

The address is `https://docs.denofy.com`. For another one, add `--build-arg DOCS_URL=https://docs.example.org`.
