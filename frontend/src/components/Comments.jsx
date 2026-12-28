import { useEffect, useState } from "react";
import API from "../services/api";

export default function Comments({ issueId }) {
    const [comments, setComments] = useState([]);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [posting, setPosting] = useState(false);

    useEffect(() => {
        setLoading(true);
        setError("");

        API.get(`/issues/${issueId}/comments`)
            .then((response) => setComments(response.data))
            .catch(() => setError("Unable to load comments."))
            .finally(() => setLoading(false));

    }, [issueId]);

    const addComment = async (e) => {
        e.preventDefault();

        if (!message.trim()) return;

        setPosting(true);
        setError("");

        try {
            const response = await API.post(
                `/issues/${issueId}/comments`,
                { message }
            );

            setComments((previous) => [
                ...previous,
                response.data
            ]);

            setMessage("");

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to post comment."
            );
        } finally {
            setPosting(false);
        }
    };

    return (
        <section className="comments-section">

            <h3>Discussion ({comments.length})</h3>

            {loading && <p>Loading comments...</p>}

            {!loading && comments.length === 0 && (
                <p>No comments yet.</p>
            )}

            {comments.map((comment) => (
                <div className="comment-card" key={comment._id}>

                    <strong>{comment.author?.name || "User"}</strong>

                    <small>
                        {new Date(comment.createdAt).toLocaleString()}
                    </small>

                    <p>{comment.message}</p>

                </div>
            ))}

            {error && (
                <p className="error-message">{error}</p>
            )}

            <form onSubmit={addComment}>

                <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write a comment..."
                    maxLength={1000}
                    rows={3}
                    required
                />

                <button
                    className="primary-btn"
                    disabled={posting || !message.trim()}
                >
                    {posting ? "Posting..." : "Post Comment"}
                </button>

            </form>

        </section>
    );
}