
import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

import {
    loginUser,
    registerUser,
    logoutUser,
    getCurrentUser
} from "../services/authService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try {
            const savedUser = localStorage.getItem("studyai-user");
            return savedUser ? JSON.parse(savedUser) : null;
        } catch (error) {
            console.error("Error reading saved user:", error);
            return null;
        }
    });

    const [loading, setLoading] = useState(true);

    // Restore login session when the application loads
    useEffect(() => {
        async function restoreSession() {
            const token = localStorage.getItem("token");

            if (!token) {
                setUser(null);
                setLoading(false);
                return;
            }

            try {
                const currentUser = await getCurrentUser();
                setUser(currentUser);
            } catch (error) {
                console.error("Session restoration failed:", error);
                logoutUser();
                setUser(null);
            } finally {
                setLoading(false);
            }
        }

        restoreSession();
    }, []);

    // Login user
    async function login(email, password) {
        const loggedInUser = await loginUser(email, password);
        setUser(loggedInUser);
        return loggedInUser;
    }

    // Register user
    async function register(name, email, password) {
        const newUser = await registerUser(name, email, password);
        setUser(newUser);
        return newUser;
    }

    // Logout user
    function logout() {
        logoutUser();
        setUser(null);
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
