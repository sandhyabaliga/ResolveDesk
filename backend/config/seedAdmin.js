const User = require("../models/User");
const bcrypt = require("bcryptjs");

const seedAdmin = async () => {
    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password || password.length < 8) {
        throw new Error("Valid admin credentials are required");
    }

    const existing = await User.findOne({
        email: email.trim().toLowerCase()
    });

    if (existing) {
        if (existing.role !== "admin") {
            throw new Error("Admin email is already in use");
        }

        return;
    }

    await User.create({
        name: process.env.ADMIN_NAME || "Administrator",
        email: email.trim().toLowerCase(),
        password: await bcrypt.hash(password, 12),
        role: "admin"
    });

    console.log("Administrator account created");
};

module.exports = seedAdmin;