import 'dotenv/config'
import app from './app'
import connectDB from './db/connect';

const PORT = process.env.PORT || 5000;



app.listen(PORT, async () => {
    try {
        await connectDB(process.env.MONGO_URI)
        console.log(`✅✅✅ Server runs at port ${PORT} ✅✅✅`)

    } catch (error) {
        console.log(error)
    }
})