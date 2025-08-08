import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import useAuth from '../context/useAuth';
import LoginFormComponent from '../components/ui/login-form';
import Toast from '../components/ui/Toast';

const Login = () => {
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
    const [error, setError] = useState('');
    const { loginWithGoogle, login, user } = useAuth();
    const navigate = useNavigate();

    // If user is already logged in, redirect to dashboard
    useEffect(() => {
        if (user) {
            navigate('/dashboard');
        }
    }, [user, navigate]);

    const handleSubmit = async (formData) => {
        // Clear previous errors
        setError('');
        
        // Basic validation
        if (!formData.email || !formData.password) {
            const errorMsg = 'Please enter both email and password';
            setError(errorMsg);
            setToast({ show: true, message: errorMsg, type: 'error' });
            return;
        }
        
        if (!/\S+@\S+\.\S+/.test(formData.email)) {
            const errorMsg = 'Please enter a valid email address';
            setError(errorMsg);
            setToast({ show: true, message: errorMsg, type: 'error' });
            return;
        }
        
        setLoading(true);
        
        try {
            // Use auth context login method to properly update user state
            const result = await login(formData);
            
            if (result.success) {
                // Login was successful
                setError('');
                navigate('/dashboard');
            } else {
                // Login failed
                const errorMsg = result.error || 'Invalid email or password. Please check your credentials and try again.';
                setError(errorMsg);
                setToast({ show: true, message: errorMsg, type: 'error' });
            }
            
        } catch (authError) {
            // Handle any unexpected errors
            const errorMsg = authError.message || 'Invalid email or password. Please check your credentials and try again.';
            
            setError(errorMsg);
            setToast({ show: true, message: errorMsg, type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        setGoogleLoading(true);
        const result = await loginWithGoogle();
        if (!result.success) {
            setToast({ show: true, message: result.error, type: 'error' });
            setGoogleLoading(false);
        }
        // If successful, the page will redirect automatically
    };

    // Don't render the login form if user is already logged in
    if (user) {
        return null;
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
            <LoginFormComponent
                onSubmit={handleSubmit}
                onGoogleLogin={handleGoogleLogin}
                loading={loading || googleLoading}
                error={error}
            />
            
            <Toast
                type={toast.type}
                message={toast.message}
                isVisible={toast.show}
                onClose={() => setToast({ ...toast, show: false })}
            />
        </div>
    );
};

export default Login;
