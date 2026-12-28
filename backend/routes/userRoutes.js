const express = require("express");
const User = require("../models/User");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, adminOnly, async (req, res) => {
    const users = await User.find({
        role: "user"
    })
        .select("name email")
        .sort({ name: 1 });

    res.json(users);
});

module.exports = router;