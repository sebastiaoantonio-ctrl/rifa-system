const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

exports.listar = async (req, res) => {
  const participantes = await prisma.participante.findMany({
    include: { _count: { select: { bilhetes: true } } },
    orderBy: { nome: 'asc' },
  })
  res.json(participantes)
}

exports.buscar = async (req, res) => {
  const participante = await prisma.participante.findUnique({
    where: { id: Number(req.params.id) },
    include: {
      bilhetes: {
        include: { rifa: true },
        orderBy: { numero: 'asc' },
      },
    },
  })
  if (!participante) return res.status(404).json({ erro: 'Participante não encontrado' })
  res.json(participante)
}

exports.criar = async (req, res) => {
  const { nome, telefone, email } = req.body

  if (!nome) return res.status(400).json({ erro: 'Nome é obrigatório' })

  const participante = await prisma.participante.create({
    data: { nome, telefone, email },
  })
  res.status(201).json(participante)
}

exports.atualizar = async (req, res) => {
  const { nome, telefone, email } = req.body
  const participante = await prisma.participante.update({
    where: { id: Number(req.params.id) },
    data: {
      ...(nome && { nome }),
      ...(telefone !== undefined && { telefone }),
      ...(email !== undefined && { email }),
    },
  })
  res.json(participante)
}

exports.deletar = async (req, res) => {
  await prisma.participante.delete({ where: { id: Number(req.params.id) } })
  res.status(204).send()
}
