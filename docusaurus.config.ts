/** The documentation as a website. The texts are the Markdown files in docs/, which can be read on GitHub as well. */
import { basename, dirname, join } from "node:path";
import type { Config } from "@docusaurus/types";
import type { Options, ThemeConfig } from "@docusaurus/preset-classic";
import { themes } from "prism-react-renderer";

const REPO = "https://github.com/Denofy/Denofy", DOCS_REPO = "https://github.com/Denofy/docs";
const docs = join(__dirname, "docs");

export default {
  title: "Denofy Docs",
  tagline: "Install Denofy, write plugins, design themes",
  favicon: "img/icon.svg",
  url: process.env.DOCS_URL || "https://docs.denofy.com",
  baseUrl: "/",
  trailingSlash: false,
  onBrokenLinks: "throw",
  onBrokenAnchors: "throw",
  onDuplicateRoutes: "throw",
  i18n: { defaultLocale: "en", locales: ["en"] },
  // Without cascade layers: they are rewritten for older browsers, and then win over src/css/custom.css
  future: { v4: { removeLegacyPostBuildHeadAttribute: true, useCssCascadeLayers: false }, faster: true },
  markdown: {
    format: "detect", // .md is plain Markdown, so that {0} and <1> in the texts are not taken for code
    hooks: { onBrokenMarkdownLinks: "throw", onBrokenMarkdownImages: "throw" },
    /** The files with names in capitals are the reference: /reference/install, /reference/themes and so on. */
    parseFrontMatter: async (file) => {
      const result = await file.defaultParseFrontMatter(file), name = basename(file.filePath, ".md");
      if (dirname(file.filePath) === docs && name === name.toUpperCase()) result.frontMatter.slug ??= `/reference/${name.toLowerCase()}`;
      return result;
    },
  },
  presets: [["classic", {
    docs: { path: "docs", routeBasePath: "/", sidebarPath: "./sidebars.ts", editUrl: ({ docPath }) => `${DOCS_REPO}/edit/main/docs/${docPath}` },
    blog: false,
    theme: { customCss: "./src/css/custom.css" },
  } satisfies Options]],
  // The search index is part of the website. Nothing typed there leaves the browser.
  themes: [["@easyops-cn/docusaurus-search-local", { docsDir: "docs", docsRouteBasePath: "/", indexBlog: false, hashed: "filename", highlightSearchTermsOnTargetPage: true }]],
  themeConfig: {
    colorMode: { respectPrefersColorScheme: true },
    docs: { sidebar: { autoCollapseCategories: false } },
    navbar: {
      title: "Denofy Docs",
      logo: { alt: "", src: "img/icon.svg" },
      items: [
        { type: "docSidebar", sidebarId: "start", label: "Install and run", position: "left" },
        { type: "docSidebar", sidebarId: "manual", label: "Manual", position: "left" },
        { type: "docSidebar", sidebarId: "build", label: "Build", position: "left" },
        { href: "https://denofy.com", label: "Website", position: "right" },
        { href: "https://forum.denofy.com", label: "Forum", position: "right" },
        { href: REPO, label: "GitHub", position: "right" },
      ],
    },
    footer: {
      links: [
        { title: "Guides", items: [{ label: "Install Denofy", to: "/guide/install" }, { label: "Manual", to: "/reference/manual" }, { label: "Create a plugin", to: "/guide/plugin" }, { label: "Create a theme", to: "/guide/theme" }, { label: "Questions and answers", to: "/faq" }] },
        { title: "Denofy", items: [{ label: "Website", href: "https://denofy.com" }, { label: "Forum", href: "https://forum.denofy.com" }, { label: "Changes", href: `${REPO}/blob/main/CHANGELOG.md` }] },
        { title: "Help", items: [{ label: "Report a problem", href: `${REPO}/issues` }, { label: "Report a vulnerability", href: `${REPO}/blob/main/SECURITY.md` }] },
        { title: "Legal", items: [{ label: "Legal notice", href: "https://denofy.com/imprint" }, { label: "Privacy", href: "https://denofy.com/privacy" }] },
      ],
    },
    prism: { theme: themes.github, darkTheme: themes.vsDark, additionalLanguages: ["bash", "ini", "json", "nginx"] },
  } satisfies ThemeConfig,
} satisfies Config;
