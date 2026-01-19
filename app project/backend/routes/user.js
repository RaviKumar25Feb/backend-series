const express = require("express");
const router = express.Router();

const createUser = require("../controller/createUser");
const getUser = require("../controller/getUser");
const updateUser = require("../controller/updateUser");
const deleteUser = require("../controller/deleteUser");

router.get("/getUser", getUser);
router.post("/createUser", createUser);
router.delete("/deleteUser/:id", deleteUser);
router.put("/updateUser/:id", updateUser);

module.exports = router;