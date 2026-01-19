//import the todo schema model
const Todo = require("../models/Todo")

// define the route handler
exports.createTodo = async(req, res) => {
    try{
        //extract title and description from requent ki body
        const {title, description} = req.body;
        //create a new todo object and insert into db
        const response = await Todo.create({title, description});
        // send a json response with a success flag
        res.status(200).json(
            {
                success: true,
                data: response,
                message: "Entry created successfully",
            }
        );
    }
    catch(err){
        console.log(err)
        console.error(err)
        res.status(500).json(
            {
                success: false,
                data: "Internal server error",
                message: err.message,
            }
        );
    }
}