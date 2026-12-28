import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
    const { user } = useAuth();

    const [stats, setStats] = useState({
        total: 0,
        open: 0,
        inProgress: 0,
        closed: 0
    });

    const [issues, setIssues] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const [statsResponse, issuesResponse] =
                    await Promise.all([
                        API.get("/issues/dashboard"),
                        API.get("/issues")
                    ]);

                setStats(statsResponse.data);
                setIssues(issuesResponse.data.slice(0, 5));

            } catch {
                setError("Unable to load dashboard.");
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    const resolutionRate = stats.total
        ? Math.round((stats.closed / stats.total) * 100)
        : 0;

    const cards = [
        { title: "Total Issues", count: stats.total, color: "total" },
        { title: "Open Issues", count: stats.open, color: "open" },
        { title: "In Progress", count: stats.inProgress, color: "progress" },
        { title: "Closed Issues", count: stats.closed, color: "closed" }
    ];

    if (loading) return <p>Loading dashboard...</p>;
    if (error) return <p className="error-message">{error}</p>;

    return (
        <div className="dashboard">

            <header className="page-header">

                <div>
                    <span className="eyebrow">WORKSPACE OVERVIEW</span>

                    <h1>Hello, {user?.name.split(" ")[0]}</h1>

                    <p>Monitor and manage your team's issues.</p>
                </div>

                <Link className="primary-btn" to="/issues?new=true">
                    + New Issue
                </Link>

            </header>

            <div className="stats-grid">

                {cards.map((card) => (
                    <div
                        className={`stat-card ${card.color}`}
                        key={card.title}
                    >
                        <p>{card.title}</p>
                        <h2>{card.count}</h2>
                    </div>
                ))}

            </div>

            <section className="panel">

                <h2>Resolution Progress</h2>

                <div className="progress-track">
                    <div
                        className="progress-fill"
                        style={{ width: `${resolutionRate}%` }}
                    />
                </div>

                <p>{resolutionRate}% of issues resolved</p>

            </section>

            <section className="panel">

                <div className="panel-header">
                    <h2>Recent Issues</h2>
                    <Link to="/issues">View all</Link>
                </div>

                {issues.length === 0 ? (
                    <p>No issues have been reported yet.</p>
                ) : (
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Priority</th>
                                    <th>Status</th>
                                    <th>Assigned To</th>
                                </tr>
                            </thead>

                            <tbody>
                                {issues.map((issue) => (
                                    <tr key={issue._id}>
                                        <td>{issue.title}</td>
                                        <td>{issue.priority}</td>
                                        <td>{issue.status}</td>
                                        <td>
                                            {issue.assignedTo?.name ||
                                                "Unassigned"}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

            </section>

        </div>
    );
}