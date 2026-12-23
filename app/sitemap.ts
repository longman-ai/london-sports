import type { MetadataRoute } from 'next';
import { getAllSlugs } from '@/data/blog';
import { SPORTS } from '@/data/sports';
import { sportLocations } from '@/lib/directory';
import { getDirectory } from '@/lib/stats';

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = 'https://londonsportscommunity.co.uk';
  const groups = await getDirectory();
  const pages = ['', '/browse', '/submit', '/about', '/blog',
    ...getAllSlugs().map(slug => `/blog/${slug}`)];
  for (const sport of SPORTS) {
    if (!groups.some(g => g.sport === sport.displayName)) continue;
    pages.push(`/browse?sport=${encodeURIComponent(sport.displayName)}`);
    for (const place of sportLocations(groups, sport.displayName)) pages.push(place.href);
  }
  return [
    ...pages.map(path => ({ url: base + path })),
    ...groups.map(group => ({ url: `${base}/groups/${group.id}`, lastModified: group.updatedAt })),
  ];
}
