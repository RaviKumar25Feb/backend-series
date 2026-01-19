const bcrypt = require("bcrypt");
const User = require("../model/user");
const jwt = require("jsonwebtoken");
require("dotenv").config();

//signup route handler
exports.signup = async (req, res) => {1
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


//login
exports.login = async (req, res) => {
    try{
        //date fetch
        const {email, password} = req.body;

        //validation on email and pass
        if(!email || !password)
        {
            return res.status(500).json({
                success: false,
                message: "Please fill all details",
            })
        }

        //check user exist or not
        let user = await User.findOne({email});
        if(!user)
        {
            return res.status(401).json({
                success: false,
                message: "User is not registered",
            })
        }

        const payload = {
            email: user.email,
            id: user._id,
            role: user.role,
        }

        //varify password and generate jwt token
        if(await bcrypt.compare(password, user.password))
        {
            //password matched
            let token = jwt.sign(payload, process.env.JWT_SECRET,
                {
                    expiresIn: "2h"
                }
            );

            user = user.toObject();
            user.token = token;
            user.password = undefined;

            const options = {
                expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
                httpOnly: true,
            }

            //create a cookie
            res.cookie("myCookie", token, options).status(200).json({
                success: true,
                token,
                user,
                message: "User logged in successfully",
            });
        }
        else {
            //pass doesn't match
            return res.status(403).json({
                success: true,
                message: "Password did not match",
            })
        }
    }
    catch(e){
        console.log(e);
        return res.status(500).json({
            success: false,
            message: "Login failed"
        })
    }
}