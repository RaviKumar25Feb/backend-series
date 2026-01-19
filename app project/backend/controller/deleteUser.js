const Student = require("../model/student");

const deleteUser = async(req, res) => {
    try{
        const {id} = req.params;
        const data = await Student.findByIdAndDelete(id);
        res.send({
            status: true,
            data: data,
            message: "user deleted"
        })
    }
    catch(e){
        res.send({
            status: false,
            message: "error in deleting user"
        })
    }
}

module.exports = deleteUser;