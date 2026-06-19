const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

exports.listar = async (req, res) => {
  const rifas = await prisma.rifa.findMany({
    include: { _count: { select: { bilhetes: true } } },
    orderBy: { createdAt: 'desc' },
  })
  res.json(rifas)
}

exports.buscar = async (req, res) => {
  const rifa = await prisma.rifa.findUnique({
    where: { id: Number(req.params.id) },
    include: {
      bilhetes: {
        include: { participante: true },
        orderBy: { numero: 'asc' },
      },
    },
  })
  if (!rifa) return res.status(404).json({ erro: 'Rifa não encontrada' })
  res.json(rifa)
}

exports.criar = async (req, res) => {
  const { nome, descricao, totalBilhetes, valorBilhete, dataSorteio } = req.body

  if (!nome || !totalBilhetes || !valorBilhete || !dataSorteio) {
    return res.status(400).json({ erro: 'Campos obrigatórios: nome, totalBilhetes, valorBilhete, dataSorteio' })
  }

  const rifa = await prisma.rifa.create({
    data: { nome, descricao, totalBilhetes: Number(totalBilhetes), valorBilhete: Number(valorBilhete), dataSorteio: new Date(dataSorteio) },
  })

  // Gera todos os bilhetes automaticamente
  const bilhetes = Array.from({ length: Number(totalBilhetes) }, (_, i) => ({
    numero: i + 1,
    rifaId: rifa.id,
  }))
  await prisma.bilhete.createMany({ data: bilhetes })

  res.status(201).json(rifa)
}

exports.atualizar = async (req, res) => {
  const { nome, descricao, valorBilhete, dataSorteio, status } = req.body
  const rifa = await prisma.rifa.update({
    where: { id: Number(req.params.id) },
    data: {
      ...(nome && { nome }),
      ...(descricao !== undefined && { descricao }),
      ...(valorBilhete && { valorBilhete: Number(valorBilhete) }),
      ...(dataSorteio && { dataSorteio: new Date(dataSorteio) }),
      ...(status && { status }),
    },
  })
  res.json(rifa)
}

exports.deletar = async (req, res) => {
  await prisma.rifa.delete({ where: { id: Number(req.params.id) } })
  res.status(204).send()
}
