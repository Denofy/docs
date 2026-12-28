import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";
import { BUILD, MANUAL, START, type Group } from "./src/nav";

const menu = (groups: Group[]) => groups.map(({ title, entries }) => ({
  type: "category" as const, label: title, collapsible: false,
  items: entries.map(([id, label, icon]) => ({ type: "doc" as const, id, label, customProps: { icon } })),
}));

export default {
  start: menu(START),
  manual: [{ type: "doc", id: "MANUAL", label: "Overview", customProps: { icon: "book" } }, ...menu(MANUAL)],
  build: menu(BUILD),
} satisfies SidebarsConfig;
