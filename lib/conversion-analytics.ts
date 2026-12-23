// Shared, pure allowlists for analytics. Never accept free-text search queries,
// entered form values, contact URLs, email addresses, or device/customer IDs.
export type Attribution = { source: 'instagram' | 'tiktok' | 'direct' | 'google' | 'other'; medium: 'organic_social' | 'organic_search' | 'direct' | 'referral'; campaign?: 'jan_discovery_pilot'; content?: string };
export type ConversionName = 'social_landing' | 'listing_view' | 'organiser_click' | 'group_submission_success' | 'newsletter_signup_success';
export type ListingIdentity = { groupId: string; sport: string; borough: string };
export type ConversionFields = { listing?: ListingIdentity; placement?: 'card' | 'detail_hero' | 'detail_join' };
export type EventProps = Record<string, string | number | boolean | null>;

const campaign = 'jan_discovery_pilot' as const;
const CONTENT = new Set([
  'profile_bio','week1_bio','week2_bio','week3_bio','week4_bio',
  'r01_hackney_football','r02_beginner_running','r03_camden_badminton',
  'r04_southwark_football','r05_pitch_vs_group','r06_camden_badminton',
  'r07_gals_rotherhithe','r08_harrow_badminton','r09_organiser',
  'r10_hackney_running','r11_listing_update','r12_top_topic',
]);
const SPORTS = new Set(['Football','Running','Badminton','Basketball','Tennis','Padel','Cricket','Rugby','Cycling','Swimming','Yoga','Climbing']);
const BOROUGHS = new Set(['Barking and Dagenham','Barnet','Bexley','Brent','Bromley','Camden','City of London','Croydon','Ealing','Enfield','Greenwich','Hackney','Hammersmith and Fulham','Haringey','Harrow','Havering','Hillingdon','Hounslow','Islington','Kensington and Chelsea','Kingston upon Thames','Lambeth','Lewisham','Merton','Newham','Redbridge','Richmond upon Thames','Southwark','Sutton','Tower Hamlets','Waltham Forest','Wandsworth','Westminster']);
const PUBLIC_SLUG = /^(football|running|badminton|basketball|tennis|padel|cricket|rugby|cycling|swimming|yoga|climbing)-(barking-and-dagenham|barnet|bexley|brent|bromley|camden|city-of-london|croydon|ealing|enfield|greenwich|hackney|hammersmith-and-fulham|haringey|harrow|havering|hillingdon|hounslow|islington|kensington-chelsea|kingston-upon-thames|lambeth|lewisham|merton|newham|redbridge|richmond-upon-thames|southwark|sutton|tower-hamlets|waltham-forest|wandsworth|westminster)$/;
const BLOG_SLUGS = new Set(['best-padel-courts-london','best-running-clubs-london-beginners','find-local-sports-groups-london-borough']);
const GROUP_ID = /^(c[a-z0-9]{20,32}|lsc-20261223-(0[1-9]|1[0-4]))$/;
const PREVIEW_ID = /^preview-(football|running)-(hackney-(1|2)|islington)$/;

export function isPublicPath(path: string, preview = false): boolean {
  return ['/', '/browse','/blog','/about','/privacy','/submit','/submit/success'].includes(path)
    || (path.startsWith('/groups/') && (GROUP_ID.test(path.slice(8)) || (preview && PREVIEW_ID.test(path.slice(8)))))
    || (path.startsWith('/blog/') && BLOG_SLUGS.has(path.slice(6)))
    || (path.startsWith('/') && PUBLIC_SLUG.test(path.slice(1)));
}

export function safeAnalyticsURL(raw: string, origin: string, preview = false): string | null {
  try {
    const url = new URL(raw, origin);
    if (url.origin !== origin || !isPublicPath(url.pathname, preview)) return null;
    // Strip ALL parameters, fragments and credentials, including raw search text.
    return url.origin + url.pathname;
  } catch { return null }
}

export function taggedAttribution(search: string): Attribution | null {
  const params = new URLSearchParams(search);
  const src = params.get('utm_source');
  if (src !== 'instagram' && src !== 'tiktok') return null;
  if (params.get('utm_medium') !== 'organic_social') return null;
  const result: Attribution = { source: src, medium: 'organic_social' };
  if (params.get('utm_campaign') === campaign) {
    result.campaign = campaign;
    const content = params.get('utm_content') ?? '';
    if (CONTENT.has(content)) result.content = content;
  }
  return result;
}

export function referrerAttribution(referrer: string, ownOrigin: string): Attribution {
  if (!referrer) return { source: 'direct', medium: 'direct' };
  try {
    const url = new URL(referrer);
    if (url.origin === ownOrigin) return { source: 'direct', medium: 'direct' };
    const h = url.hostname.toLowerCase();
    const isDomain = (domain: string) => h === domain || h.endsWith('.'+domain);
    if (isDomain('instagram.com')) return {source:'instagram',medium:'organic_social'};
    if (isDomain('tiktok.com')) return {source:'tiktok',medium:'organic_social'};
    if (isDomain('google.com') || isDomain('google.co.uk')) return {source:'google',medium:'organic_search'};
  } catch { /* treat invalid referrer as unknown */ }
  return { source:'other',medium:'referral' };
}

// Revalidate session data rather than trusting arbitrary values from browser storage.
export function restoreAttribution(raw: string | null): Attribution | null {
  if (!raw) return null;
  try {
    const x: unknown = JSON.parse(raw);
    if (!x || typeof x !== 'object') return null;
    const data = x as Record<string, unknown>;
    const source = data.source;
    if (source === 'instagram' || source === 'tiktok') {
      const result: Attribution = {source,medium:'organic_social'};
      if (data.campaign === campaign) {
        result.campaign = campaign;
        if (typeof data.content === 'string' && CONTENT.has(data.content)) result.content = data.content;
      }
      return result;
    }
    if (source === 'google') return {source,medium:'organic_search'};
    if (source === 'direct') return {source,medium:'direct'};
    if (source === 'other') return {source,medium:'referral'};
  } catch { /* fail closed */ }
  return null;
}

export function conversionProps(name: ConversionName, source: Attribution, fields: ConversionFields = {}, preview = false): EventProps | null {
  const safeSource = restoreAttribution(JSON.stringify(source));
  if (!safeSource) return null;
  const data: EventProps = {source:safeSource.source, medium:safeSource.medium};
  if (safeSource.campaign) data.campaign = safeSource.campaign;
  if (safeSource.content) data.content = safeSource.content;
  if (name === 'listing_view' || name === 'organiser_click') {
    const group=fields.listing;
    if (!group || (!GROUP_ID.test(group.groupId) && !(preview && PREVIEW_ID.test(group.groupId)))) return null;
    data.group_id=group.groupId;
    const sport = [...SPORTS].find(s=>s.toLowerCase()===group.sport.trim().toLowerCase());
    const borough = [...BOROUGHS].find(b=>b.toLowerCase()===group.borough.replace(/&/g,'and').trim().toLowerCase());
    if (sport) data.sport=sport;
    if (borough) data.borough=borough;
    if (name==='organiser_click') {
      if (!fields.placement || !['card','detail_hero','detail_join'].includes(fields.placement)) return null;
      data.placement=fields.placement;
    }
  }
  return data;
}
