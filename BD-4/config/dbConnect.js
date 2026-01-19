const mongoose = require("mongoose");

//find the url of db from process obj
require('dotenv').config();

const dbConnect = () => {
    mongoose.connect(process.env.DATABASE_URL)
    .then(()=> {console.log("Connection is Successfull.")})
    .catch((e)=> {
        console.log("Connection is failed.");
        console.log(e);
        process.exit(1);
    })
}

module.exports = dbConnect;