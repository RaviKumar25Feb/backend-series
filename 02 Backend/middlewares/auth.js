//auth, isStudent, isAdmin

const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.auth = (req, res, next) => {
    try{
        //extract the jwt token
        //panding other to ways to fetch token
        console.log("Hello jee")
        console.log("Request body is:", req.body); // 👈 ADD THIS LINE
        const token = req.body.token;
        console.log("hello guyes.")
        if(!token){
            return res.status(401).json({
                success: false,
                message:"Token Missing"
            });
        }

        //varify the token
        try{
            const payload = jwt.verify(token, process.env.JWT_SECRET);
            console.log(payload);

            req.user = payload;
        } catch(error){
            return res.status(401).json({
                success: false,
                message: "Token is invalid"
            })
        }
        next();
    } 
    catch(error) {
        return res.status(401).json({
            success: false,
            message: "Something went wrong, while varifying the token"
        });
    }
}


exports.isStudent = (req, res, next) => {
    try{
        if(req.user.role !== "Student") {
            return res.status(401).json({
                success: false,
                message: "Protected route for students"
            });
        }
        next();
    }
    catch(error) {
        return res.status(500).json({
            success : false,
            message: "User role is not matching"
        });
    }
}

exports.isAdmin = (req, res, next) => {
        try{
        if(req.user.role !== "Admin") {
            return res.status(401).json({
                success: false,
                message: "Protected route for admin"
            });
        }
        next();
    }
    catch(error) {
        return res.status(500).json({
            success : false,
            message: "User role is not matching"
        });
    }
}