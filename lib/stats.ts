import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { directoryRows } from './directory';
import { prisma } from './prisma';

// A single server-side snapshot for the small London directory. Never cache
// submission details, moderation fields or scraped source URLs here.
export const DIRECTORY_TAG = 'public-directory';
export const getDirectory = cache(unstable_cache(async () => {
  const rows = await prisma.group.findMany({
    where: { status: 'APPROVED' },
    orderBy: [{ updatedAt: 'desc' }, { id: 'asc' }],
    select: {
      id: true, name: true, sport: true, borough: true, venue: true,
      area: true, level: true, description: true, isVenue: true, contact: true,
      createdAt: true, updatedAt: true, lastVerified: true,
    },
  });
  return directoryRows(rows).map(row => ({
    ...row,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
    lastVerified: row.lastVerified?.toISOString() ?? null,
  }));
}, ['public-directory-v2'], { revalidate: 300, tags: [DIRECTORY_TAG] }));

export type Listing = Awaited<ReturnType<typeof getDirectory>>[number];

export const getSiteStats = cache(async () => {
  const groups = await getDirectory();
  const sportCounts: Record<string, number> = {};
  const boroughCounts: Record<string, number> = {};
  for (const { sport, borough } of groups) {
    const key = sport.toLowerCase();
    sportCounts[key] = (sportCounts[key] || 0) + 1;
    boroughCounts[borough] = (boroughCounts[borough] || 0) + 1;
  }
  return { totalGroups: groups.length, sportCounts, boroughCounts };
});
