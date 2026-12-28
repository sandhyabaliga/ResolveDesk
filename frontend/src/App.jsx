import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
    Outlet
} from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Issues from "./pages/Issues";
import Sidebar from "./components/Sidebar";

import "./App.css";

function ProtectedLayout() {
    const { user } = useAuth();

    if (!user || !localStorage.getItem("token")) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="app-layout">
            <Sidebar />

            <main className="main-content">
                <Outlet />
            </main>
        </div>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>

                    <Route
                        path="/"
                        element={<Auth key="login" mode="login" />}
                    />

                    <Route
                        path="/register"
                        element={<Auth key="register" mode="register" />}
                    />

                    <Route
                        path="/admin-login"
                        element={<Auth key="admin" mode="admin" />}
                    />

                    <Route element={<ProtectedLayout />}>

                        <Route
                            path="/dashboard"
                            element={<Dashboard />}
                        />

                        <Route
                            path="/issues"
                            element={<Issues key="all" />}
                        />

                        <Route
                            path="/my-issues"
                            element={<Issues key="mine" myIssues />}
                        />

                    </Route>

                    <Route
                        path="*"
                        element={<Navigate to="/" replace />}
                    />

                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}