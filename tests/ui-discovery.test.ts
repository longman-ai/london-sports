import assert from 'node:assert/strict';
import test from 'node:test';
import { listingCounts, countKey } from '../lib/listing-counts';
import { listingFacts, formatChecked } from '../lib/listing-facts';

test('home picker counts match the same directory slice for each filter', () => {
  const groups = [
    {sport:'Football', borough:'Hackney'}, {sport:'Football', borough:'Hackney'},
    {sport:'Running', borough:'Hackney'}, {sport:'Running', borough:'Islington'},
  ];
  const counts = listingCounts(groups);
  for(const sport of ['', 'Football', 'Running', 'Padel']) {
    for(const borough of ['', 'Hackney', 'Islington', 'Camden']) {
      assert.equal(counts[countKey(sport, borough)] ?? 0,
        groups.filter(g => (!sport || g.sport===sport) && (!borough || g.borough===borough)).length);
    }
  }
});

test('public data only exposes checked fields for the same identity', () => {
  const entry = {id:'lsc-20261223-01', name:'Swiss Cottage Drop-in Badminton',
    contact:'https://www.better.org.uk/leisure-centre/london/camden/swiss-cottage-leisure-centre/badminton',
    isVenue:false, lastVerified:'2026-12-23T09:59:00Z'};
  const facts = listingFacts(entry, false);
  assert.equal(facts.cost, '£6 / 2-hour session');
  assert.equal(facts.station, 'Swiss Cottage');
  assert.equal(facts.checked, '2026-12-23');
  assert.equal(listingFacts({...entry, contact:'https://example.org'}, false).cost, undefined);
  const unknown = listingFacts({...entry, id:'unknown', lastVerified:null}, false);
  assert.equal(unknown.cost, undefined);
  assert.equal(unknown.schedule, undefined);
  assert.equal(unknown.solo, undefined);
  assert.equal(unknown.checked, undefined);
  assert.equal(formatChecked('2026-12-23'), '23 Dec 2026');
});

test('synthetic demonstration facts are never returned in production', () => {
  const group = {id:'preview-football-hackney-1', name:'Preview Hackney Football A', contact:'https://example.com/', isVenue:false};
  assert.equal(listingFacts(group, true).example, true);
  assert.equal(listingFacts(group, false).example, undefined);
  assert.equal(listingFacts(group, false).cost, undefined);
});
