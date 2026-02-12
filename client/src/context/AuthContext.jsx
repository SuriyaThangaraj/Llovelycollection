// MOCK AUTH CONTEXT FOR PROTOTYPING
import React, { useContext, useState, useEffect } from "react";

// Placeholder for real Firebase Auth (commented out for now)
// import { auth } from "../firebase";
// import { ... } from "firebase/auth";

const AuthContext = React.createContext();

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(false);

    // MOCK SIGNUP
    // Simulates creating a user
    function signup(email, password) {
        return new Promise((resolve) => {
            setLoading(true);
            setTimeout(() => {
                const mockUser = { uid: "mock-user-123", email: email, displayName: "New User" };
                setCurrentUser(mockUser);
                setLoading(false);
                resolve(mockUser);
            }, 800);
        });
    }

    // MOCK LOGIN
    function login(email, password) {
        return new Promise((resolve) => {
            setLoading(true);
            setTimeout(() => {
                const mockUser = { uid: "mock-user-123", email: email, displayName: "Demo User" };
                setCurrentUser(mockUser);
                setLoading(false);
                resolve(mockUser);
            }, 800);
        });
    }

    // MOCK GOOGLE LOGIN
    function loginWithGoogle() {
        return new Promise((resolve) => {
            setLoading(true);
            setTimeout(() => {
                const mockUser = { uid: "mock-google-123", email: "google@demo.com", displayName: "Google User" };
                setCurrentUser(mockUser);
                setLoading(false);
                resolve(mockUser);
            }, 800);
        });
    }

    // MOCK LOGOUT
    function logout() {
        return new Promise((resolve) => {
            setCurrentUser(null);
            resolve();
        });
    }

    // MOCK UPDATE PROFILE
    function updateUserProfile(name) {
        return new Promise((resolve) => {
            if (currentUser) {
                setCurrentUser({ ...currentUser, displayName: name });
            }
            resolve();
        });
    }

    const value = {
        currentUser,
        signup,
        login,
        loginWithGoogle,
        logout,
        updateUserProfile
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
}
