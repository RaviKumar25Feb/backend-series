//import the todo schema model
const Todo = require("../models/Todo")

// define the route handler
exports.deleteTodo = async(req, res) => {
    try{
        const {id} = req.params;
        await Todo.findByIdAndDelete(id)

        res.status(201).json(
            {
                success: true,
                message: "Todo is deleted"
            }
        )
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