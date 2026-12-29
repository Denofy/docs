# Denofy Docs

[![Docs](https://github.com/Denofy/docs/actions/workflows/docs.yml/badge.svg?branch=main)](https://github.com/Denofy/docs/actions/workflows/docs.yml)
[![Website](https://img.shields.io/website?url=https%3A%2F%2Fdocs.denofy.com&label=docs.denofy.com)](https://docs.denofy.com)
[![License: MIT](https://img.shields.io/github/license/Denofy/docs)](LICENSE)
[![Docusaurus](https://img.shields.io/github/package-json/dependency-version/Denofy/docs/@docusaurus/core?label=Docusaurus&logo=docusaurus&logoColor=white&color=3ECC5F)](https://docusaurus.io)
[![Node.js 22.20 or later](https://img.shields.io/badge/Node.js-22.20%2B-5FA04E?logo=nodedotjs&logoColor=white)](https://nodejs.org)

The documentation of [Denofy](https://github.com/Denofy/Denofy), online at [docs.denofy.com](https://docs.denofy.com). [Docusaurus](https://docusaurus.io) makes a website from the Markdown files in [`docs/`](docs/MANUAL.md). It is in English only.

```bash
npm ci
npm start
```

This opens the pages in the browser and shows every change at once. The search only works in the finished website: `npm run build`, then `npm run serve`.

## Writing

- The guides for beginners are in `docs/guide/`, the manual in `docs/members/`, `docs/moderating/` and `docs/admin/`. The files with names in capitals are the reference.
- Pictures are in `docs/images/`, 1920 × 1200 as WebP, each once light and once dark (`-dark`). They show a forum with the sample content of `npm run seed`.
- A new page has to be added to [src/nav.ts](src/nav.ts), with a symbol. The menus and the cards on the first page are made from it.
- Write plain Markdown that also looks right on GitHub, and link to files: `[Themes](../THEMES.md)`. Link to the source code of the forum with its full address on GitHub.
- A link that leads nowhere stops the checks of a pull request, also one to the source code.

## Putting it online

The website answers on port 8080:

```bash
docker build -t denofy-docs .
```

The address is `https://docs.denofy.com`. For another one, add `--build-arg DOCS_URL=https://docs.example.org`.

## License

[MIT](LICENSE)

The font Geist has its own license, see [src/fonts/Geist-OFL.txt](src/fonts/Geist-OFL.txt). The symbols come from Lucide, see [src/licenses/Lucide-ISC.txt](src/licenses/Lucide-ISC.txt).
