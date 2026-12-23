import { prisma } from '../lib/prisma'

if (process.env.VERCEL_ENV !== 'preview' ||
    process.env.VERCEL_GIT_COMMIT_REF !== 'codex/london-sports-discovery' ||
    !process.env.LSC_PREVIEW_DATABASE_URL_POOLED) {
  throw new Error('Refusing to seed outside the isolated London Sports preview');
}

const fixtures = [
  { id: 'preview-football-hackney-1', name: 'Preview Hackney Football A', sport: 'Football', borough: 'Hackney' },
  { id: 'preview-football-hackney-2', name: 'Preview Hackney Football B', sport: 'Football', borough: 'Hackney' },
  { id: 'preview-running-hackney-1', name: 'Preview Hackney Running A', sport: 'Running', borough: 'Hackney' },
  { id: 'preview-running-hackney-2', name: 'Preview Hackney Running B', sport: 'Running', borough: 'Hackney' },
  { id: 'preview-pending-hackney', name: 'Preview Pending Football', sport: 'Football', borough: 'Hackney', pending: true },
  { id: 'preview-football-islington', name: 'Preview Islington Football', sport: 'Football', borough: 'Islington' },
  { id: 'preview-running-islington', name: 'Preview Islington Running', sport: 'Running', borough: 'Islington' },
];

async function seed() {
  for (const { id, pending, ...group } of fixtures) {
    const data = {
      ...group, venue: 'Synthetic test venue', area: group.borough,
      level: 'All levels', description: 'Synthetic listing for preview testing only.',
      contact: 'https://example.com/', sourceUrl: 'https://example.com/', status: pending ? 'PENDING' as const : 'APPROVED' as const,
      sourceType: 'MANUAL_ENTRY' as const, externalId: id,
    };
    await prisma.group.upsert({ where: {id}, update: data, create: {id, ...data} });
  }
  console.log('Seeded seven synthetic preview fixtures');
}

seed().catch(() => { console.error('Preview fixture seed failed'); process.exitCode = 1; })
  .finally(() => prisma.$disconnect());
