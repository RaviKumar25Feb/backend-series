const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
    {
        name: {type: String},
        email: {type: String},
        password: {type: Number}
    }
);

module.exports = mongoose.model("Student", studentSchema);