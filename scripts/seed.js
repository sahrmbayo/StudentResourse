import { PrismaClient, Role, ResourceStatus } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  // Create 3 users
  const [admin, lecturer, student] = await Promise.all([
    prisma.user.create({ data: { email: 'admin@uni.edu',  fullName: 'Admin Alice', role: Role.ADMIN } }),
    prisma.user.create({ data: { email: 'dr.bob@uni.edu', fullName: 'Dr Bob',    role: Role.LECTURER } }),
    prisma.user.create({ data: { email: 'carl@uni.edu',   fullName: 'Carl S.',   role: Role.STUDENT } }),
  ])

  // Lecturer uploads a document
  const doc = await prisma.resource.create({
    data: {
      title: 'Calculus 101 Notes',
      description: 'Complete lecture slides',
      fileUrl: 'https://cdn.uni.edu/calc101.pdf',
      fileName: 'calc101.pdf',
      mimeType: 'application/pdf',
      sizeBytes: 2_500_000,
      status: ResourceStatus.APPROVED,
      uploadedById: lecturer.id,
      reviewedBy: admin.id,
      reviewedAt: new Date(),
    }
  })

  // Student downloads it
  await prisma.download.create({
    data: { userId: student.id, resourceId: doc.id }
  })

  console.log('✅ Seed complete')
}
main().finally(() => prisma.$disconnect())