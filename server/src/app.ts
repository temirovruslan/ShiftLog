import express from 'express'
import shiftRouter from './routes/shifts.routes'
import errorHandlerMiddleware from './middleware/errorHandler'


const app = express()

// server use it: able to read JSON
app.use(express.json())
app.use('/api/shifts', shiftRouter)
// error handlers (always registered last so they catch errors from all routes above)
app.use(errorHandlerMiddleware)



export default app