/** All pages in their order. The menus at the side and the cards on the first page are both made from this. */
import type { IconName } from "./components/Icon";

/** The name of the file in docs/ without .md, what the menu calls it, and its symbol. */
export type Entry = [id: string, label: string, icon: IconName];
export interface Group {
  title: string;
  /** Colour of the card, see custom.css. */
  color: "blue" | "green" | "purple" | "orange" | "teal" | "grey";
  /** A picture from docs/images, without .webp. There is a second one that ends in -dark. */
  image: string;
  text: string;
  entries: Entry[];
}

export const START: Group[] = [
  { title: "First steps", color: "blue", image: "overview", text: "From nothing to your own forum.", entries: [
    ["guide/install", "Install Denofy", "rocket"],
    ["admin/first-hour", "The first hour", "check"],
    ["IMPORT", "Moving from another forum", "download"],
    ["faq", "Questions and answers", "help"],
    ["admin/trouble", "If something breaks", "wrench"],
  ] },
  { title: "Your server", color: "teal", image: "system", text: "Settings, backups and updates.", entries: [
    ["INSTALL", "Installation in detail", "device"],
    ["SETTINGS", "Server settings", "gear"],
    ["BACKUPS", "Backups and updates", "folder"],
    ["COMMAND-LINE", "Command line", "terminal"],
    ["DATA-PROTECTION", "Data protection", "lock"],
  ] },
];

export const MANUAL: Group[] = [
  { title: "Members", color: "green", image: "topic", text: "Reading, writing and your account.", entries: [
    ["members/reading", "Reading and finding", "search"],
    ["members/writing", "Writing", "pen"],
    ["members/formatting", "Formatting posts", "code"],
    ["members/shortcuts", "Keyboard shortcuts", "bolt"],
    ["members/messages", "Messages and calendar", "chat"],
    ["members/levels", "Levels and trust", "trophy"],
    ["members/account", "Your account", "key"],
  ] },
  { title: "Moderators", color: "orange", image: "moderation", text: "Decide, help and keep order.", entries: [
    ["moderating/topics", "Looking after topics", "forums"],
    ["moderating/reports", "Reports and approval", "bell"],
    ["moderating/members", "Looking after members", "shield"],
  ] },
  { title: "Administrators", color: "grey", image: "admin", text: "People, rights and everyday work.", entries: [
    ["admin/finding-your-way", "Finding your way", "eye"],
    ["admin/permissions", "Forums and permissions", "lock"],
    ["admin/groups", "Groups and administrators", "people"],
    ["admin/members", "Members and messages", "chat"],
    ["admin/order", "Against spam and trouble", "scroll"],
    ["admin/upkeep", "Upkeep and statistics", "calendar"],
  ] },
  { title: "Content and looks", color: "purple", image: "widgets", text: "More than discussions.", entries: [
    ["admin/areas", "Articles, blogs, galleries", "news"],
    ["admin/pages", "Pages, widgets and texts", "house"],
    ["admin/pictures", "Pictures", "camera"],
    ["admin/feeds-and-data", "Feeds and stored data", "feed"],
    ["admin/services", "Analytics and ads", "eye"],
    ["admin/extending", "Connecting and extending", "plug"],
    ["admin/catalogue", "Catalogue of plugins", "download"],
  ] },
];

export const BUILD: Group[] = [
  { title: "Step by step", color: "blue", image: "extensions", text: "Begin here. No knowledge of Denofy needed.", entries: [
    ["guide/plugin", "Create a plugin", "plug"],
    ["guide/plugin-page", "A page and a form", "pen"],
    ["guide/theme", "Create a theme", "palette"],
    ["guide/debugging", "Finding mistakes", "search"],
    ["guide/testing", "Test your plugin", "shield"],
    ["guide/sharing", "Check, pack and share", "check"],
    ["guide/assistants", "Connect an AI assistant", "chat"],
  ] },
  { title: "Recipes", color: "orange", image: "widgets", text: "Short pieces to copy.", entries: [
    ["guide/plugin-recipes", "Plugin recipes", "book"],
    ["guide/theme-recipes", "Theme recipes", "book"],
  ] },
  { title: "Reference", color: "purple", image: "themes", text: "Everything there is, to look up.", entries: [
    ["EXTENSIONS", "Plugin reference", "code"],
    ["THEMES", "Theme reference", "table"],
    ["CONNECTING", "API and webhooks", "link"],
    ["TRANSLATING", "Translating", "globe"],
  ] },
  { title: "The project", color: "green", image: "statistics", text: "Measured, checked and released.", entries: [
    ["PERFORMANCE", "Speed", "bolt"],
    ["ACCESSIBILITY", "Accessibility", "eye"],
    ["RELEASING", "Making releases", "check"],
  ] },
];

/** The address of a page. Files with names in capitals are the reference, see docusaurus.config.ts. */
export const pathOf = (id: string) => id === id.toUpperCase() ? `/reference/${id.toLowerCase()}` : `/${id}`;
