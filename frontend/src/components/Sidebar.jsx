import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <aside className="sidebar">

            <div className="brand">ResolveDesk</div>

            <p className="sidebar-label">WORKSPACE</p>

            <nav className="sidebar-nav">

                <NavLink to="/dashboard">
                    Overview
                </NavLink>

                <NavLink to="/issues">
                    All Issues
                </NavLink>

                <NavLink to="/my-issues">
                    My Issues
                </NavLink>

            </nav>

            <div className="sidebar-bottom">

                <div className="user-profile">
                    <div className="avatar">
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <strong>{user?.name}</strong>
                        <p>
                            {user?.role === "admin"
                                ? "Administrator"
                                : "Team Member"}
                        </p>
                    </div>
                </div>

                <button
                    className="logout-btn"
                    onClick={handleLogout}
                >
                    Sign Out
                </button>

            </div>

        </aside>
    );
}