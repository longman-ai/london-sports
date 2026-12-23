import assert from 'node:assert/strict';
import test from 'node:test';
import { taggedAttribution, referrerAttribution, restoreAttribution, safeAnalyticsURL, isPublicPath, conversionProps } from '../lib/conversion-analytics';
import { SPORTS } from '../data/sports';
import { BOROUGHS } from '../data/boroughs';

test('all supported borough routes are eligible while admin, unknown routes and unsafe URLs are excluded', ()=>{
  for(const sport of SPORTS) for(const b of BOROUGHS) assert.equal(isPublicPath('/'+sport.id+'-'+b.id),true);
  for(const path of ['/admin','/api/newsletter','/contact','/groups/test@example.com','/groups/preview-football-hackney-1','/bogus']) assert.equal(isPublicPath(path),false);
  assert.equal(safeAnalyticsURL('https://example.org/browse?search=private%40example.com#private','https://example.org'),'https://example.org/browse');
  assert.equal(safeAnalyticsURL('https://other.example/browse','https://example.org'),null);
  assert.equal(safeAnalyticsURL('https://example.org/admin?token=private','https://example.org'),null);
  assert.equal(isPublicPath('/groups/preview-football-hackney-1',true),true);
});

test('only allowlisted campaign and content values survive; incidental or suspicious referrers are not tracked as social', ()=>{
  assert.deepEqual(taggedAttribution('?utm_source=instagram&utm_medium=organic_social&utm_campaign=jan_discovery_pilot&utm_content=r03_camden_badminton&search=private'),{source:'instagram',medium:'organic_social',campaign:'jan_discovery_pilot',content:'r03_camden_badminton'});
  assert.equal(taggedAttribution('?utm_source=private@example.com&utm_medium=organic_social'),null);
  assert.deepEqual(taggedAttribution('?utm_source=tiktok&utm_medium=organic_social&utm_campaign=jan_discovery_pilot&utm_content=private@example.com'),{source:'tiktok',medium:'organic_social',campaign:'jan_discovery_pilot'});
  assert.deepEqual(referrerAttribution('https://instagram.com/p/whatever?secret=private','https://example.org'),{source:'instagram',medium:'organic_social'});
  assert.deepEqual(referrerAttribution('https://evilinstagram.com/path','https://example.org'),{source:'other',medium:'referral'});
  assert.deepEqual(restoreAttribution('{"source":"instagram","medium":"raw","campaign":"private","email":"secret@example.com"}'),{source:'instagram',medium:'organic_social'});
});

test('conversion data includes only allowed public listing and campaign properties, never form text', ()=>{
  const source={source:'instagram' as const,medium:'organic_social' as const,campaign:'jan_discovery_pilot' as const,content:'r03_camden_badminton'};
  const fields={placement:'card' as const,listing:{groupId:'lsc-20261223-01',sport:'Badminton',borough:'Camden'}};
  assert.deepEqual(conversionProps('organiser_click',source,fields),{...source,group_id:'lsc-20261223-01',sport:'Badminton',borough:'Camden',placement:'card'});
  assert.equal(conversionProps('organiser_click',source,{listing:fields.listing}),null);
  assert.deepEqual(conversionProps('newsletter_signup_success',source,{listing:{groupId:'private@example.com',sport:'private',borough:'private'}}),source);
  const demo={listing:{groupId:'preview-football-hackney-1',sport:'Football',borough:'Hackney'}};
  assert.equal(conversionProps('listing_view',source,demo,false),null);
  assert.equal(conversionProps('listing_view',source,demo,true)?.group_id,'preview-football-hackney-1');
});
