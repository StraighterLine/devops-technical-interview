import express from 'express'
import cors from 'cors'
import healthRouter from './routes/health.js'
import itemsRouter from './routes/items.js'

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the interview backend API' })
})

app.use('/api/health', healthRouter)
app.use('/api/items', itemsRouter)

app.listen(PORT, () => {
  console.log(`API server listening on http://localhost:${PORT}`)
})
