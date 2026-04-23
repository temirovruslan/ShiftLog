import express from 'express'
import shiftRouter from './routes/shifts.routes'

const app = express()

// server use it: able to read JSON
app.use(express.json())
app.use('/api/shifts', shiftRouter)

// to test app is working
app.get('/', (req, res) => {
    res.json({ message: 'ShiftLog API is running' })
})


export default app