const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const prisma = new PrismaClient()

exports.login = async (req, res) => {
  const { email, senha } = req.body

  if (!email || !senha) {
    return res.status(400).json({ erro: 'Email e senha são obrigatórios' })
  }

  const user = await prisma.user.findUnique({ where: { email } })

  if (!user || !(await bcrypt.compare(senha, user.senha))) {
    return res.status(401).json({ erro: 'Credenciais inválidas' })
  }

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' })

  res.json({ token, user: { id: user.id, nome: user.nome, email: user.email } })
}

exports.register = async (req, res) => {
  const { nome, email, senha } = req.body

  if (!nome || !email || !senha) {
    return res.status(400).json({ erro: 'Nome, email e senha são obrigatórios' })
  }

  const existe = await prisma.user.findUnique({ where: { email } })
  if (existe) {
    return res.status(409).json({ erro: 'Email já cadastrado' })
  }

  const senhaHash = await bcrypt.hash(senha, 10)
  const user = await prisma.user.create({ data: { nome, email, senha: senhaHash } })

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '7d' })

  res.status(201).json({ token, user: { id: user.id, nome: user.nome, email: user.email } })
}

exports.me = async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.userId },
    select: { id: true, nome: true, email: true, createdAt: true },
  })
  res.json(user)
}
