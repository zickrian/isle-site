// A file in public/, under the path the site is served from (/isle-site on GitHub Pages).

export function asset(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`;
}
