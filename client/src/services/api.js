
const API_BASE = "http://localhost:5000/api";

export async function apiClient(endpoint, options = {}) {
    // 1. Prepare request headers
    const headers = {
        "Content-Type": "application/json",
        ...options.headers
    };

    // 2. Get authentication token
    const token = localStorage.getItem("token");

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    // 3. Prepare request configuration
    const config = {
        ...options,
        headers
    };

    // 4. Convert JavaScript objects into JSON strings
    if (
        config.body &&
        typeof config.body === "object" &&
        !(config.body instanceof FormData)
    ) {
        config.body = JSON.stringify(config.body);
    }

    try {
        // 5. Send API request
        const response = await fetch(`${API_BASE}${endpoint}`, config);

        // 6. Handle empty responses
        if (response.status === 204) {
            return null;
        }

        // 7. Parse JSON response
        const data = await response.json().catch(() => null);

        // 8. Handle HTTP errors
        if (!response.ok) {
            throw new Error(
                data?.message || `API Error: ${response.status}`
            );
        }

        // 9. Return response data
        return data;

    } catch (error) {
        console.error("API Request Failed:", error);
        throw error;
    }
}
