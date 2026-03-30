const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

// Register
router.post("/register", async (req, res) => {
    const student = new Student(req.body);
    await student.save();
    res.json({ message: "Registered Successfully" });
});

// Login
router.post("/login", async (req, res) => {
    const user = await Student.findOne(req.body);
    if(user){
        res.json({ success: true, user });
    } else {
        res.json({ success: false });
    }
});

module.exports = router;