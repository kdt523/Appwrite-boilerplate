import { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { User, Mail, Lock, UserPlus, Chrome } from 'lucide-react';
import useAuth from '../context/useAuth';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Toast from '../components/ui/Toast';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
    const [isGoogleUser, setIsGoogleUser] = useState(false);
    const { register, loginWithGoogle, user, updatePassword } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // Check if user came from Google OAuth and needs to set password
    useEffect(() => {
        const urlParams = new URLSearchParams(location.search);
        const fromGoogle = urlParams.get('from') === 'google';
        
        if (fromGoogle && user) {
            setIsGoogleUser(true);
            setFormData(prev => ({
                ...prev,
                name: user.name || '',
                email: user.email || ''
            }));
        }
    }, [location, user]);

    const validateForm = () => {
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
        
        // Confirm password validation
        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Please confirm your password';
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        setLoading(true);
        
        if (isGoogleUser) {
            // Handle password setting for Google OAuth users
            const result = await updatePassword({ password: formData.password });
            if (result.success) {
                setToast({ show: true, message: 'Password set successfully!', type: 'success' });
                setTimeout(() => navigate('/dashboard'), 1500);
            } else {
                setToast({ show: true, message: result.error, type: 'error' });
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
        const result = await loginWithGoogle();
        if (!result.success) {
            setToast({ show: true, message: result.error, type: 'error' });
            setGoogleLoading(false);
        }
        // If successful, the page will redirect automatically
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        
        // Clear existing errors for this field
        if (errors[name]) {
            setErrors({ ...errors, [name]: '' });
        }
        
        // Real-time validation for password field
        if (name === 'password' && value) {
            const newErrors = { ...errors };
            if (value.length < 8) {
                newErrors.password = 'Password must be at least 8 characters long';
            } else if (!/(?=.*[a-z])/.test(value)) {
                newErrors.password = 'Password must contain at least one lowercase letter';
            } else if (!/(?=.*[A-Z])/.test(value)) {
                newErrors.password = 'Password must contain at least one uppercase letter';
            } else if (!/(?=.*\d)/.test(value)) {
                newErrors.password = 'Password must contain at least one number';
            } else {
                delete newErrors.password;
            }
            setErrors(newErrors);
        }
        
        // Real-time validation for confirm password
        if (name === 'confirmPassword' && value && formData.password) {
            const newErrors = { ...errors };
            if (value !== formData.password) {
                newErrors.confirmPassword = 'Passwords do not match';
            } else {
                delete newErrors.confirmPassword;
            }
            setErrors(newErrors);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
                <div className="text-center">
                    <div className="w-16 h-16 bg-gray-900 rounded-xl flex items-center justify-center mx-auto mb-6">
                        <span className="text-white font-bold text-xl">A</span>
                    </div>
                    {isGoogleUser ? (
                        <>
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">Set Your Password</h2>
                            <p className="text-gray-600">Complete your account setup by creating a secure password</p>
                        </>
                    ) : (
                        <>
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">Create your account</h2>
                            <p className="text-gray-600">Join thousands of developers building amazing apps</p>
                        </>
                    )}
                </div>
                
                <Card className="p-8">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {!isGoogleUser && (
                            <Input 
                                label="Full name" 
                                name="name" 
                                value={formData.name} 
                                onChange={handleChange} 
                                error={errors.name} 
                                required 
                                className="rounded-lg"
                            />
                        )}
                        {isGoogleUser && (
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                <p className="text-sm text-blue-800">
                                    <strong>Welcome, {formData.name}!</strong><br />
                                    Email: {formData.email}
                                </p>
                            </div>
                        )}
                        {!isGoogleUser && (
                            <Input 
                                label="Email address" 
                                type="email" 
                                name="email" 
                                value={formData.email} 
                                onChange={handleChange} 
                                error={errors.email} 
                                required 
                                className="rounded-lg"
                            />
                        )}
                        <Input 
                            label={isGoogleUser ? "Create a password" : "Password"} 
                            type="password" 
                            name="password" 
                            value={formData.password} 
                            onChange={handleChange} 
                            error={errors.password} 
                            required 
                            className="rounded-lg"
                            placeholder={isGoogleUser ? "Enter a secure password for your account" : ""}
                        />
                        
                        {/* Password Requirements Indicator */}
                        {formData.password && (
                            <div className="mt-2 p-3 bg-gray-50 rounded-lg border">
                                <p className="text-sm font-medium text-gray-700 mb-2">Password Requirements:</p>
                                <div className="space-y-1">
                                    <div className={`flex items-center text-xs ${formData.password.length >= 8 ? 'text-green-600' : 'text-gray-500'}`}>
                                        <span className={`w-4 h-4 rounded-full mr-2 flex items-center justify-center ${formData.password.length >= 8 ? 'bg-green-100' : 'bg-gray-200'}`}>
                                            {formData.password.length >= 8 ? '✓' : '○'}
                                        </span>
                                        At least 8 characters
                                    </div>
                                    <div className={`flex items-center text-xs ${/(?=.*[a-z])/.test(formData.password) ? 'text-green-600' : 'text-gray-500'}`}>
                                        <span className={`w-4 h-4 rounded-full mr-2 flex items-center justify-center ${/(?=.*[a-z])/.test(formData.password) ? 'bg-green-100' : 'bg-gray-200'}`}>
                                            {/(?=.*[a-z])/.test(formData.password) ? '✓' : '○'}
                                        </span>
                                        One lowercase letter
                                    </div>
                                    <div className={`flex items-center text-xs ${/(?=.*[A-Z])/.test(formData.password) ? 'text-green-600' : 'text-gray-500'}`}>
                                        <span className={`w-4 h-4 rounded-full mr-2 flex items-center justify-center ${/(?=.*[A-Z])/.test(formData.password) ? 'bg-green-100' : 'bg-gray-200'}`}>
                                            {/(?=.*[A-Z])/.test(formData.password) ? '✓' : '○'}
                                        </span>
                                        One uppercase letter
                                    </div>
                                    <div className={`flex items-center text-xs ${/(?=.*\d)/.test(formData.password) ? 'text-green-600' : 'text-gray-500'}`}>
                                        <span className={`w-4 h-4 rounded-full mr-2 flex items-center justify-center ${/(?=.*\d)/.test(formData.password) ? 'bg-green-100' : 'bg-gray-200'}`}>
                                            {/(?=.*\d)/.test(formData.password) ? '✓' : '○'}
                                        </span>
                                        One number
                                    </div>
                                </div>
                            </div>
                        )}
                        <Input 
                            label="Confirm password" 
                            type="password" 
                            name="confirmPassword" 
                            value={formData.confirmPassword} 
                            onChange={handleChange} 
                            error={errors.confirmPassword} 
                            required 
                            className="rounded-lg"
                        />
                        <Button
                            type="submit"
                            className="w-full py-3 text-base font-semibold"
                            loading={loading}
                        >
                            {isGoogleUser ? "Complete Setup" : "Create account"}
                        </Button>

                        {!isGoogleUser && (
                            <>
                                <div className="relative my-6">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-gray-300"></div>
                                    </div>
                                    <div className="relative flex justify-center text-sm">
                                        <span className="px-2 bg-white text-gray-500">Or sign up with</span>
                                    </div>
                                </div>

                                <button 
                                    type="button"
                                    onClick={handleGoogleSignUp}
                                    disabled={googleLoading}
                                    className="w-full bg-gray-900 border-2 border-gray-900 text-white font-semibold py-3 px-4 rounded-xl hover:bg-gray-800 hover:border-gray-800 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3"
                                >
                                    {googleLoading ? (
                                        <>
                                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                                            Signing up with Google...
                                        </>
                                    ) : (
                                        <>
                                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                                            </svg>
                                            Sign up with Google
                                        </>
                                    )}
                                </button>
                            </>
                        )}
                    </form>
                    
                    {!isGoogleUser && (
                        <div className="mt-8 text-center">
                            <p className="text-sm text-gray-600">
                                Already have an account?{' '}
                                <Link to="/login" className="text-blue-600 hover:text-blue-500 font-medium">
                                    Log in
                                </Link>
                            </p>
                        </div>
                    )}
                </Card>
            </div>
            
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
