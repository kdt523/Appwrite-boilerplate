import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, LogIn, Chrome } from 'lucide-react';
import useAuth from '../context/useAuth';
import authService from '../appwrite/auth';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Toast from '../components/ui/Toast';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [googleLoading, setGoogleLoading] = useState(false);
    const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
    const [error, setError] = useState('');
    const { loginWithGoogle } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        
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
            // Call auth service directly for better error handling
            await authService.login(formData);
            
            // If we get here, login was successful
            setError('');
            setTimeout(() => {
                navigate('/dashboard');
            }, 100);
            
        } catch (authError) {
            // Handle error directly
            const errorMsg = authError.message || 'Invalid email or password. Please check your credentials and try again.';
            
            // Prevent any automatic redirects
            window.history.pushState(null, '', '/login');
            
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

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Clear error when user starts typing
        if (error) setError('');
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
                <div className="text-center">
                    <div className="w-16 h-16 bg-gray-900 rounded-xl flex items-center justify-center mx-auto mb-6">
                        <span className="text-white font-bold text-xl">A</span>
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome back</h2>
                    <p className="text-gray-600">Log in to your account to continue</p>
                </div>

                <Card className="p-8">
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-400 rounded-md">
                            <div className="flex">
                                <div className="flex-shrink-0">
                                    <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <div className="ml-3">
                                    <h3 className="text-sm font-medium text-red-800">Login Error</h3>
                                    <div className="mt-1 text-sm text-red-700">
                                        <p>{error}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Input 
                            label="Email address" 
                            type="email" 
                            name="email" 
                            value={formData.email} 
                            onChange={handleChange} 
                            required 
                            className="rounded-lg"
                        />
                        <Input 
                            label="Password" 
                            type="password" 
                            name="password" 
                            value={formData.password} 
                            onChange={handleChange} 
                            required 
                            className="rounded-lg"
                        />
                        <Button
                            type="submit"
                            className="w-full py-3 text-base font-semibold flex items-center justify-center gap-2"
                            loading={loading}
                        >
                            <LogIn className="h-4 w-4" />
                            Log in
                        </Button>

                        <div className="relative my-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-300"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-white text-gray-500">Or continue with</span>
                            </div>
                        </div>

                        <button 
                            type="button"
                            onClick={handleGoogleLogin}
                            disabled={googleLoading}
                            className="w-full bg-gray-900 border-2 border-gray-900 text-white font-semibold py-3 px-4 rounded-xl hover:bg-gray-800 hover:border-gray-800 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3"
                        >
                            {googleLoading ? (
                                <>
                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                                    Signing in with Google...
                                </>
                            ) : (
                                <>
                                    <Chrome className="w-5 h-5 text-white" />
                                    Continue with Google
                                </>
                            )}
                        </button>
                    </form>
                    
                    <div className="mt-8 text-center">
                        <p className="text-sm text-gray-600">
                            Don't have an account?{' '}
                            <Link to="/register" className="text-blue-600 hover:text-blue-500 font-medium">
                                Create account
                            </Link>
                        </p>
                    </div>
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

export default Login;
