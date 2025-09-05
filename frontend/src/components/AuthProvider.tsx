import { useState, useEffect, type ReactNode, useMemo } from "react"
import { AuthContext } from "../contexts/AuthContext"
import type { User } from "../types";
import authApi, { setAuthToken } from "../services/api";

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    // Check for existing token on app load and restore user data
    useEffect(() => {
        const restoreSession = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                setIsLoading(true);
                try {
                    const response = await authApi.getProfile();
                    setUser(response.data.user);
                } catch (error) {
                    console.error('Token validation failed:', error);
                    setAuthToken(null);
                } finally {
                    setIsLoading(false);
                }
            }
        };

        restoreSession();
    }, []);

    const isAuthenticated = !!user;

    const login = async (email: string, password: string) => {
        setIsLoading(true);
        try {
            const response = await authApi.login({ email, password });
            setUser(response.data.user);
            setAuthToken(response.data.token);
            console.log('Login successful:', response);
        } catch (error) {
            console.error('Login failed:', error);
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    const register = async (name: string, email: string, password: string) => {
        setIsLoading(true);
        try {
            const response = await authApi.register({ name, email, password });
            console.log({response})
            setUser(response.data.user);
            setAuthToken(response.data.token);
            console.log('Registration successful:', response);
        } catch (error) {
            console.error('Registration failed:', error);
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    const logout = () => {
        setUser(null);
        setAuthToken(null);
        console.log('User logged out');
    };

    const contextValue = useMemo(() => ({
        user,
        isLoading,
        isAuthenticated,
        login,
        register,
        logout
    }), [user, isLoading, isAuthenticated]);

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    )
}