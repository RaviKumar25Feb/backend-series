const express = require("express")
const app = express()

const bodyParser = require("body-parser")
app.use(bodyParser.json())


app.listen(3000, () => {
    console.log("Server started at port no 3000")
})


app.get('/', (req, res) => {
    res.send("Hello Jee, Kaise Ho Sare")
})


app.post('/api/cars', (req, res) => {
    const {name, brand} = req.body;
    console.log(name)
    console.log(brand)
    res.send("Car submitted sucsfuly")
})


const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/myDatabase')
.then( () => {console.log("Connection done")})
.catch( (error) => {console.log("Recieved an error")})