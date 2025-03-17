const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(`${process.env.DB_URL}`)
            .then(() => {
                console.log('Database is connected');
            })
    } catch (err) {
        console.log("Database is not connected", err);
    }
}

module.exports = connectDB;