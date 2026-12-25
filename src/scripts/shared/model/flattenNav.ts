import type { Subpage } from '@/types/navigation';

export type NavLeaf = {
  urlPath: string;      // "/angular/basics/..."
  crumbs: string[];     // ["Front End","Angular","Basics","Fundamentals","Introduction"]
};

/** The site opens "a/b" and "/a/b" the same way, so always use one form */
const withSlash = (url: string) => `/${url.replace(/^\/+/, '')}`;

export function flattenNav(pages: Subpage[]): NavLeaf[] {
  const out: NavLeaf[] = [];

  const walk = (nodes: Subpage[], parent: string[]) => {
    for (const n of nodes) {
      const next = [...parent, n.name];

      if (n.path) {
        out.push({ "urlPath": withSlash(n.path), "crumbs": next });
        continue;
      }

      if (n.subpages?.length) walk(n.subpages, next);
    }
  };

  walk(pages, []);
  return out;
}