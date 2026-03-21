import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

async function main() {
  const hashedPassword = await bcrypt.hash('admin@123', 10)
  
  await prisma.admin.upsert({
    where: { email: 'admin@nexus.com' },
    update: {},
    create: {
      email: 'admin@nexus.com',
      username: 'Admin',
      password: hashedPassword,
    },
  })
  console.log('✅ Default Admin Seeded!')
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect())