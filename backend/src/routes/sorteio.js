const express = require('express')
const router = express.Router()
const auth = require('../middleware/auth')
const { sortear } = require('../controllers/sorteioController')

router.use(auth)
router.post('/:rifaId', sortear)

module.exports = router
