import express from 'express'
import shiftRouter from './routes/shifts.routes'
import errorHandlerMiddleware from './middleware/errorHandler'
import mainRouter from './routes/main.router'

const app = express()
app.use(express.json()) // express.json - must be before any routes

app.use('/api', mainRouter)
// server use it: able to read JSON
app.use('/api/shifts', shiftRouter)
// error handlers (always registered last so they catch errors from all routes above)
app.use(errorHandlerMiddleware)



export default app