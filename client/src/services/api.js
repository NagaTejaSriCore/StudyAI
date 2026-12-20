
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function apiClient(endpoint, options = {}) {
    const headers = {
        "Content-Type": "application/json",
        ...options.headers
    };

    const token = localStorage.getItem("token");

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const config = {
        ...options,
        headers
    };

    if (
        config.body &&
        typeof config.body === "object" &&
        !(config.body instanceof FormData)
    ) {
        config.body = JSON.stringify(config.body);
    }

    try {
        const response = await fetch(`${API_BASE}${endpoint}`, config);

        if (response.status === 204) {
            return null;
        }

        const data = await response.json().catch(() => null);

        if (!response.ok) {
            throw new Error(data?.message || `API Error: ${response.status}`);
        }

        return data;
    } catch (error) {
        console.error("API Request Failed:", error);
        throw error;
    }
}
