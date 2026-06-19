const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

exports.listarPorRifa = async (req, res) => {
  const bilhetes = await prisma.bilhete.findMany({
    where: { rifaId: Number(req.params.rifaId) },
    include: { participante: true },
    orderBy: { numero: 'asc' },
  })
  res.json(bilhetes)
}

exports.atribuir = async (req, res) => {
  const { participanteId } = req.body
  const bilhete = await prisma.bilhete.update({
    where: { id: Number(req.params.id) },
    data: { participanteId: Number(participanteId) },
    include: { participante: true },
  })
  res.json(bilhete)
}

exports.registrarPagamento = async (req, res) => {
  const { pago } = req.body
  const bilhete = await prisma.bilhete.update({
    where: { id: Number(req.params.id) },
    data: {
      pago: Boolean(pago),
      dataPagamento: pago ? new Date() : null,
    },
    include: { participante: true },
  })
  res.json(bilhete)
}

exports.atribuirLote = async (req, res) => {
  const { bilhetesIds, participanteId } = req.body

  if (!Array.isArray(bilhetesIds) || !participanteId) {
    return res.status(400).json({ erro: 'bilhetesIds e participanteId são obrigatórios' })
  }

  await prisma.bilhete.updateMany({
    where: { id: { in: bilhetesIds.map(Number) } },
    data: { participanteId: Number(participanteId) },
  })

  res.json({ mensagem: `${bilhetesIds.length} bilhetes atribuídos com sucesso` })
}
