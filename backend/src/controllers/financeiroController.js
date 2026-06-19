const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

exports.resumoGeral = async (req, res) => {
  const rifas = await prisma.rifa.findMany({
    include: { bilhetes: true },
  })

  const resumo = rifas.map((rifa) => {
    const totalBilhetes = rifa.bilhetes.length
    const vendidos = rifa.bilhetes.filter((b) => b.participanteId !== null).length
    const pagos = rifa.bilhetes.filter((b) => b.pago).length
    const arrecadado = pagos * rifa.valorBilhete
    const aReceber = (vendidos - pagos) * rifa.valorBilhete
    const potencial = totalBilhetes * rifa.valorBilhete

    return {
      rifaId: rifa.id,
      rifaNome: rifa.nome,
      status: rifa.status,
      totalBilhetes,
      vendidos,
      disponiveis: totalBilhetes - vendidos,
      pagos,
      arrecadado,
      aReceber,
      potencial,
    }
  })

  const totais = {
    arrecadadoTotal: resumo.reduce((acc, r) => acc + r.arrecadado, 0),
    aReceberTotal: resumo.reduce((acc, r) => acc + r.aReceber, 0),
    potencialTotal: resumo.reduce((acc, r) => acc + r.potencial, 0),
    rifas: resumo,
  }

  res.json(totais)
}

exports.resumoPorRifa = async (req, res) => {
  const rifa = await prisma.rifa.findUnique({
    where: { id: Number(req.params.rifaId) },
    include: { bilhetes: { include: { participante: true } } },
  })

  if (!rifa) return res.status(404).json({ erro: 'Rifa não encontrada' })

  const vendidos = rifa.bilhetes.filter((b) => b.participanteId !== null)
  const pagos = vendidos.filter((b) => b.pago)
  const devedores = vendidos
    .filter((b) => !b.pago)
    .reduce((acc, b) => {
      if (!b.participante) return acc
      const existente = acc.find((d) => d.id === b.participante.id)
      if (existente) {
        existente.bilhetes.push(b.numero)
        existente.valorDevido += rifa.valorBilhete
      } else {
        acc.push({
          id: b.participante.id,
          nome: b.participante.nome,
          telefone: b.participante.telefone,
          bilhetes: [b.numero],
          valorDevido: rifa.valorBilhete,
        })
      }
      return acc
    }, [])

  res.json({
    rifa: { id: rifa.id, nome: rifa.nome, valorBilhete: rifa.valorBilhete, dataSorteio: rifa.dataSorteio },
    totalBilhetes: rifa.totalBilhetes,
    vendidos: vendidos.length,
    disponiveis: rifa.totalBilhetes - vendidos.length,
    pagos: pagos.length,
    arrecadado: pagos.length * rifa.valorBilhete,
    aReceber: (vendidos.length - pagos.length) * rifa.valorBilhete,
    potencial: rifa.totalBilhetes * rifa.valorBilhete,
    devedores,
  })
}
