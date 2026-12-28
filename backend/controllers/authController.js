const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const generateToken = (userId) => {
    return jwt.sign(
        { id: userId },
        process.env.JWT_SECRET,
        { expiresIn: "8h" }
    );
};

// Register a regular user
exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body || {};

        if (!name?.trim() || !email?.trim() ||
            typeof password !== "string" ||
            password.length < 8 || password.length > 72) {
            return res.status(400).json({
                message: "Enter valid details and a password of 8–72 characters"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (!/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
            return res.status(400).json({
                message: "Enter a valid email address"
            });
        }

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email is already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            role: "user"
        });

        res.status(201).json({
            message: "Registration successful",
            token: generateToken(user._id),
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email is already registered"
            });
        }

        res.status(500).json({
            message: "Registration failed"
        });
    }
};

// Common login logic
const loginWithRole = async (req, res, role) => {
    try {
        const { email, password } = req.body || {};

        if (typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() || !password ||
            password.length > 72) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase(),
            role: role
        }).select("+password");

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        res.status(200).json({
            message: "Login successful",
            token: generateToken(user._id),
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Login failed"
        });
    }
};

// Regular user login
exports.login = (req, res) => {
    return loginWithRole(req, res, "user");
};

// Separate administrator login
exports.adminLogin = (req, res) => {
    return loginWithRole(req, res, "admin");
};