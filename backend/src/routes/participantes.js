const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const { listar, buscar, criar, atualizar, deletar } = require('../controllers/participantesController')

router.use(auth)
router.get('/', listar)
router.get('/:id', buscar)
router.post('/', criar)
router.put('/:id', atualizar)
router.delete('/:id', deletar)

module.exports = router
