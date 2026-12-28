import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import IssueForm from "../components/IssueForm";
import Comments from "../components/Comments";

export default function Issues({ myIssues = false }) {
    const { user } = useAuth();
    const [searchParams, setSearchParams] = useSearchParams();

    const [issues, setIssues] = useState([]);
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [showForm, setShowForm] = useState(false);
    const [editingIssue, setEditingIssue] = useState(null);
    const [selectedId, setSelectedId] = useState(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(true);

    const isAdmin = user?.role === "admin";

    const fetchIssues = async () => {
        try {
            const response = await API.get("/issues");
            setIssues(response.data);
        } catch {
            setError("Unable to retrieve issues.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchIssues();

        if (isAdmin) {
            API.get("/users")
                .then((response) => setUsers(response.data))
                .catch(() => setError("Unable to load users."));
        }
    }, [isAdmin]);

    useEffect(() => {
        if (searchParams.get("new") === "true") {
            setEditingIssue(null);
            setShowForm(true);
            setSearchParams({});
        }
    }, [searchParams, setSearchParams]);

    const saveIssue = async (form) => {
        if (editingIssue) {
            await API.put(`/issues/${editingIssue._id}`, form);
            setSuccess("Issue updated successfully.");
        } else {
            await API.post("/issues", form);
            setSuccess("Issue created successfully.");
        }

        setShowForm(false);
        setEditingIssue(null);
        fetchIssues();
    };

    const deleteIssue = async (id) => {
        if (!window.confirm("Are you sure you want to delete this issue?")) {
            return;
        }

        try {
            await API.delete(`/issues/${id}`);
            setSuccess("Issue deleted successfully.");

            if (selectedId === id) {
                setSelectedId(null);
            }

            fetchIssues();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to delete issue."
            );
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await API.patch(`/issues/${id}/status`, { status });
            setSuccess("Status updated.");
            fetchIssues();
        } catch (error) {
            setError(error.response?.data?.message || "Update failed.");
        }
    };

    const assignIssue = async (id, userId) => {
        try {
            await API.patch(`/issues/${id}/assign`, {
                userId: userId || null
            });

            setSuccess("Assignment updated.");
            fetchIssues();
        } catch (error) {
            setError(error.response?.data?.message || "Assignment failed.");
        }
    };

    const filteredIssues = issues.filter((issue) => {
        const term = search.toLowerCase();

        const matchesSearch =
            issue.title.toLowerCase().includes(term) ||
            issue.description.toLowerCase().includes(term);

        const matchesStatus =
            filter === "All" || issue.status === filter;

        const matchesUser =
            !myIssues ||
            issue.createdBy?._id === user?.id ||
            issue.assignedTo?._id === user?.id;

        return matchesSearch && matchesStatus && matchesUser;
    });

    const selectedIssue = issues.find(
        (issue) => issue._id === selectedId
    );

    return (
        <div className="issues-page">

            <header className="page-header">

                <div>
                    <h1>{myIssues ? "My Issues" : "Issue Tracker"}</h1>
                    <p>Report, manage and resolve workspace issues.</p>
                </div>

                <button
                    className="primary-btn"
                    onClick={() => {
                        setEditingIssue(null);
                        setShowForm(true);
                    }}
                >
                    + New Issue
                </button>

            </header>

            {error && (
                <p className="error-message">{error}</p>
            )}

            {success && (
                <p className="success-message">{success}</p>
            )}

            <section className="panel">

                <div className="filter-bar">

                    <input
                        placeholder="Search issues..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    >
                        <option value="All">All Statuses</option>
                        <option>Open</option>
                        <option>In Progress</option>
                        <option>Closed</option>
                    </select>

                </div>

                {loading ? (
                    <p>Loading issues...</p>
                ) : filteredIssues.length === 0 ? (
                    <p>No matching issues found.</p>
                ) : (
                    <div className="table-wrapper">
                        <table>

                            <thead>
                                <tr>
                                    <th>Issue</th>
                                    <th>Priority</th>
                                    <th>Status</th>
                                    <th>Assigned To</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {filteredIssues.map((issue) => {
                                    const canEdit =
                                        isAdmin ||
                                        issue.createdBy?._id === user?.id;

                                    const canUpdate =
                                        canEdit ||
                                        issue.assignedTo?._id === user?.id;

                                    return (
                                        <tr key={issue._id}>

                                            <td>
                                                <button
                                                    className="issue-title"
                                                    onClick={() => setSelectedId(issue._id)}
                                                >
                                                    {issue.title}
                                                </button>
                                            </td>

                                            <td>
                                                <span className={
                                                    `priority-badge ${issue.priority.toLowerCase()}`
                                                }>
                                                    {issue.priority}
                                                </span>
                                            </td>

                                            <td>
                                                {canUpdate ? (
                                                    <select
                                                        value={issue.status}
                                                        onChange={(e) =>
                                                            updateStatus(issue._id, e.target.value)
                                                        }
                                                    >
                                                        <option>Open</option>
                                                        <option>In Progress</option>
                                                        <option>Closed</option>
                                                    </select>
                                                ) : issue.status}
                                            </td>

                                            <td>
                                                {isAdmin ? (
                                                    <select
                                                        value={issue.assignedTo?._id || ""}
                                                        onChange={(e) =>
                                                            assignIssue(issue._id, e.target.value)
                                                        }
                                                    >
                                                        <option value="">Unassigned</option>

                                                        {users.map((person) => (
                                                            <option
                                                                key={person._id}
                                                                value={person._id}
                                                            >
                                                                {person.name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                ) : (
                                                    issue.assignedTo?.name || "Unassigned"
                                                )}
                                            </td>

                                            <td>
                                                <div className="action-buttons">

                                                    {canEdit && (
                                                        <>
                                                            <button
                                                                className="secondary-btn"
                                                                onClick={() => {
                                                                    setEditingIssue(issue);
                                                                    setShowForm(true);
                                                                }}
                                                            >
                                                                Edit
                                                            </button>

                                                            <button
                                                                className="danger-btn"
                                                                onClick={() =>
                                                                    deleteIssue(issue._id)
                                                                }
                                                            >
                                                                Delete
                                                            </button>
                                                        </>
                                                    )}

                                                    <button
                                                        className="secondary-btn"
                                                        onClick={() =>
                                                            setSelectedId(issue._id)
                                                        }
                                                    >
                                                        View
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>
                                    );
                                })}

                            </tbody>

                        </table>
                    </div>
                )}

            </section>

            {showForm && (
                <IssueForm
                    key={editingIssue?._id || "new"}
                    issue={editingIssue}
                    onSave={saveIssue}
                    onClose={() => setShowForm(false)}
                />
            )}

            {selectedIssue && (
                <div className="modal-overlay">

                    <div className="modal">

                        <div className="panel-header">

                            <h2>{selectedIssue.title}</h2>

                            <button
                                className="close-btn"
                                onClick={() => setSelectedId(null)}
                                aria-label="Close"
                            >
                                ×
                            </button>

                        </div>

                        <p>{selectedIssue.description}</p>

                        <p>Status: {selectedIssue.status}</p>

                        <p>Priority: {selectedIssue.priority}</p>

                        <p>
                            Reported by: {selectedIssue.createdBy?.name}
                        </p>

                        <p>
                            Assigned to: {
                                selectedIssue.assignedTo?.name || "Unassigned"
                            }
                        </p>

                        <Comments
                            key={selectedIssue._id}
                            issueId={selectedIssue._id}
                        />

                    </div>

                </div>
            )}

        </div>
    );
}