const mongoose = require("mongoose");

require("dotenv").config();
const URL = process.env.URL;

const dbConnect = async() => {
    mongoose.connect(URL)
    .then(() => {
        console.log("DB connected")
    }).catch((err) => {
        console.log("Error in DB");
        process.exit(1);
    });
}

module.exports = dbConnect;