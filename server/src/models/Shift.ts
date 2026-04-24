// We import tools from mongoose library:
// mongoose - main tool to work with MongoDB
// Schema - lets us define the shape/rules of our data
// InferSchemaType - automatically creates a TypeScript type from our schema
import mongoose, { Schema, InferSchemaType } from 'mongoose'

// Think of ObjectId like a passport number
// Every document (row) in MongoDB gets a unique ObjectId automatically
// 
// TWO versions exist - don't mix them up:
// Schema.Types.ObjectId → use INSIDE schema when defining fields
// mongoose.Types.ObjectId → use OUTSIDE schema in controllers/logic

// We create a schema = a TEMPLATE that describes what a Shift looks like
// Think of it like a form with specific fields that must be filled
const shiftSchema = new Schema(
    {
        // Which worker did this shift?
        // Not storing the name - storing a LINK (reference) to the User document
        // Like storing a phone number instead of writing out all their info
        worker: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },


        site: {
            type: Schema.Types.ObjectId,
            ref: 'Site'
            // required: true    later add this 
        },


        startTime: {
            type: Date,   // stores date and time e.g. "2026-04-20 08:00"
            required: true
        },


        endTime: {
            type: Date // 
        },


        duration: {
            type: Number
        },


        notes: {
            type: String,
            maxlength: 1000
        },


        status: {
            type: String,
            enum: ['active', 'completed'],
            default: 'active'

        }
    },

    // automatically adds createdAt and updatedAt fields
    { timestamps: true }
)

// InferSchemaType reads our schema and automatically creates a TypeScript type
// This means TypeScript knows exactly what fields a Shift has
// If you make a typo like shift.starrTime - TypeScript will warn you immediately
export type ShiftDocument = InferSchemaType<typeof shiftSchema>

// Create a Model from our schema
// Model = the tool we use to talk to MongoDB
// 'Shift' = name of the collection in MongoDB (becomes 'shifts' automatically)
// Now we can do: Shift.find(), Shift.create(), Shift.findById() etc.
export default mongoose.model('Shift', shiftSchema)