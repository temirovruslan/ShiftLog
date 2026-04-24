import mongoose from 'mongoose'
import { Schema, InferSchemaType } from 'mongoose'


const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['worker', 'manager'],
        default: 'worker'
    },
    site: {
        type: Schema.Types.ObjectId,
        ref: "Site",
        required: true
    }
})
export type UserDocument = InferSchemaType<typeof userSchema>

export default mongoose.model('User', userSchema)

