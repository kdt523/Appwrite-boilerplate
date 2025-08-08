import { useEffect, useState } from 'react';
import { AuthContext } from './AuthContextCore';
import authService from '../appwrite/auth';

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
            console.log('AuthContext: Starting login...');
            const session = await authService.login(credentials);
            console.log('AuthContext: Login successful, session:', session);
            const userData = await authService.getCurrentUser();
            console.log('AuthContext: User data:', userData);
            setUser(userData);
            return { success: true, data: session };
        } catch (error) {
            console.error('AuthContext: Login error caught:', error);
            console.error('AuthContext: Error message:', error.message);
            console.error('AuthContext: Error stack:', error.stack);
            
            // Ensure we always return a proper error message
            const errorMessage = error.message || error.toString() || 'Login failed. Please try again.';
            console.log('AuthContext: Returning error response:', { success: false, error: errorMessage });
            
            return { success: false, error: errorMessage };
        } finally {
            console.log('AuthContext: Setting loading to false');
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

    const signupWithGoogle = async () => {
        try {
            setLoading(true);
            await authService.signupWithGoogle();
            // Note: User will be redirected to complete registration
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

    const updatePassword = async (passwordData) => {
        try {
            setLoading(true);
            const result = await authService.updatePassword(passwordData);
            return { success: true, data: result };
        } catch (error) {
            return { success: false, error: error.message };
        } finally {
            setLoading(false);
        }
    };

    const value = {
        user,
        loading,
        login,
        loginWithGoogle,
        signupWithGoogle,
        register,
        logout,
        updatePassword,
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
