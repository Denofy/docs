import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

export default {
  docs: [
    { type: "doc", id: "index", label: "Start here" },
    { type: "category", label: "Guides", collapsible: false, items: ["guide/install", "guide/plugin", "guide/theme", "guide/assistants"] },
    { type: "category", label: "Running a forum", collapsible: false, items: [
      { type: "doc", id: "MANUAL", label: "Manual" },
      { type: "doc", id: "INSTALL", label: "Installation in detail" },
      { type: "doc", id: "SETTINGS", label: "Server settings" },
      { type: "doc", id: "BACKUPS", label: "Backups and updates" },
      { type: "doc", id: "DATA-PROTECTION", label: "Data protection" },
      { type: "doc", id: "COMMAND-LINE", label: "Command line" },
      { type: "doc", id: "IMPORT", label: "Moving from another forum" },
    ] },
    { type: "category", label: "Building for Denofy", collapsible: false, items: [
      { type: "doc", id: "EXTENSIONS", label: "Plugin reference" },
      { type: "doc", id: "THEMES", label: "Theme reference" },
      { type: "doc", id: "CONNECTING", label: "API and webhooks" },
      { type: "doc", id: "TRANSLATING", label: "Translating" },
    ] },
    { type: "category", label: "About the project", items: [
      { type: "doc", id: "PERFORMANCE", label: "Speed" },
      { type: "doc", id: "ACCESSIBILITY", label: "Accessibility" },
      { type: "doc", id: "RELEASING", label: "Making releases" },
    ] },
  ],
} satisfies SidebarsConfig;
