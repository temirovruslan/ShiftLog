import mongoose from 'mongoose'
import { Schema, InferSchemaType } from 'mongoose'


const siteSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true

    },
    address: {
        type: String,
        required: true
    },
    manager: {
        type: Schema.Types.ObjectId,
        ref: "User"
    },
    workers: {
        // an array of ObjectIds
        workers: [{ type: Schema.Types.ObjectId, ref: 'User' }]

    }
})
export type SiteDocument = InferSchemaType<typeof siteSchema>


export default mongoose.model("Site", siteSchema)