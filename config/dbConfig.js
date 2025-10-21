const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DB_URI)
        console.log("Database connect successfull");
        
    } catch (error) {
       console.log(error.message); 
    }
}

module.exports = connectDB;