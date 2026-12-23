// Verified public listing research. Missing facts are intentionally omitted;
// never interpret missing values as free entry, availability, or solo access.
// No production migration is needed for this first enrichment batch.
export type ListingFacts = {
  format?: string;
  schedule?: string;
  cost?: string;
  station?: string;
  solo?: string;
  checked?: string;
  source?: string;
  stationSource?: string;
  example?: boolean;
};

type Identity = { id: string; name: string; contact: string; isVenue: boolean; lastVerified?: string | Date | null };
type FactEntry = ListingFacts & { name: string; contact: string };
const researched: Record<string, FactEntry> = {
  "lsc-20261223-01": {
    "name": "Swiss Cottage Drop-in Badminton",
    "contact": "https://www.better.org.uk/leisure-centre/london/camden/swiss-cottage-leisure-centre/badminton",
    "format": "Social session",
    "schedule": "Wed 18:00–20:00; Fri 20:00–22:00",
    "cost": "£6 / 2-hour session",
    "station": "Swiss Cottage",
    "solo": "Individual drop-in",
    "checked": "2026-12-23",
    "source": "https://www.better.org.uk/leisure-centre/london/camden/swiss-cottage-leisure-centre/badminton",
    "stationSource": "https://www.better.org.uk/leisure-centre/london/camden/swiss-cottage-leisure-centre"
  },
  "lsc-20261223-02": {
    "name": "King's Cross Fitness Social Badminton",
    "contact": "https://www.better.org.uk/leisure-centre/london/camden/kings-cross-fitness/kings-cross-fitness-badminton",
    "format": "Social session",
    "schedule": "Fri and Sat (usual programme)",
    "station": "King's Cross St Pancras",
    "solo": "Individual drop-in",
    "checked": "2026-12-23",
    "source": "https://www.better.org.uk/leisure-centre/london/camden/kings-cross-fitness/kings-cross-fitness-badminton",
    "stationSource": "https://www.better.org.uk/leisure-centre/london/camden/kings-cross-fitness"
  },
  "lsc-20261223-03": {
    "name": "Goslings London Badminton Club – Kentish Town",
    "contact": "https://www.goslingsbadminton.com/come-and-play",
    "format": "Club",
    "schedule": "Thu 19:30–22:00",
    "cost": "£11 / session",
    "solo": "Book an individual place via Spond",
    "checked": "2026-12-23",
    "source": "https://www.goslingsbadminton.com/come-and-play"
  },
  "lsc-20261223-04": {
    "name": "Central London Badminton Club – Somers Town",
    "contact": "https://www.meetup.com/central-london-badminton-club/",
    "format": "Club",
    "schedule": "Thu evening; Sun morning",
    "solo": "Individual RSVP on Meetup",
    "checked": "2026-12-23",
    "source": "https://www.meetup.com/central-london-badminton-club/"
  },
  "lsc-20261223-05": {
    "name": "Crescent Badminton Club",
    "contact": "https://crescentbadminton.co.uk/faq/",
    "format": "Club",
    "schedule": "Tue 20:00–22:00",
    "cost": "Guest fee; ask club",
    "station": "Swiss Cottage",
    "solo": "Arrange an individual trial",
    "checked": "2026-12-23",
    "source": "https://crescentbadminton.co.uk/faq/",
    "stationSource": "https://www.better.org.uk/leisure-centre/london/camden/swiss-cottage-leisure-centre"
  },
  "lsc-20261223-06": {
    "name": "Gals FC Rotherhithe",
    "contact": "https://www.galsfc.com/games/london-rotherhithe-se16",
    "format": "Club",
    "schedule": "Wed 19:00 (usual)",
    "cost": "£7–£10 pitch fee + membership (confirm)",
    "solo": "Yes — individual sign-up",
    "checked": "2026-12-23",
    "source": "https://www.galsfc.com/games/london-rotherhithe-se16"
  },
  "lsc-20261223-07": {
    "name": "Footy Addicts – Bermondsey",
    "contact": "https://footyaddicts.com/football-venues/340-city-of-london-academy-southwark-london",
    "format": "Social session",
    "schedule": "Book a published fixture",
    "cost": "Pay per game; price varies",
    "solo": "Yes — book individually",
    "checked": "2026-12-23",
    "source": "https://footyaddicts.com/football-venues/340-city-of-london-academy-southwark-london"
  },
  "lsc-20261223-08": {
    "name": "Footy Addicts – Peckham",
    "contact": "https://footyaddicts.com/football-venues/1564-harris-academy-peckham-greater-london",
    "format": "Social session",
    "schedule": "Book a published fixture",
    "cost": "Pay per game; price varies",
    "solo": "Yes — book individually",
    "checked": "2026-12-23",
    "source": "https://footyaddicts.com/football-venues/1564-harris-academy-peckham-greater-london"
  },
  "lsc-20261223-09": {
    "name": "Footy Addicts – North Dulwich",
    "contact": "https://footyaddicts.com/football-venues/280",
    "format": "Social session",
    "schedule": "Book a published fixture",
    "cost": "Pay per game; price varies",
    "solo": "Yes — book individually",
    "checked": "2026-12-23",
    "source": "https://footyaddicts.com/football-venues/280"
  },
  "lsc-20261223-10": {
    "name": "Burgess Park Sports Centre",
    "contact": "https://www.southwark.gov.uk/culture-and-sport/leisure-and-sport/sports-facilities-parks-and-open-spaces/outdoor-sports-pitches",
    "format": "Venue hire",
    "schedule": "Reserve a pitch",
    "cost": "Pitch hire; check council rates",
    "solo": "Bring your own group",
    "checked": "2026-12-23",
    "source": "https://www.southwark.gov.uk/culture-and-sport/leisure-and-sport/sports-facilities-parks-and-open-spaces/outdoor-sports-pitches"
  },
  "lsc-20261223-11": {
    "name": "N&P Badminton Club – Harrow Leisure Centre",
    "contact": "https://www.np-badminton.club/adult-sessions",
    "format": "Club",
    "schedule": "Mon/Wed recreational play; Wed/Sun coaching",
    "solo": "Register with the club",
    "checked": "2026-12-23",
    "source": "https://www.np-badminton.club/adult-sessions"
  },
  "lsc-20261223-12": {
    "name": "Play Badminton Club – Bentley Wood",
    "contact": "https://www.playbadminton.club/bentley-wood-high-school",
    "format": "Club",
    "schedule": "Sun 09:30–11:30 (adult training)",
    "solo": "Individual induction / registration",
    "checked": "2026-12-23",
    "source": "https://www.playbadminton.club/bentley-wood-high-school"
  },
  "lsc-20261223-13": {
    "name": "Aspire Leisure Centre Badminton",
    "contact": "https://www.aspireleisurecentre.org.uk/badminton?title=badminton",
    "format": "Venue hire",
    "schedule": "Court hire; Sat 09:00–11:00 social",
    "cost": "Court hire or coached session; check rates",
    "checked": "2026-12-23",
    "source": "https://www.aspireleisurecentre.org.uk/badminton?title=badminton"
  },
  "lsc-20261223-14": {
    "name": "Harrow Leisure Centre Badminton",
    "contact": "https://www.everyoneactive.com/centre/harrow-leisure-centre/",
    "format": "Venue hire",
    "schedule": "Reserve a court",
    "cost": "Court hire; check current rates",
    "solo": "Bring playing partners",
    "checked": "2026-12-23",
    "source": "https://www.everyoneactive.com/centre/harrow-leisure-centre/"
  }
};

function checkedDate(value: string | Date | null | undefined) {
  if (!value) return undefined;
  const time = new Date(value);
  return Number.isNaN(time.valueOf()) ? undefined : time.toISOString().slice(0, 10);
}

export function listingFacts(group: Identity, preview = process.env.VERCEL_ENV === 'preview'): ListingFacts {
  // Synthetic demo data is explicitly labelled, and never used on production.
  if (preview && group.id === 'preview-football-hackney-1') return {
    format: 'Social session', schedule: 'Example: Thursday 19:00', cost: 'Example: £8 / game',
    station: 'Example station', solo: 'Example: join individually', example: true,
  };
  if (preview && group.id === 'preview-running-hackney-1') return {
    format: 'Social club', schedule: 'Example: Saturday morning', cost: 'Example: free',
    solo: 'Example: join individually', example: true,
  };
  const entry = researched[group.id];
  // An administrator can edit a listing. Do not attach old source facts to a renamed or repointed record.
  if (entry && entry.name === group.name && entry.contact === group.contact) {
    const { name: _name, contact: _contact, ...facts } = entry;
    return facts;
  }
  return { format: group.isVenue ? 'Venue' : 'Group', checked: checkedDate(group.lastVerified) };
}

export function formatChecked(value: string) {
  const time = new Date(value);
  if (Number.isNaN(time.valueOf())) return '';
  return time.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}
