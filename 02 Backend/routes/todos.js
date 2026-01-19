const express = require("express")
const router = express.Router();

//import the controller first then map that with url or api
const {createTodo} = require("../controller/createTodo")

//define api routes
router.post("/createTodo", createTodo);

module.exports = router;