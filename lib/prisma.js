import { PrismaClient } from '@/lib/generated/prisma'

// Ensure a single PrismaClient instance across HMR in development
const globalForPrisma = globalThis

export const prisma = globalForPrisma.prisma || new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

export default prisma
