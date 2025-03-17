const app = require('./src/app');
const connectDB = require('./src/config/dbConnection');
const dotenv = require("dotenv")

const PORT = process.env.PORT || 3000;

dotenv.config({
    path: "./.env"
})

connectDB();

app.listen(PORT, ()=>{
    console.log(`Port is runnning on ${PORT}`);
})