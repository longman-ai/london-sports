import { SPORTS, type SportType } from '@/data/sports';
import { BOROUGHS, type BoroughType } from '@/data/boroughs';

/**
 * Generates a URL slug from sport and borough
 * Example: generateSlug('padel', 'westminster') => 'padel-westminster'
 */
export const generateSlug = (sport: SportType, borough: BoroughType): string => {
  return `${sport}-${borough}`;
};

/**
 * Parses a slug into sport and borough
 * Example: parseSlug('padel-westminster') => { sport: 'padel', borough: 'westminster' }
 */
export const parseSlug = (
  slug: string
): { sport: SportType; borough: BoroughType } | null => {
  const sport = SPORTS.find(s => slug.startsWith(s.id + '-'));
  if (!sport) return null;
  const borough = BOROUGHS.find(b => b.id === slug.slice(sport.id.length + 1));
  return borough ? { sport: sport.id, borough: borough.id } : null;
};

/**
 * Utility for conditional class names (like clsx)
 */
export const cn = (...classes: (string | undefined | null | false)[]): string => {
  return classes.filter(Boolean).join(' ');
};

/**
 * Maps a borough's canonical displayName (from data/boroughs.ts, e.g.
 * "Kensington & Chelsea") to the exact string stored in the Group.borough
 * column in Postgres (e.g. "Kensington and Chelsea").
 *
 * Found during the 2026-07-27 NovaList audit: the homepage linked to
 * `/browse?borough=Kensington %26 Chelsea` (URL-encoded ampersand) while the
 * database stores "Kensington and Chelsea" — an exact-match filter, so that
 * link silently returned zero results despite the borough having real
 * listings. Every place that builds a `/browse?borough=...` link should run
 * the borough displayName through this first.
 */
const DISPLAY_NAME_TO_DB_BOROUGH: Record<string, string> = {
  'Kensington & Chelsea': 'Kensington and Chelsea',
};

export const toDbBoroughName = (displayName: string): string => {
  return DISPLAY_NAME_TO_DB_BOROUGH[displayName] ?? displayName;
};
