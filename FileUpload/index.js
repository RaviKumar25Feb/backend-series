//app create
const express = require("express");
const app = express();

//port find karna h
require("dotenv").config();
const PORT = process.env.PORT || 5000;

//middleware add karni h
app.use(express.json());
const fileupload = require("express-fileupload");
app.use(fileupload());

//db se connect krna h
const db = require("./config/database");
db.dbConnect();

//cloud se connect krna h
const cloudinary = require("./config/cloudinary");
cloudinary.cloudinaryConnect();

//api route mount karna h
const Upload = require("./routes/FileUpload");
app.use("/api/v1/upload", Upload);

//activate server
app.listen(PORT, () => {
    console.log(`App is running at port ${PORT}`);
})