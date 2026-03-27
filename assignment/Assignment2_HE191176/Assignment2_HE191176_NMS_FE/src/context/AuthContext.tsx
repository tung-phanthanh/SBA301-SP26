import React, { createContext, useState, useEffect, type ReactNode, useContext } from 'react';
import type { Account } from '../types';

interface AuthContextType {
    user: Account | null;
    login: (user: Account) => void;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<Account | null>(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        const storedToken = localStorage.getItem('token');
        if (storedUser && storedToken) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (error) {
                console.error("Failed to parse user from local storage", error);
                localStorage.removeItem('user');
                localStorage.removeItem('token');
            }
        } else {
             localStorage.removeItem('user');
             localStorage.removeItem('token');
        }
    }, []);

    const login = (userData: any) => {
        // Here userData could be { accessToken: string, tokenType: string, user: Account }
        if (userData.accessToken) {
            setUser(userData.user);
            localStorage.setItem('user', JSON.stringify(userData.user));
            localStorage.setItem('token', userData.accessToken);
        } else {
            // Fallback for older interface if needed
            setUser(userData);
            localStorage.setItem('user', JSON.stringify(userData));
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
    };

    const isAuthenticated = !!user;

    return (
        <AuthContext.Provider value={{ user, login, logout, isAuthenticated }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
