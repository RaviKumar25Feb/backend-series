const express = require("express")
const router = express.Router();

//import the controller
const {createTodo} = require("../controller/createTodo")
const {getTodos} = require("../controller/getTodos")
const {getTodoById} = require("../controller/getTodos")
const {updateTodo} = require("../controller/updateTodo")
const {deleteTodo} = require("../controller/deleteTodo")


//define api routes or map controller with api route
router.post("/createTodo", createTodo);
router.get("/getTodos", getTodos);
router.get("/getTodos/:id", getTodoById);
router.put("/updateTodo/:id", updateTodo);
router.delete("/deleteTodo/:id", deleteTodo);

module.exports = router;