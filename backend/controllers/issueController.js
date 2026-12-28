const mongoose = require("mongoose");
const Issue = require("../models/Issue");
const User = require("../models/User");
const Comment = require("../models/Comment");

const isOwner = (issue, user) =>
    issue.createdBy.toString() === user._id.toString();

const canEdit = (issue, user) =>
    user.role === "admin" || isOwner(issue, user);

const validIssue = ({ title, description, priority }) =>
    typeof title === "string" &&
    title.trim().length > 0 &&
    title.length <= 120 &&
    typeof description === "string" &&
    description.trim().length > 0 &&
    description.length <= 3000 &&
    ["Low", "Medium", "High", "Urgent"].includes(priority);

// Retrieve all issues
exports.getIssues = async (req, res) => {
    const issues = await Issue.find()
        .populate("createdBy", "name email")
        .populate("assignedTo", "name email")
        .sort({ updatedAt: -1 });

    res.json(issues);
};

// Create issue
exports.createIssue = async (req, res) => {
    const {
        title,
        description,
        priority = "Medium"
    } = req.body || {};

    if (!validIssue({ title, description, priority })) {
        return res.status(400).json({
            message: "Invalid issue details"
        });
    }

    const issue = await Issue.create({
        title,
        description,
        priority,
        createdBy: req.user._id
    });

    res.status(201).json(issue);
};

// Find issue middleware
exports.findIssue = async (req, res, next) => {
    if (!mongoose.isObjectIdOrHexString(req.params.id)) {
        return res.status(400).json({
            message: "Invalid issue ID"
        });
    }

    req.issue = await Issue.findById(req.params.id);

    if (!req.issue) {
        return res.status(404).json({
            message: "Issue not found"
        });
    }

    next();
};

// Edit issue
exports.updateIssue = async (req, res) => {
    if (!canEdit(req.issue, req.user)) {
        return res.status(403).json({
            message: "Permission denied"
        });
    }

    const { title, description, priority } = req.body || {};

    if (!validIssue({ title, description, priority })) {
        return res.status(400).json({
            message: "Invalid issue details"
        });
    }

    req.issue.title = title;
    req.issue.description = description;
    req.issue.priority = priority;

    await req.issue.save();

    res.json(req.issue);
};

// Delete issue and associated comments
exports.deleteIssue = async (req, res) => {
    if (!canEdit(req.issue, req.user)) {
        return res.status(403).json({
            message: "Permission denied"
        });
    }

    await Comment.deleteMany({
        issue: req.issue._id
    });

    await req.issue.deleteOne();

    res.json({
        message: "Issue deleted successfully"
    });
};

// Assign issue to a registered user
exports.assignIssue = async (req, res) => {
    const { userId } = req.body || {};

    if (userId !== null) {
        if (!mongoose.isObjectIdOrHexString(userId)) {
            return res.status(400).json({
                message: "Invalid user ID"
            });
        }

        const user = await User.findOne({
            _id: userId,
            role: "user"
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }
    }

    req.issue.assignedTo = userId;
    await req.issue.save();

    res.json(req.issue);
};

// Update issue status
exports.updateStatus = async (req, res) => {
    const { status } = req.body || {};

    const assigned =
        req.issue.assignedTo?.toString() ===
        req.user._id.toString();

    if (!canEdit(req.issue, req.user) && !assigned) {
        return res.status(403).json({
            message: "Permission denied"
        });
    }

    if (!["Open", "In Progress", "Closed"].includes(status)) {
        return res.status(400).json({
            message: "Invalid status"
        });
    }

    req.issue.status = status;
    await req.issue.save();

    res.json(req.issue);
};

// Dashboard statistics
exports.getDashboard = async (req, res) => {
    const [total, open, inProgress, closed] =
        await Promise.all([
            Issue.countDocuments(),
            Issue.countDocuments({ status: "Open" }),
            Issue.countDocuments({ status: "In Progress" }),
            Issue.countDocuments({ status: "Closed" })
        ]);

    res.json({
        total,
        open,
        inProgress,
        closed
    });
};