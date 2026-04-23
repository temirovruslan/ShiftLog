// index.ts only launch the server
import app from './app'

const PORT = 5000



app.listen(PORT, () => {
    console.log(`✅✅✅ Server runs at port ${PORT} ✅✅✅`)
})