const Student = require("../model/student");

const updateUser = async(req, res) => {
    try{
        const {id} = req.params;
        const {name, email} = req.body;
        const data = await Student.findByIdAndUpdate(id, {name: name, email: email}, {new: true});
        res.send({
            status: true,
            data: data,
            message: "user updated"
        })
    }
    catch(e){
        res.send({
            status: false,
            message: "error in updating user"
        })
    }
}

module.exports = updateUser;