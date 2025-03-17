const mongoose = require('mongoose')
const { Schema } = mongoose;

const CategorySchema = new Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    isActive: {
        type: Boolean,
        default: false
    },
    status: {
        type: String,
        default: 'waiting',
        enum: ['approved', 'rejected', 'waiting']
    },
    subcategory: [
        {
            type: Schema.Types.ObjectId,
            ref: 'SubCategory'
        }
    ],
    created: {
        type: Date,
        default: new Date()
    },
    updated: {
        type: Date
    }
})


module.exports = mongoose.model('Category', CategorySchema)