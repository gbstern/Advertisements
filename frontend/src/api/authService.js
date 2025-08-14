import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    // דוגמה. במערכת אמיתית יש לשמור טוקן ולשלוח אותו לשרת
    const login = async (email, password) => {
        const res = await fetch(`/api/customers/exists/${email}`);
        const exists = await res.json();
        if (exists) {
            setUser({ email });
            return true;
        }
        return false;
    };

    const register = async (email, password, name) => {
        const res = await fetch("/api/customers", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password, name }),
        });
        if (res.ok) {
            setUser({ email });
            return true;
        }
        return false;
    };

    const logout = () => setUser(null);

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}