//import the todo schema model
const Todo = require("../models/Todo")

// define the route handler
exports.updateTodo = async(req, res) => {
    try{
        // const id = req.params.id;
        const {id} = req.params;
        const {title, description} = req.body;
        const todo = await Todo.findByIdAndUpdate(
            {_id: id},
            {title, description, updatedAt: Date.now()}
        )

        res.status(200).json(
            {
                success: true,
                data: todo,
                message: `Successfully updated item id ${id}`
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