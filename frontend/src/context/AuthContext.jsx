import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [auth, setAuth] = useState({
        token: localStorage.getItem("token"),
        role: localStorage.getItem("role"),
    });

    function login(token, role) {
        localStorage.setItem("token", token);
        localStorage.setItem("role", role);

        setAuth({
            token,
            role,
        });
    }

    function logout() {
        localStorage.removeItem("token");
        localStorage.removeItem("role");

        setAuth({
            token: null,
            role: null,
        });
    }

    return (
        <AuthContext.Provider
            value={{
                auth,
                login,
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