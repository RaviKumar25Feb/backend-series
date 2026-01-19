const Student = require("../model/student");

const getUser = async(req, res) => {
    try{
        const data = await Student.find();

        if(data.length === 0) {
            return res.send({
                status: true,
                message: "Data is not available",
                data: []
            })
        }

        res.send({
            status: true,
            data: data,
            message: "get all the users"
        })
    }
    catch(e){
        res.send({
            status: false,
            message: "error in getting users"
        })
    }
}

module.exports = getUser;