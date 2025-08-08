import { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import useAuth from '../context/useAuth';
import RegisterFormComponent from '../components/ui/register-form';
import Toast from '../components/ui/Toast';

const Register = () => {
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
    const [isGoogleUser, setIsGoogleUser] = useState(false);
    const [initialData, setInitialData] = useState({ name: '', email: '' });
    const { register, signupWithGoogle, user, updatePassword } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // If user is already logged in and not from Google OAuth, redirect to dashboard
    useEffect(() => {
        const urlParams = new URLSearchParams(location.search);
        const fromGoogle = urlParams.get('from') === 'google';
        
        if (user && !fromGoogle) {
            navigate('/dashboard');
        }
    }, [user, navigate, location]);

    // Check if user came from Google OAuth and needs to set password
    useEffect(() => {
        const urlParams = new URLSearchParams(location.search);
        const fromGoogle = urlParams.get('from') === 'google';
        const isNewUser = urlParams.get('new') === 'true';
        
        if (fromGoogle && user) {
            setIsGoogleUser(true);
            setInitialData({
                name: user.name || '',
                email: user.email || ''
            });
            
            // Show a welcome message for new Google users
            if (isNewUser) {
                setToast({ 
                    show: true, 
                    message: `Welcome ${user.name}! Please set a password to complete your registration.`, 
                    type: 'success' 
                });
            }
        }
    }, [location, user]);

    const validateForm = (formData) => {
        const newErrors = {};
        
        // Name validation (only for non-Google users)
        if (!isGoogleUser && !formData.name.trim()) {
            newErrors.name = 'Name is required';
        }
        
        // Email validation (only for non-Google users)
        if (!isGoogleUser && !formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!isGoogleUser && formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }
        
        // Password validation
        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters long';
        } else if (!/(?=.*[a-z])/.test(formData.password)) {
            newErrors.password = 'Password must contain at least one lowercase letter';
        } else if (!/(?=.*[A-Z])/.test(formData.password)) {
            newErrors.password = 'Password must contain at least one uppercase letter';
        } else if (!/(?=.*\d)/.test(formData.password)) {
            newErrors.password = 'Password must contain at least one number';
        }
        
        // Confirm password validation (only for non-Google users)
        if (!isGoogleUser) {
            if (!formData.confirmPassword) {
                newErrors.confirmPassword = 'Please confirm your password';
            } else if (formData.password !== formData.confirmPassword) {
                newErrors.confirmPassword = 'Passwords do not match';
            }
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (formData) => {
        if (!validateForm(formData)) {
            const errorMessages = Object.values(errors).filter(Boolean);
            if (errorMessages.length > 0) {
                setToast({ show: true, message: errorMessages[0], type: 'error' });
            }
            return;
        }
        
        setLoading(true);
        
        if (isGoogleUser) {
            // Handle password setting for Google OAuth users
            try {
                const result = await updatePassword({ password: formData.password });
                if (result.success) {
                    setToast({ 
                        show: true, 
                        message: 'Password set successfully! You can now login with email and password.', 
                        type: 'success' 
                    });
                    setTimeout(() => navigate('/dashboard'), 2000);
                } else {
                    setToast({ show: true, message: result.error, type: 'error' });
                }
            } catch (error) {
                setToast({ 
                    show: true, 
                    message: error.message || 'Failed to set password. Please try again.', 
                    type: 'error' 
                });
            }
        } else {
            // Handle regular registration
            const result = await register({ name: formData.name, email: formData.email, password: formData.password });
            if (result.success) {
                navigate('/dashboard');
            } else {
                setToast({ show: true, message: result.error, type: 'error' });
            }
        }
        setLoading(false);
    };

    const handleGoogleSignUp = async () => {
        setGoogleLoading(true);
        const result = await signupWithGoogle();
        if (!result.success) {
            setToast({ show: true, message: result.error, type: 'error' });
            setGoogleLoading(false);
        }
        // If successful, the page will redirect to complete registration
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
            <RegisterFormComponent
                onSubmit={handleSubmit}
                onGoogleLogin={handleGoogleSignUp}
                loading={loading || googleLoading}
                error={Object.values(errors).filter(Boolean)[0] || ''}
                isGoogleUser={isGoogleUser}
                initialData={initialData}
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

export default Register;
