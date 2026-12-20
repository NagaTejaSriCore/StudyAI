
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import { TaskProvider } from "./context/TaskContext";

import ProtectedRoute from "./components/ProtectedRoute";
import GuestRoute from "./components/GuestRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import TaskDetail from "./pages/TaskDetail";

import "./App.css";

function App() {
    return (
        <AuthProvider>
            <TaskProvider>
                <BrowserRouter>
                    <Routes>
                        {/* Public home page */}
                        <Route path="/" element={<Home />} />

                        {/* Guest-only pages */}
                        <Route
                            path="/login"
                            element={
                                <GuestRoute>
                                    <Login />
                                </GuestRoute>
                            }
                        />

                        <Route
                            path="/register"
                            element={
                                <GuestRoute>
                                    <Register />
                                </GuestRoute>
                            }
                        />

                        {/* Protected pages */}
                        <Route
                            path="/dashboard"
                            element={
                                <ProtectedRoute>
                                    <Dashboard />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/tasks/:id"
                            element={
                                <ProtectedRoute>
                                    <TaskDetail />
                                </ProtectedRoute>
                            }
                        />
                    </Routes>
                </BrowserRouter>
            </TaskProvider>
        </AuthProvider>
    );
}

export default App;
