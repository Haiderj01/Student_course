const express = require("express");
const router = express.Router();
const Enrollment = require("../models/Enrollment");

// Enroll
router.post("/", async (req, res) => {
    const enroll = new Enrollment(req.body);
    await enroll.save();
    res.json({ message: "Enrolled Successfully" });
});

module.exports = router;