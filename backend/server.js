require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDatabase = require("./config/database");
const seedAdmin = require("./config/seedAdmin");

const authRoutes = require("./routes/authRoutes");
const issueRoutes = require("./routes/issueRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173"
}));

app.use(express.json({ limit: "64kb" }));

// Health API
app.get("/", (req, res) => {
    res.json({ message: "ResolveDesk API is running" });
});

app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
});

// Application routes
app.use("/api/auth", authRoutes);
app.use("/api/issues", issueRoutes);
app.use("/api/users", userRoutes);

// Invalid routes
app.use((req, res) => {
    res.status(404).json({
        message: "Endpoint not found"
    });
});

// Global error handler
app.use((error, req, res, next) => {
    console.error(error.message);

    if (
        error.name === "ValidationError" ||
        error.type === "entity.parse.failed"
    ) {
        return res.status(400).json({
            message: "Invalid request data"
        });
    }

    res.status(500).json({
        message: "Internal server error"
    });
});

// Start server
const startServer = async () => {
    if (!process.env.JWT_SECRET ||
        process.env.JWT_SECRET.length < 24) {
        throw new Error("A secure JWT_SECRET is required");
    }

    await connectDatabase();
    await seedAdmin();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer().catch((error) => {
    console.error(error.message);
    process.exit(1);
});