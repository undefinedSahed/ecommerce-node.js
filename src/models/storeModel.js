const mongoose = require('mongoose');
const { Schema } = mongoose;


const storeSchema = new Schema ({
    storename: {
        type: String,
        required: true
    },
    officialemail: {
        type: String,
        required: true
    },
    officialmobile: {
        type: Number,
        required: true
    },
    storeaddress: {
        type: String,
        required: true
    },
    products: [
        {
            type: Schema.Types.ObjectId,
            ref: 'Product'
        }
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref: 'Users',
        required: true
    }
})


module.exports = mongoose.model('Store', storeSchema);