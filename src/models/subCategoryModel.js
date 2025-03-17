const mongoose = require('mongoose')
const { Schema } = mongoose;

const subCategorySchema = new Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    status: {
        type: String,
        default: 'waiting',
        enum: ['approved', 'rejected', 'waiting']
    },
    isActive: {
        type: Boolean,
        default: false
    },
    category: {
        type: Schema.Types.ObjectId,
        ref: 'Category'
    },
    created: {
        type: Date,
        default: new Date()
    },
    updated: {
        type: Date
    }
})


module.exports = mongoose.model('SubCategory', subCategorySchema)