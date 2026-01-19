const Student = require("../model/student");

const createUser = async (req, res) => {
    try {
        const { name, email } = req.body;

        if (!name || !email) {
            return res.status(400).send({
                status: false,
                message: "Name and email are required"
            });
        }

        const data = await Student.create({ name, email });

        res.status(201).send({
            status: true,
            data: data,
            message: "User added successfully"
        });
    } catch (e) {
        res.status(500).send({
            status: false,
            message: "Error in adding user to DB",
            error: e.message
        });
    }
};

module.exports = createUser;
