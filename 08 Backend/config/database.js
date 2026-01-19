const mongoose = require("mongoose");
require("dotenv").config();

exports.dbConnect = () => {
    mongoose.connect(process.env.DATABASE_URL)
    .then( () => {console.log("DB connected successfully")})
    .catch( (e) => {
        console.error(e.message);
        console.log("DB connnection failed!");
        process.exit(1);
    })
}