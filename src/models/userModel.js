const mongoose = require('mongoose')

const { Schema } = mongoose;

const userSchema = new Schema({
    firstname: {
        type: String,
        required: true
    },
    lastname: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    mobile: {
        type: Number,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        default: 'user',
        enum: ['user', 'merchant', 'admin']
    },
    city: {
        type: String,
        default: 0
    },
    verified: {
        type: Boolean,
        default: false
    }
})


module.exports = mongoose.model('Users', userSchema)