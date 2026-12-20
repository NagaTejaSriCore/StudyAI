
import { apiClient } from "./api";

// Register a new user
export async function registerUser(name, email, password) {
    const data = await apiClient("/auth/register", {
        method: "POST",
        body: { name, email, password }
    });

    localStorage.setItem("token", data.token);
    localStorage.setItem("studyai-user", JSON.stringify(data.user));

    return data.user;
}

// Login an existing user
export async function loginUser(email, password) {
    const data = await apiClient("/auth/login", {
        method: "POST",
        body: { email, password }
    });

    localStorage.setItem("token", data.token);
    localStorage.setItem("studyai-user", JSON.stringify(data.user));

    return data.user;
}

// Logout user
export function logoutUser() {
    localStorage.removeItem("token");
    localStorage.removeItem("studyai-user");
}

// Get currently logged-in user from backend
export async function getCurrentUser() {
    const token = localStorage.getItem("token");

    if (!token) {
        return null;
    }

    const data = await apiClient("/auth/me", {
        method: "GET"
    });

    localStorage.setItem("studyai-user", JSON.stringify(data.user));

    return data.user;
}
