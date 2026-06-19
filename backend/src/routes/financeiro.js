const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const { resumoGeral, resumoPorRifa } = require('../controllers/financeiroController')

router.use(auth)
router.get('/', resumoGeral)
router.get('/rifa/:rifaId', resumoPorRifa)

module.exports = router
