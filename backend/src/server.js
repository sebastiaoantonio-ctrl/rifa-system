require('dotenv').config()
const express = require('express')
const cors = require('cors')

const authRoutes = require('./routes/auth')
const rifasRoutes = require('./routes/rifas')
const bilhetesRoutes = require('./routes/bilhetes')
const participantesRoutes = require('./routes/participantes')
const financeiroRoutes = require('./routes/financeiro')
const sorteioRoutes = require('./routes/sorteio')

const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/rifas', rifasRoutes)
app.use('/api/bilhetes', bilhetesRoutes)
app.use('/api/participantes', participantesRoutes)
app.use('/api/financeiro', financeiroRoutes)
app.use('/api/sorteio', sorteioRoutes)

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))

const PORT = process.env.PORT || 3001
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`))
