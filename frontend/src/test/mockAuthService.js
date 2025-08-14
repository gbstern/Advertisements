import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext();

const users = []; // מערך לאחסון משתמשים מדומים

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    const login = async (email, password) => {
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            setUser({ email });
            return true;
        }
        return false;
    };

    const register = async (email, password, name) => {
        const existingUser = users.find(u => u.email === email);
        if (existingUser) {
            return false; // המשתמש כבר קיים
        }

        const newUser = { email, password, name };
        users.push(newUser);
        setUser({ email });
        return true; // הרשמה הצליחה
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