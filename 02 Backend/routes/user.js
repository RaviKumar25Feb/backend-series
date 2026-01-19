const express = require("express");
const router = express.Router();

const {login, signup} = require("../controllers/auth");
const {auth, isStudent, isAdmin} = require("../middlewares/auth");

router.post("/login", login);
router.post("/signup", signup);

//test protected route
router.get("/test", auth, (req, res) => {
    res.json({
        success: true,
        message: "Welcome to the protected route for test"
    });
});

//protected routes for stuents
router.get("/student", auth, isStudent, (req, res) => {
    res.json({
        success: "Welcome to the protected route for the student."
    });
});

//protected routes for admin
router.get("/admin", auth, isAdmin, (req, res) => {
    res.json({
        success: "Welcome to the protected route of admin"
    })
})

module.exports = router;