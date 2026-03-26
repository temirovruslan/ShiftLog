import express from 'express'
import testRouter from './routes/test.routes'

const app = express()

// server use it: able to read JSON
app.use(express.json())

// server use it: for the path of "/api/test" is this path testRouter
app.use('/api/test', testRouter)

export default app