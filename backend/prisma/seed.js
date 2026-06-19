const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
  const senhaHash = await bcrypt.hash('admin123', 10)

  await prisma.user.upsert({
    where: { email: 'admin@rifa.com' },
    update: {},
    create: {
      nome: 'Administrador',
      email: 'admin@rifa.com',
      senha: senhaHash,
    },
  })

  console.log('Seed concluído! Login: admin@rifa.com | Senha: admin123')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
