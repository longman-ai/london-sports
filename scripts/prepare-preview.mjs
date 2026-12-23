import { execFileSync } from 'node:child_process';

// Keep the schema and fixtures strictly inside the approved Vercel PR preview.
if (process.env.VERCEL_ENV === 'preview') {
  if (process.env.VERCEL_GIT_COMMIT_REF !== 'codex/london-sports-discovery' ||
      !process.env.LSC_PREVIEW_DATABASE_URL ||
      !process.env.LSC_PREVIEW_DATABASE_URL_POOLED) {
    throw new Error('Isolated preview database and expected PR branch are required');
  }
  // The resource is disposable test data. Do not run db push in production or
  // accept destructive schema changes.
  execFileSync('prisma', ['db', 'push'], { stdio: 'inherit' });
  execFileSync('tsx', ['prisma/seed-preview.ts'], { stdio: 'inherit' });
}
