// One-time, user-approved import of the 14 verified directory entries.
// Run only in the existing production build environment, explicitly opted in.
// No schema changes, credential logging, updates, deletes or public endpoints.
import { PrismaClient } from '@prisma/client';

const rows = [
  {
    "id": "lsc-20261223-01",
    "externalId": "manual-lsc-20261223-01",
    "sport": "Badminton",
    "borough": "Camden",
    "name": "Swiss Cottage Drop-in Badminton",
    "venue": "Swiss Cottage Leisure Centre, 4a Adelaide Road, NW3 3NF",
    "area": "Swiss Cottage",
    "level": "All levels; 16+",
    "description": "Coached drop-in badminton at Swiss Cottage, with equipment provided and players of all abilities welcome.",
    "contact": "https://www.better.org.uk/leisure-centre/london/camden/swiss-cottage-leisure-centre/badminton",
    "sourceUrl": "https://www.better.org.uk/leisure-centre/london/camden/swiss-cottage-leisure-centre",
    "isVenue": false,
    "status": "APPROVED",
    "sourceType": "MANUAL_ENTRY",
    "isActive": true
  },
  {
    "id": "lsc-20261223-02",
    "externalId": "manual-lsc-20261223-02",
    "sport": "Badminton",
    "borough": "Camden",
    "name": "King's Cross Fitness Social Badminton",
    "venue": "1 Harrier Street, N1C 4EP",
    "area": "King's Cross",
    "level": "All levels",
    "description": "Relaxed drop-in badminton near King’s Cross; complete beginners and experienced players can join without a long-term commitment.",
    "contact": "https://www.better.org.uk/leisure-centre/london/camden/kings-cross-fitness/kings-cross-fitness-badminton",
    "sourceUrl": "https://www.better.org.uk/leisure-centre/london/camden/kings-cross-fitness",
    "isVenue": false,
    "status": "APPROVED",
    "sourceType": "MANUAL_ENTRY",
    "isActive": true
  },
  {
    "id": "lsc-20261223-03",
    "externalId": "manual-lsc-20261223-03",
    "sport": "Badminton",
    "borough": "Camden",
    "name": "Goslings London Badminton Club – Kentish Town",
    "venue": "Talacre Community Sports Centre, Dalby Street, NW5 3AF",
    "area": "Kentish Town",
    "level": "All levels; LGBTQIA+ inclusive",
    "description": "Inclusive LGBTQIA+ badminton club hosting a Thursday evening social session for players of all abilities in Kentish Town.",
    "contact": "https://www.goslingsbadminton.com/come-and-play",
    "sourceUrl": "https://cindex.camden.gov.uk/kb5/camden/cd/service.page?id=1yWq3pMp2vQ",
    "isVenue": false,
    "status": "APPROVED",
    "sourceType": "MANUAL_ENTRY",
    "isActive": true
  },
  {
    "id": "lsc-20261223-04",
    "externalId": "manual-lsc-20261223-04",
    "sport": "Badminton",
    "borough": "Camden",
    "name": "Central London Badminton Club – Somers Town",
    "venue": "Somers Town Community Sports Centre, 134 Chalton Street, NW1 1RX",
    "area": "Somers Town",
    "level": "Mid-intermediate and above",
    "description": "Social doubles group for intermediate and advanced players near Euston. Reserve through the organiser's Meetup page before attending.",
    "contact": "https://www.meetup.com/central-london-badminton-club/",
    "sourceUrl": "https://www.meetup.com/central-london-badminton-club/",
    "isVenue": false,
    "status": "APPROVED",
    "sourceType": "MANUAL_ENTRY",
    "isActive": true
  },
  {
    "id": "lsc-20261223-05",
    "externalId": "manual-lsc-20261223-05",
    "sport": "Badminton",
    "borough": "Camden",
    "name": "Crescent Badminton Club",
    "venue": "Swiss Cottage Leisure Centre, NW3 3NF",
    "area": "Swiss Cottage",
    "level": "Advanced / league standard",
    "description": "Competitive badminton club at Swiss Cottage, welcoming experienced league-level players to arrange a guest trial.",
    "contact": "https://crescentbadminton.co.uk/faq/",
    "sourceUrl": "https://www.meetup.com/crescent-badminton-club-london/events/317584291/",
    "isVenue": false,
    "status": "APPROVED",
    "sourceType": "MANUAL_ENTRY",
    "isActive": true
  },
  {
    "id": "lsc-20261223-06",
    "externalId": "manual-lsc-20261223-06",
    "sport": "Football",
    "borough": "Southwark",
    "name": "Gals FC Rotherhithe",
    "venue": "Peter Hills Primary School, 2 Beaton Walk, SE16 5ED",
    "area": "Rotherhithe",
    "level": "Women and non-binary adults 18+; beginners welcome",
    "description": "Relaxed weekly football for women and non-binary adults, with beginner-friendly games and no experience required.",
    "contact": "https://www.galsfc.com/games/london-rotherhithe-se16",
    "sourceUrl": "https://www.galsfc.com/games/london-rotherhithe-se16",
    "isVenue": false,
    "status": "APPROVED",
    "sourceType": "MANUAL_ENTRY",
    "isActive": true
  },
  {
    "id": "lsc-20261223-07",
    "externalId": "manual-lsc-20261223-07",
    "sport": "Football",
    "borough": "Southwark",
    "name": "Footy Addicts – Bermondsey",
    "venue": "City of London Academy, 240 Lynton Road, SE1 5DR",
    "area": "Bermondsey",
    "level": "All levels; mixed social 8-a-side",
    "description": "Book a casual small-sided football game in Bermondsey without needing to organise your own team.",
    "contact": "https://footyaddicts.com/football-venues/340-city-of-london-academy-southwark-london",
    "sourceUrl": "https://footyaddicts.com/football-games/466019-8-a-side-football-city-of-london-academy-southwark-london",
    "isVenue": false,
    "status": "APPROVED",
    "sourceType": "MANUAL_ENTRY",
    "isActive": true
  },
  {
    "id": "lsc-20261223-08",
    "externalId": "manual-lsc-20261223-08",
    "sport": "Football",
    "borough": "Southwark",
    "name": "Footy Addicts – Peckham",
    "venue": "Harris Academy Peckham, 112 Peckham Road, SE15 5DZ",
    "area": "Peckham",
    "level": "All levels; mixed social 8-a-side",
    "description": "Book social football at Harris Academy Peckham's outdoor artificial pitch. Join individually for small-sided matches.",
    "contact": "https://footyaddicts.com/football-venues/1564-harris-academy-peckham-greater-london",
    "sourceUrl": "https://footyaddicts.com/football-games/465185-8-a-side-football-harris-academy-peckham-greater-london",
    "isVenue": false,
    "status": "APPROVED",
    "sourceType": "MANUAL_ENTRY",
    "isActive": true
  },
  {
    "id": "lsc-20261223-09",
    "externalId": "manual-lsc-20261223-09",
    "sport": "Football",
    "borough": "Southwark",
    "name": "Footy Addicts – North Dulwich",
    "venue": "JAGS Sports Club, Red Post Hill, SE24 9JN",
    "area": "North Dulwich",
    "level": "All levels; mixed and dedicated women/non-binary sessions",
    "description": "Pay per game for friendly seven-a-side football at JAGS Sports Club, with mixed and dedicated women/non-binary sessions.",
    "contact": "https://footyaddicts.com/football-venues/280",
    "sourceUrl": "https://footyaddicts.com/football-games/464401-7-a-side-football-jags-sports-club-north-dulwich-london",
    "isVenue": false,
    "status": "APPROVED",
    "sourceType": "MANUAL_ENTRY",
    "isActive": true
  },
  {
    "id": "lsc-20261223-10",
    "externalId": "manual-lsc-20261223-10",
    "sport": "Football",
    "borough": "Southwark",
    "name": "Burgess Park Sports Centre",
    "venue": "Cobourg Road, SE5 0JD",
    "area": "Burgess Park",
    "level": "Pitch hire; bring your own group",
    "description": "Reserve an artificial football pitch at Burgess Park for your own team or group.",
    "contact": "https://www.southwark.gov.uk/culture-and-sport/leisure-and-sport/sports-facilities-parks-and-open-spaces/outdoor-sports-pitches",
    "sourceUrl": "https://www.southwark.gov.uk/culture-and-sport/parks-and-open-spaces/find-park/burgess-park?chapter=4&displaypref=default",
    "isVenue": true,
    "status": "APPROVED",
    "sourceType": "MANUAL_ENTRY",
    "isActive": true
  },
  {
    "id": "lsc-20261223-11",
    "externalId": "manual-lsc-20261223-11",
    "sport": "Badminton",
    "borough": "Harrow",
    "name": "N&P Badminton Club – Harrow Leisure Centre",
    "venue": "Harrow Leisure Centre, Christchurch Avenue, HA3 5BD",
    "area": "Wealdstone",
    "level": "Beginner and intermediate adults",
    "description": "Practice and improve your badminton in Harrow through recreational beginner/intermediate play and adult coaching. Register for coached sessions with the club.",
    "contact": "https://www.np-badminton.club/adult-sessions",
    "sourceUrl": "https://www.np-badminton.club/event",
    "isVenue": false,
    "status": "APPROVED",
    "sourceType": "MANUAL_ENTRY",
    "isActive": true
  },
  {
    "id": "lsc-20261223-12",
    "externalId": "manual-lsc-20261223-12",
    "sport": "Badminton",
    "borough": "Harrow",
    "name": "Play Badminton Club – Bentley Wood",
    "venue": "Bentley Wood High School, Clamp Hill, HA7 3JW",
    "area": "Stanmore",
    "level": "All abilities; induction/registration",
    "description": "Social badminton and coached adult training at Bentley Wood, with session placement matched to experience.",
    "contact": "https://www.playbadminton.club/bentley-wood-high-school",
    "sourceUrl": "https://www.playbadminton.club/training",
    "isVenue": false,
    "status": "APPROVED",
    "sourceType": "MANUAL_ENTRY",
    "isActive": true
  },
  {
    "id": "lsc-20261223-13",
    "externalId": "manual-lsc-20261223-13",
    "sport": "Badminton",
    "borough": "Harrow",
    "name": "Aspire Leisure Centre Badminton",
    "venue": "Wood Lane, HA7 4AP",
    "area": "Stanmore",
    "level": "Court hire; coached intermediate sessions",
    "description": "Book an indoor badminton court or join Aspire's Saturday coached social session for intermediate players.",
    "contact": "https://www.aspireleisurecentre.org.uk/badminton?title=badminton",
    "sourceUrl": "https://www.aspireleisurecentre.org.uk/sports-hall-prices",
    "isVenue": true,
    "status": "APPROVED",
    "sourceType": "MANUAL_ENTRY",
    "isActive": true
  },
  {
    "id": "lsc-20261223-14",
    "externalId": "manual-lsc-20261223-14",
    "sport": "Badminton",
    "borough": "Harrow",
    "name": "Harrow Leisure Centre Badminton",
    "venue": "Christchurch Avenue, HA3 5BD",
    "area": "Wealdstone",
    "level": "Public court hire",
    "description": "Hire indoor badminton courts in Wealdstone for recreational games with friends or practice at your own pace.",
    "contact": "https://www.everyoneactive.com/centre/harrow-leisure-centre/",
    "sourceUrl": "https://www.harrow.gov.uk/health-leisure/harrow-leisure-centre",
    "isVenue": true,
    "status": "APPROVED",
    "sourceType": "MANUAL_ENTRY",
    "isActive": true
  }
];
const targetPairs = [
  { sport: "Badminton", borough: "Camden" },
  { sport: "Football", borough: "Southwark" },
  { sport: "Badminton", borough: "Harrow" }
];
if(process.env.VERCEL_ENV !== "production" || !process.env.POSTGRES_PRISMA_URL || process.argv[2] !== "--apply-approved-20261223") {
  throw new Error("Explicit production import guard failed");
}
if(rows.length !== 14 || new Set(rows.map(r=>r.id)).size !== 14 ||
    targetPairs.some((p,i)=>rows.filter(r=>r.sport===p.sport&&r.borough===p.borough).length!==[5,5,4][i]) ||
    rows.some(r=>r.status!=="APPROVED" || r.sourceType!=="MANUAL_ENTRY" || !r.isActive)) throw new Error("Approved row validation failed");
const prisma = new PrismaClient({accelerateUrl: process.env.POSTGRES_PRISMA_URL});
try {
  const knownLive = await prisma.group.count({where:{status:"APPROVED",name:"Hackney Wick FC"}});
  const liveTotal = await prisma.group.count({where:{status:"APPROVED"}});
  console.log("Production identity check: known listing matches",knownLive,"approved total",liveTotal);
  if(knownLive < 1 || liveTotal < 159) throw Error("PRODUCTION_IDENTITY_CHECK_FAILED");
  const targets = await prisma.group.findMany({where:{OR:targetPairs.map(p=>({sport:{equals:p.sport,mode:"insensitive"},borough:{equals:p.borough,mode:"insensitive"}}))},select:{id:true,name:true,status:true,externalId:true,sport:true,borough:true,venue:true,contact:true,isVenue:true,level:true,area:true,description:true,sourceUrl:true,sourceType:true,isActive:true}});
  const matches = (a,b)=>Object.keys(b).every(key=>a[key]===b[key]);
  const normalize = x => x.trim().toLowerCase().replace(/[–—-]/g," ").replace(/\s+/g," ");
  const collisions=targets.filter(t=>rows.some(r=>r.id===t.id||r.externalId===t.externalId||normalize(r.name)===normalize(t.name)) && !rows.some(r=>matches(t,r)));
  console.log("Existing target records",targets.length,"conflicting records",collisions.length);
  if(collisions.length) throw Error("DUPLICATE_OR_CONFLICT_FOUND");
  const remaining=rows.filter(r=>!targets.some(t=>matches(t,r)));
  if(remaining.length) {
    const result=await prisma.group.createMany({data:remaining.map(r=>({...r,lastVerified:new Date(),reviewedAt:new Date()}))});
    console.log("Committed new approved listings:",result.count);
  }
  const actual=await prisma.group.findMany({where:{id:{in:rows.map(r=>r.id)}},select:{id:true,name:true,status:true,externalId:true,sport:true,borough:true,venue:true,contact:true,isVenue:true,level:true,area:true,description:true,sourceUrl:true,sourceType:true,isActive:true}});
  if(actual.length!==14||rows.some(r=>!actual.some(a=>matches(a,r)))) throw Error("IMPORT_VERIFICATION_FAILED");
  console.log("VERIFIED_14_APPROVED: Camden badminton 5; Southwark football 5; Harrow badminton 4.");
  console.log("Approved record count:",await prisma.group.count({where:{status:"APPROVED"}}));
} catch(e) {
  console.error("Import did not verify; error class:",e?.constructor?.name||"Error", "code:",e?.code||"none", "guard:",["PRODUCTION_IDENTITY_CHECK_FAILED","DUPLICATE_OR_CONFLICT_FOUND","IMPORT_VERIFICATION_FAILED"].includes(e?.message)?e.message:"other");
  process.exitCode=1;
} finally { await prisma.$disconnect(); }
