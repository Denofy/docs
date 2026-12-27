# Denofy Docs

The documentation of [Denofy](https://github.com/Denofy/Denofy), online at [docs.denofy.com](https://docs.denofy.com). [Docusaurus](https://docusaurus.io) makes a website from the Markdown files in [`docs/`](docs/index.md). It is in English only.

```bash
npm ci
npm start
```

This opens the pages in the browser and shows every change at once. The search only works in the finished website: `npm run build`, then `npm run serve`.

## Writing

- The guides for beginners are in `docs/guide/`. The files with names in capitals are the reference.
- A new page has to be added to [sidebars.ts](sidebars.ts), or it isn't in the menu.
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

The font Geist has its own license, see [src/fonts/Geist-OFL.txt](src/fonts/Geist-OFL.txt).
