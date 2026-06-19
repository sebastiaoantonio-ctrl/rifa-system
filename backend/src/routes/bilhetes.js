const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const { listarPorRifa, atribuir, registrarPagamento, atribuirLote } = require('../controllers/bilhetesController')

router.use(auth)
router.get('/rifa/:rifaId', listarPorRifa)
router.put('/:id/atribuir', atribuir)
router.put('/:id/pagamento', registrarPagamento)
router.put('/lote/atribuir', atribuirLote)

module.exports = router
