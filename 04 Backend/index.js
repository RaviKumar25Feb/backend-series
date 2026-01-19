// import express and create instance of it
const express = require("express")
const app = express();

//parsing the data using middleware
app.use(express.json());

//load evn file variables to process obj
require('dotenv').config();

//import port no.
const PORT = process.env.PORT || 5000

//import blog route and mount it
const blog = require('./routes/Blog');
app.use('/api/v1', blog);

//start the server
app.listen(PORT, () => {
    console.log("Server has been started!");
});

//our default routes
app.get("/", (req, res) => {
    res.send(`<h1>This is our HOMEPAGE baby.</h1>`)
})

//import the db connection
const dbConnect = require("./config/dbConnect")
dbConnect();