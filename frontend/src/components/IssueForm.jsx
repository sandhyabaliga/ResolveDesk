import { useState } from "react";

export default function IssueForm({
    issue,
    onSave,
    onClose
}) {
    const [form, setForm] = useState({
        title: issue?.title || "",
        description: issue?.description || "",
        priority: issue?.priority || "Medium"
    });

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError("");

        try {
            await onSave(form);
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to save issue."
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="modal-overlay">

            <div className="modal">

                <div className="panel-header">
                    <h2>
                        {issue ? "Edit Issue" : "Report New Issue"}
                    </h2>

                    <button
                        className="close-btn"
                        onClick={onClose}
                        aria-label="Close"
                    >
                        ×
                    </button>
                </div>

                <form onSubmit={handleSubmit}>

                    <label>
                        Issue Title

                        <input
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="Enter issue title"
                            maxLength={120}
                            required
                        />
                    </label>

                    <label>
                        Description

                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            placeholder="Describe the issue..."
                            rows={5}
                            maxLength={3000}
                            required
                        />
                    </label>

                    <label>
                        Priority

                        <select
                            name="priority"
                            value={form.priority}
                            onChange={handleChange}
                        >
                            <option>Low</option>
                            <option>Medium</option>
                            <option>High</option>
                            <option>Urgent</option>
                        </select>
                    </label>

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    <div className="form-actions">

                        <button
                            type="button"
                            className="secondary-btn"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            className="primary-btn"
                            disabled={saving}
                        >
                            {saving
                                ? "Saving..."
                                : issue
                                    ? "Update Issue"
                                    : "Create Issue"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}