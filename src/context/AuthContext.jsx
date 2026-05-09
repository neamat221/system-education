import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState({
        id: 1,
        name: 'Ariana Foster',
        email: 'ariana@learnify.io',
        avatar: null,
        role: 'student',
        enrolledCourses: [1, 3, 5],
        completedCourses: [2],
        points: 2840,
        streak: 14,
        joinDate: '2024-09-01',
    });

    const [isLoggedIn, setIsLoggedIn] = useState(true);

    const login = (email, password) => {
        setIsLoggedIn(true);
    };

    const logout = () => {
        setIsLoggedIn(false);
        setUser(null);
    };

    return ( <
        AuthContext.Provider value = {
            { user, isLoggedIn, login, logout, setUser } } > { children } <
        /AuthContext.Provider>
    );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
};

export default AuthContext;