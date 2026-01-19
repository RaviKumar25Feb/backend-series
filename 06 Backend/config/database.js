const mongoose = require("mongoose");
require("dotenv").config();
const DB_URL = process.env.DATABASE_URL;

exports.connectDb = () => {
    mongoose.connect(DB_URL)
    .then(() => {
        console.log("DB connected successfully");
    })
    .catch((err) => {
        console.log(err);
        console.log("Issue in DB connection");
        process.exit(1);
    });
};