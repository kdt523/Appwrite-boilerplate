'use client';
import { Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

export function RegisterFormComponent({ onSubmit, onGoogleLogin, loading = false, error = '', isGoogleUser = false, initialData = {} }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({ 
    name: initialData.name || '', 
    email: initialData.email || '', 
    password: '', 
    confirmPassword: '' 
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="w-full space-y-4 sm:max-w-md mx-auto">
      <div className="text-center">
        <img src="https://images.unsplash.com/photo-1633409361618-c73427e4e206?w=40&h=40&fit=crop&crop=center" width={40} className="mx-auto rounded-full" alt="Logo" />
        <div className="mt-5 space-y-2">
          <h3 className="text-2xl font-bold sm:text-3xl text-gray-900">
            {isGoogleUser ? 'Complete your profile' : 'Create your account'}
          </h3>
          <p className="text-gray-600">
            {isGoogleUser ? (
              <>
                Welcome! Set a password to secure your account
              </>
            ) : (
              <>
                Already have an account?{' '}
                <a
                  href="/login"
                  className="font-medium text-red-600 hover:text-red-500"
                >
                  Sign in
                </a>
              </>
            )}
          </p>
        </div>
      </div>
      
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <div className="space-y-6 p-4 py-6 bg-white shadow-lg rounded-lg border border-gray-200 sm:p-6">
        {!isGoogleUser && (
          <div className="flex justify-center">
            <button 
              onClick={onGoogleLogin}
              disabled={loading}
              className="flex items-center justify-center rounded-lg border border-gray-300 bg-white hover:bg-gray-50 active:bg-gray-100 py-2.5 px-4 duration-150 disabled:opacity-50 shadow-sm"
              style={{ backgroundColor: '#ffffff' }}
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_17_40)">
                  <path
                    d="M47.532 24.5528C47.532 22.9214 47.3997 21.2811 47.1175 19.6761H24.48V28.9181H37.4434C36.9055 31.8988 35.177 34.5356 32.6461 36.2111V42.2078H40.3801C44.9217 38.0278 47.532 31.8547 47.532 24.5528Z"
                    fill="#4285F4"
                  />
                  <path
                    d="M24.48 48.0016C30.9529 48.0016 36.4116 45.8764 40.3888 42.2078L32.6549 36.2111C30.5031 37.675 27.7252 38.5039 24.4888 38.5039C18.2275 38.5039 12.9187 34.2798 11.0139 28.6006H3.03296V34.7825C7.10718 42.8868 15.4056 48.0016 24.48 48.0016Z"
                    fill="#34A853"
                  />
                  <path
                    d="M11.0051 28.6006C9.99973 25.6199 9.99973 22.3922 11.0051 19.4115V13.2296H3.03298C-0.371021 20.0112 -0.371021 28.0009 3.03298 34.7825L11.0051 28.6006Z"
                    fill="#FBBC04"
                  />
                  <path
                    d="M24.48 9.49932C27.9016 9.44641 31.2086 10.7339 33.6866 13.0973L40.5387 6.24523C36.2 2.17101 30.4414 -0.068932 24.48 0.00161733C15.4055 0.00161733 7.10718 5.11644 3.03296 13.2296L11.005 19.4115C12.901 13.7235 18.2187 9.49932 24.48 9.49932Z"
                    fill="#EA4335"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_17_40">
                    <rect width="48" height="48" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </button>
          </div>
        )}
        
        {!isGoogleUser && (
          <div className="relative">
            <span className="block h-px w-full bg-gray-200"></span>
            <p className="absolute inset-x-0 -top-2 mx-auto inline-block w-fit bg-white px-2 text-sm text-gray-500">
              Or continue with
            </p>
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-5">
          {isGoogleUser && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-blue-400 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-blue-800">
                    Complete Your Account Setup
                  </p>
                  <div className="mt-1 text-sm text-blue-700">
                    <p>Setting a password will enable you to:</p>
                    <ul className="list-disc list-inside mt-1 space-y-1">
                      <li>Login with email and password</li>
                      <li>Access your account without Google</li>
                      <li>Enhanced account security</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {isGoogleUser && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-medium text-green-800">
                    Account created successfully!
                  </p>
                  <div className="mt-1 text-sm text-green-700">
                    <p><strong>Name:</strong> {initialData.name}</p>
                    <p><strong>Email:</strong> {initialData.email}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          {!isGoogleUser && (
            <div>
              <label className="font-medium text-gray-700">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 shadow-sm outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 text-gray-900"
              />
            </div>
          )}
          
          {!isGoogleUser && (
            <div>
              <label className="font-medium text-gray-700">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 shadow-sm outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 text-gray-900"
              />
            </div>
          )}
          
          <div className="relative">
            <label className="font-medium text-gray-700">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
                className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 pr-10 shadow-sm outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 text-gray-900"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 mr-3 mt-2 flex items-center"
              >
                {showPassword ? ( 
                  <EyeOff size={20} className="text-gray-400 hover:text-gray-600" /> 
                ) : ( 
                  <Eye size={20} className="text-gray-400 hover:text-gray-600" />
                )}
              </button>
            </div>
          </div>
          
          {!isGoogleUser && (
            <div className="relative">
              <label className="font-medium text-gray-700">Confirm Password</label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required
                  className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 pr-10 shadow-sm outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 text-gray-900"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 mr-3 mt-2 flex items-center"
                >
                  {showConfirmPassword ? ( 
                    <EyeOff size={20} className="text-gray-400 hover:text-gray-600" /> 
                  ) : ( 
                    <Eye size={20} className="text-gray-400 hover:text-gray-600" />
                  )}
                </button>
              </div>
            </div>
          )}
          
          <button 
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-red-600 hover:bg-red-500 active:bg-red-600 px-4 py-2 font-medium text-white duration-150 disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
            style={{ backgroundColor: '#dc2626' }}
          >
            {loading ? (isGoogleUser ? 'Setting Password...' : 'Creating Account...') : (isGoogleUser ? 'Set Password' : 'Create Account')}
          </button>
        </form>
      </div>
    </div>
  );
}

export default RegisterFormComponent;
