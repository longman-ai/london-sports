// Use only the dedicated Vercel Preview store. Never fall back to production
// credentials for a preview.
export const isVercelPreview = process.env.VERCEL_ENV === 'preview';

export function previewDatabaseUrl(pooled = false): string {
  const key = pooled ? 'LSC_PREVIEW_DATABASE_URL_POOLED' : 'LSC_PREVIEW_DATABASE_URL';
  const value = process.env[key];
  if (!isVercelPreview || !value) throw new Error('Missing isolated preview database configuration');
  const protocol = new URL(value).protocol;
  if (protocol !== 'postgres:' && protocol !== 'postgresql:') {
    throw new Error('The isolated preview database requires a PostgreSQL connection');
  }
  return value;
}
