
import { createContext, useContext } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage("studyai-user", null);

  function login(email, password) {
    if (!email || !password) {
      return false;
    }

    const loggedInUser = {
      name: email.split("@")[0],
      email: email,
    };

    setUser(loggedInUser);
    return true;
  }

  function register(name, email, password) {
    if (!name || !email || !password) {
      return false;
    }

    const newUser = {
      name,
      email,
    };

    setUser(newUser);
    return true;
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
