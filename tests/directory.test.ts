import assert from 'node:assert/strict';
import test from 'node:test';
import { BOROUGHS } from '../data/boroughs';
import { SPORTS } from '../data/sports';
import { directoryRows, filterGroups, resolveSearch, sportLocations, website } from '../lib/directory';
import { parseSlug, toDbBoroughName } from '../lib/utils';

const example = {
  sport: 'Football', borough: 'Hackney', name: 'FC Urban Haggerston',
  description: 'Casual five-a-side', venue: 'Haggerston Park',
};

test('every supported sport and borough has identical typed and shortcut filters', () => {
  for (const sport of SPORTS) {
    for (const area of BOROUGHS) {
      const expected = resolveSearch({ sport: sport.displayName, borough: toDbBoroughName(area.displayName) });
      for (const join of [' in ', ' ']) {
        const search = sport.name + join + area.displayName;
        assert.deepEqual(resolveSearch({ search }), expected, search);
      }
      const slug = sport.id + '-' + area.id;
      assert.deepEqual(parseSlug(slug), { sport: sport.id, borough: area.id });
    }
  }
  assert.equal(parseSlug('football-not-a-borough'), null);
  assert.equal(parseSlug('unlisted-hackney'), null);
});

test('a sport, a borough or a near-me request uses the right controls', () => {
  assert.equal(resolveSearch({ search: ' BASKETBALL ' }).sport, 'Basketball');
  assert.equal(resolveSearch({ search: 'Kensington & Chelsea' }).borough, 'Kensington and Chelsea');
  assert.equal(resolveSearch({ search: 'RUNNING   in   tower-hamlets' }).borough, 'Tower Hamlets');
  assert.deepEqual(resolveSearch({ search: 'football near me' }),
    { sport: 'Football', borough: '', search: '', nearMe: true });
  assert.deepEqual(resolveSearch({ search: 'football near me', borough: 'hackney' }),
    { sport: 'Football', borough: 'Hackney', search: '', nearMe: false });
  assert.equal(resolveSearch({ sport: ['Running','Football'], search: ['Islington'] }).sport, 'Running');
});

test('free text preserves club names and matches descriptions or venues within filters', () => {
  const groups = [example, { ...example, name: 'Hackney Wick FC', borough: 'Waltham Forest' }];
  for (const search of ['FC Urban', 'Haggerston Park', 'five-a-side']) {
    assert.deepEqual(filterGroups(groups, resolveSearch({ search, borough: 'Hackney' })), [example]);
  }
  assert.deepEqual(filterGroups(groups, resolveSearch({ search: 'Hackney Wick FC' })), [groups[1]]);
  assert.equal(resolveSearch({ search: 'Running Club in Camden' }).search, 'Running Club in Camden');
  assert.equal(filterGroups(groups, resolveSearch({ search: 'padel Hackney' })).length, 0);
});

test('deduplication keeps the most recent record without losing other sports or boroughs', () => {
  const groups = directoryRows([
    example, { ...example, name: '  fc URBAN haggerston  ', venue: 'Old' },
    { ...example, sport: 'Running' }, { ...example, borough: 'Bexley' },
  ]);
  assert.equal(groups.length, 3);
  assert.equal(groups[0].venue, example.venue);
});

test('location links and counts include only populated pairs and handle borough aliases', () => {
  const groups = directoryRows([
    { ...example, borough: 'Kensington & Chelsea' },
    { ...example, name: 'Another club', borough: 'Kensington and Chelsea' },
    { ...example, sport: 'Tennis' },
  ]);
  assert.deepEqual(sportLocations(groups, 'Football'), [{
    borough: 'Kensington and Chelsea', count: 2, label: 'Kensington & Chelsea', href: '/football-kensington-chelsea',
  }]);
  assert.deepEqual(sportLocations(groups, 'Running'), []);
});

test('organiser buttons require a usable web address', () => {
  assert.equal(website(' https://example.org/book '), 'https://example.org/book');
  for (const contact of ['hello@example.org', 'javascript:void(0)', 'https://', 'https://user:pass@example.org']) {
    assert.equal(website(contact), null);
  }
});
