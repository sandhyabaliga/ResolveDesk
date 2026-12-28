const express = require("express");

const issue = require("../controllers/issueController");
const comment = require("../controllers/commentController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);

router.get("/dashboard", issue.getDashboard);

router.get("/", issue.getIssues);
router.post("/", issue.createIssue);

router.put("/:id", issue.findIssue, issue.updateIssue);
router.delete("/:id", issue.findIssue, issue.deleteIssue);

router.patch(
    "/:id/status",
    issue.findIssue,
    issue.updateStatus
);

router.patch(
    "/:id/assign",
    adminOnly,
    issue.findIssue,
    issue.assignIssue
);

router.get(
    "/:id/comments",
    issue.findIssue,
    comment.getComments
);

router.post(
    "/:id/comments",
    issue.findIssue,
    comment.addComment
);

module.exports = router;