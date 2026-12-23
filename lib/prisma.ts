import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { isVercelPreview, previewDatabaseUrl } from './preview-database'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? (isVercelPreview
  ? new PrismaClient({ adapter: new PrismaPg({ connectionString: previewDatabaseUrl(true) }) })
  : new PrismaClient({ accelerateUrl: process.env.POSTGRES_PRISMA_URL }))

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
