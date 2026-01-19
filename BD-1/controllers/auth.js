const bcrypt = require("bcrypt");
const User = require("../model/user");

//signup route handler
exports.signup = async (req, res) => {
    try{
        //get data of user
        const {name, email, password, role} = req.body;

        //check if user already exist
        const existingUser = await User.findOne({email});
        if(existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already Exists",
            });
        }

        //secure password first
        let hashedPassword;
        try {
            hashedPassword = await bcrypt.hash(password, 10);
        }
        catch(e) {
            return res.status(500).json({
                success: false,
                message: "Error in hashing password"
            })
        }

        //entry create for user in db
        const user = await User.create({
            name, email, password:hashedPassword, role
        })

        //return response
        return res.status(200).json({
            success: true,
            message: "User Account Created Successfully",
        })
    }
    catch(error){
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "User can't be registered, please try again later"
        })
    }
}
