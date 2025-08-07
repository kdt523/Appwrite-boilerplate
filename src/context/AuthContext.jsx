import { createContext, useEffect, useState } from 'react';
import authService from '../appwrite/auth';

// Create the context
export const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        console.log('AuthProvider: Starting checkAuth...');
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            console.log('AuthProvider: Checking authentication...');
            const userData = await authService.getCurrentUser();
            console.log('AuthProvider: User data received:', userData);
            setUser(userData);
        } catch (error) {
            console.log('AuthProvider: No active session or error:', error.message);
            setUser(null);
        } finally {
            setLoading(false);
            console.log('AuthProvider: Auth check completed');
        }
    };

    const login = async (credentials) => {
        try {
            setLoading(true);
            const session = await authService.login(credentials);
            const userData = await authService.getCurrentUser();
            setUser(userData);
            return { success: true, data: session };
        } catch (error) {
            return { success: false, error: error.message };
        } finally {
            setLoading(false);
        }
    };

    const loginWithGoogle = async () => {
        try {
            setLoading(true);
            await authService.loginWithGoogle();
            // Note: User data will be set when the page redirects back
            return { success: true };
        } catch (error) {
            setLoading(false);
            return { success: false, error: error.message };
        }
    };

    const register = async (credentials) => {
        try {
            setLoading(true);
            const account = await authService.createAccount(credentials);
            const userData = await authService.getCurrentUser();
            setUser(userData);
            return { success: true, data: account };
        } catch (error) {
            return { success: false, error: error.message };
        } finally {
            setLoading(false);
        }
    };

    const logout = async () => {
        try {
            await authService.logout();
            setUser(null);
        } catch (error) {
            console.error('Logout error:', error);
        }
    };

    const value = {
        user,
        loading,
        login,
        loginWithGoogle,
        register,
        logout,
        isAuthenticated: !!user
    };

    // Show loading state while checking authentication
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading...</p>
                </div>
            </div>
        );
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
