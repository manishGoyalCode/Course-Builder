import React, { createContext, useContext, useState, useEffect } from 'react';
import { login as apiLogin, signup as apiSignup } from '../api/auth';
import axios from 'axios';
import adminClient from '../api/client'; // Import the admin client

interface AuthContextType {
    user: { role: string; token: string } | null;
    login: (data: any) => Promise<void>;
    signup: (data: any) => Promise<void>;
    logout: () => void;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<{ role: string; token: string } | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const role = localStorage.getItem('role');
        if (token && role) {
            setUser({ role, token });
            // Set header for both global axios (used by auth) and adminClient
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            adminClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        }
        setLoading(false);
    }, []);

    const login = async (data: any) => {
        const res = await apiLogin(data);
        const { token, role } = res.data;
        localStorage.setItem('token', token);
        localStorage.setItem('role', role);
        setUser({ role, token });

        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        adminClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    };

    const signup = async (data: any) => {
        await apiSignup(data);
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        setUser(null);

        delete axios.defaults.headers.common['Authorization'];
        delete adminClient.defaults.headers.common['Authorization'];

        window.location.href = '/login';
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
};
