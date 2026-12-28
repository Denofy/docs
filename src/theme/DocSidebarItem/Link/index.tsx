/** An entry of the menu at the side, like that of Docusaurus, with the symbol from src/nav.ts in front. */
import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import { isActiveSidebarItem } from "@docusaurus/plugin-content-docs/client";
import type { Props } from "@theme/DocSidebarItem/Link";
import Icon, { type IconName } from "@site/src/components/Icon";

export default function DocSidebarItemLink({ item, onItemClick, activePath, level, index, ...props }: Props) {
  const { href, label, className, autoAddBaseUrl, customProps } = item;
  const active = isActiveSidebarItem(item, activePath);
  return (
    <li className={clsx("theme-doc-sidebar-item-link", `theme-doc-sidebar-item-link-level-${level}`, "menu__list-item", className)}>
      <Link className={clsx("menu__link", active && "menu__link--active")} autoAddBaseUrl={autoAddBaseUrl} aria-current={active ? "page" : undefined} to={href} onClick={onItemClick ? () => onItemClick(item) : undefined} {...props}>
        {customProps?.icon ? <Icon name={customProps.icon as IconName} /> : null}<span>{label}</span>
      </Link>
    </li>
  );
}
