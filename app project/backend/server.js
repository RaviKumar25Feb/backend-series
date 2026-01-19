require("dotenv").config();

const express = require("express");
const app = express();

const cors = require("cors");
app.use(cors());

app.use(express.json());

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("Server started!");
})

const router = require("./routes/user");
app.use("/api/v1", router);

app.get("/", (req, res) => {
    res.send(`<h1>This is Homepage!</h1>`);
});

const dbConnect = require("./config/dbConnect");
dbConnect();
