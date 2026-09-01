"use client";

import { usePathname } from "next/navigation";
import { useEffect, type FC, type ReactNode } from "react";

import {
  SidebarItem,
  SidebarFolder,
  SidebarFolderTrigger,
  SidebarFolderContent,
} from "fumadocs-ui/components/sidebar/base";

import type { SidebarPageTreeComponents } from "fumadocs-ui/components/sidebar/page-tree";

import type * as PageTree from "fumadocs-core/page-tree";

const isInFolder = (folder: PageTree.Folder, pathname: string): boolean => {
  const check = (item: PageTree.Item | PageTree.Folder): boolean => {
    if ("children" in item) {
      return item.children.some(
        (child) =>
          ("url" in child && child.url === pathname) ||
          ("children" in child && check(child)),
      );
    }

    return "url" in item && item.url === pathname;
  };

  return check(folder);
};

const CustomItem: FC<{ item: PageTree.Item }> = ({ item }) => {
  const pathname = usePathname();

  const isActive = pathname === item.url;

  useEffect(() => {
    if (!isActive) return;

    const anchor = document.querySelector(`a[href='${item.url}']`);

    if (anchor) {
      setTimeout(() => {
        anchor.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 100);
    }
  }, [isActive, item.url]);

  return (
    <SidebarItem
      href={item.url}
      className={`rounded-lg hover:cursor-pointer ${isActive && 'bg-blue-50 font-bold text-[#3370FF] dark:bg-[rgba(104,143,232,0.1)] dark:text-blue-400'}`}
    >
      {item.icon}
      {item.name}
    </SidebarItem>
  );
};

const CustomFolder: FC<{
  item: PageTree.Folder;
  children: ReactNode;
}> = ({ item, children }) => {
  const pathname = usePathname();

  const shouldExpand = isInFolder(item, pathname);

  return (
    <SidebarFolder defaultOpen={shouldExpand} className="hover:cursor-pointer">
      <SidebarFolderTrigger
        className="
          hover:bg-fd-accent/50
          hover:text-fd-accent-foreground/80
        "
      >
        {item.name}
      </SidebarFolderTrigger>

      <SidebarFolderContent className="relative">
        <div className="absolute w-px inset-y-1 bg-fd-border start-2.5" />

        {children}
      </SidebarFolderContent>
    </SidebarFolder>
  );
};

const CustomSeparator: FC<{
  item: PageTree.Separator;
}> = ({ item }) => (
  <div className="text-sm font-semibold px-2 py-2 mt-4 mb-2">{item.name}</div>
);

export const CustomSidebarComponents: SidebarPageTreeComponents = {
  Item: CustomItem,
  Folder: CustomFolder,
  Separator: CustomSeparator,
};
