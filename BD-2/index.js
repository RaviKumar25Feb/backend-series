const express = require("express")
const app = express();

//load config from env file
require("dotenv").config();

const PORT = process.env.PORT || 4000;

//middle ware body parser
app.use(express.json());

//import the routes
const todoRoutes = require("./routes/todos")
//mount the todo api routes
app.use("/api/v1", todoRoutes);

//start the server
app.listen(PORT, () => {
    console.log(`Server started at ${PORT}`);
})

//import and db connection
const dbConnect = require("./config/database")
dbConnect();

//defult routes
app.get('/', (req, res) =>{
    res.send(`<h1>This is Homepage Baby</h1>`)
})