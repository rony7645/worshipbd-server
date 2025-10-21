const { log } = require("console");
const app = require("./app")
require("dotenv").config();
const connectDB = require("./config/dbConfig");

connectDB()
app.listen(process.env.PORT, () => {
    console.log(`Server is running at ${process.env.PORT}`)
})