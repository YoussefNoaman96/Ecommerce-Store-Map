require('dotenv').config();

const mongoose = require('mongoose');

const MONGO_URL = process.env.MONGO_URL;

const connectDB = async () => {
    try{
        await mongoose.connect(MONGO_URL)
        console.log('MongoDB Connected Successfully');
    }
    catch(error){
        console.error('MongoDB Connection Failed:', error.message);
        process.exit(1); // Exit the process with failure
    }
}

module.exports = connectDB;