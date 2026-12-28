const Comment = require("../models/Comment");

// Add comment
exports.addComment = async (req, res) => {
    const { message } = req.body || {};

    if (
        typeof message !== "string" ||
        !message.trim() ||
        message.length > 1000
    ) {
        return res.status(400).json({
            message: "Enter a valid comment"
        });
    }

    const comment = await Comment.create({
        issue: req.issue._id,
        author: req.user._id,
        message: message.trim()
    });

    await comment.populate("author", "name role");

    res.status(201).json(comment);
};

// Retrieve comments
exports.getComments = async (req, res) => {
    const comments = await Comment.find({
        issue: req.issue._id
    })
        .populate("author", "name role")
        .sort({ createdAt: 1 });

    res.json(comments);
};