import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Auth({ mode = "login" }) {
    const navigate = useNavigate();
    const { login } = useAuth();

    const isRegister = mode === "register";
    const isAdmin = mode === "admin";

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const endpoint = isRegister
                ? "/auth/register"
                : isAdmin
                    ? "/auth/admin/login"
                    : "/auth/login";

            const response = await API.post(endpoint, form);

            login(response.data);
            navigate("/dashboard");

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to connect. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-layout">

            <section className="auth-banner">

                <div className="brand">
                    ResolveDesk
                </div>

                <div className="banner-content">
                    <span className="eyebrow">
                        TEAM ISSUE MANAGEMENT
                    </span>

                    <h1>From reported to resolved.</h1>

                    <p>
                        Track issues, collaborate with your team,
                        and manage every step toward resolution.
                    </p>
                </div>

            </section>

            <section className="auth-section">

                <div className="auth-card">

                    <h2>
                        {isRegister
                            ? "Create an account"
                            : isAdmin
                                ? "Administrator Login"
                                : "Welcome back"}
                    </h2>

                    <p>Manage your workspace with ResolveDesk.</p>

                    <form onSubmit={handleSubmit}>

                        {isRegister && (
                            <label>
                                Full name

                                <input
                                    type="text"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Enter full name"
                                    required
                                />
                            </label>
                        )}

                        <label>
                            Email address

                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="Enter email"
                                required
                            />
                        </label>

                        <label>
                            Password

                            <input
                                type="password"
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                placeholder="Enter password"
                                minLength={isRegister ? 8 : undefined}
                                required
                            />
                        </label>

                        {error && (
                            <div className="error-message">
                                {error}
                            </div>
                        )}

                        <button
                            className="primary-btn"
                            disabled={loading}
                        >
                            {loading
                                ? "Please wait..."
                                : isRegister
                                    ? "Create Account"
                                    : "Sign In"}
                        </button>

                    </form>

                    <div className="auth-links">

                        {isRegister ? (
                            <Link to="/">
                                Already registered? Sign in
                            </Link>
                        ) : (
                            <Link to="/register">
                                Create a new account
                            </Link>
                        )}

                        {isAdmin ? (
                            <Link to="/">
                                Back to user login
                            </Link>
                        ) : (
                            <Link to="/admin-login">
                                Administrator Login
                            </Link>
                        )}

                    </div>

                </div>

            </section>

        </div>
    );
}