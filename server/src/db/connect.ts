

import mongoose from 'mongoose'
import dns from 'dns'

dns.setServers(['1.1.1.1', '8.8.8.8'])
const connectDB = (url: string) => {
    return mongoose.connect(url)
}


export default connectDB



