const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

exports.sortear = async (req, res) => {
  const rifa = await prisma.rifa.findUnique({
    where: { id: Number(req.params.rifaId) },
    include: { bilhetes: { where: { participanteId: { not: null } }, include: { participante: true } } },
  })

  if (!rifa) return res.status(404).json({ erro: 'Rifa não encontrada' })
  if (rifa.status === 'SORTEADA') return res.status(400).json({ erro: 'Esta rifa já foi sorteada' })
  if (rifa.bilhetes.length === 0) return res.status(400).json({ erro: 'Nenhum bilhete foi vendido ainda' })

  const indice = Math.floor(Math.random() * rifa.bilhetes.length)
  const bilheteGanhador = rifa.bilhetes[indice]

  await prisma.rifa.update({
    where: { id: rifa.id },
    data: { status: 'SORTEADA', ganhadorId: bilheteGanhador.id },
  })

  res.json({
    mensagem: 'Sorteio realizado com sucesso!',
    bilheteGanhador: bilheteGanhador.numero,
    ganhador: bilheteGanhador.participante,
  })
}
