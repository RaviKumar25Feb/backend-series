//import the todo schema model
const Todo = require("../models/Todo")

// define the route handler
exports.getTodos = async(req, res) => {
    try{
        //fetch all todo items from db
        const todos = await Todo.find({});
        //response
        res.status(201).json(
            {
                seccuss: true,
                data: todos,
                message: "Entire data fetched succussfully",
            }
        )
    }
    catch(err){
        console.log("Todos not fetched")
        res.status(404).json(
            {
                success: false,
                message: "Error aa gya hai",
                error: err.message,
            }
        )
    }
}


exports.getTodoById = async(req, res) => {
    try{
        // extract todo bases on id
        const id = req.params.id;
        console.log(id)
        const todo = await Todo.findById({_id: id});

        //if no data found
        if(!todo){
            return res.status(404).json(
                {
                    success: false,
                    message: "No data found with given id",
                }
            )
        }

        //if data found
        res.status(201).json(
            {
                seccuss: true,
                data: todo,
                message: "Entire data fetched succussfully",
            }
        )
    }
    catch(e){
        console.log("Single todo not fetched")
        res.status(404).json(
            {
                success: false,
                message: "Error aa gya hai",
                error: err.message,
            }
        )
    }
}