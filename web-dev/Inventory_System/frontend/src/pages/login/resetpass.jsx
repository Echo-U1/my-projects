import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiArrowLeft,
  FiCheckCircle,
  FiAlertCircle,
  FiEye,
  FiEyeOff
} from 'react-icons/fi';
import './login.css';

const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Validation
    if (!password || !confirmPassword) {
      setError('Please fill in all fields');
      setIsLoading(false);
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters long');
      setIsLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    // Check password strength
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);

    if (!hasUpperCase || !hasLowerCase || !hasNumbers) {
      setError('Password must include uppercase, lowercase letters and numbers');
      setIsLoading(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      console.log('Password reset for user');
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const handleReset = () => {
    setPassword('');
    setConfirmPassword('');
    setIsSubmitted(false);
    setError('');
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-linear-to-br from-amber-50 via-orange-50 to-red-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 login-container">
        {/* Autumn decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="autumn-leaf leaf-slow" style={{ left: '10%', animationDelay: '0s' }}></div>
          <div className="autumn-leaf leaf-fast" style={{ left: '20%', animationDelay: '1s' }}></div>
          <div className="autumn-leaf leaf-slow leaf-delay-1" style={{ left: '30%' }}></div>
          <div className="autumn-leaf leaf-fast leaf-delay-2" style={{ left: '50%' }}></div>
          <div className="autumn-leaf leaf-slow leaf-delay-3" style={{ left: '70%' }}></div>
          <div className="autumn-leaf leaf-fast" style={{ left: '85%', animationDelay: '3s' }}></div>
          
          {/* Floating elements */}
          <div className="absolute top-16 left-12 w-6 h-6 bg-amber-400 rounded-full opacity-30 animate-pulse"></div>
          <div className="absolute top-40 right-16 w-8 h-8 bg-orange-300 rounded-full opacity-40 animate-bounce"></div>
          <div className="absolute bottom-40 left-20 w-5 h-5 bg-red-400 rounded-full opacity-25 animate-pulse"></div>
          <div className="absolute bottom-20 right-32 w-7 h-7 bg-amber-500 rounded-full opacity-35 animate-bounce"></div>
        </div>

        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          {/* Header with enhanced autumn styling */}
          <div className="text-center">
            <div className="mx-auto h-16 w-16 bg-linear-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform duration-200">
              <FiCheckCircle className="text-white w-8 h-8" />
            </div>
            <h2 className="mt-6 text-center text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-green-700 to-emerald-800">
              Password Reset!
            </h2>
            <p className="mt-3 text-center text-lg text-amber-700 font-medium">
              Your password has been successfully reset
            </p>
          </div>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white/90 backdrop-blur-sm py-10 px-8 shadow-2xl rounded-3xl border border-amber-100/50 transform hover:shadow-amber-200/50 transition-all duration-300">
            {/* Success Message */}
            <div className="text-center">
              <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <FiCheckCircle className="w-10 h-10 text-green-600" />
              </div>
              
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Success!
              </h3>
              
              <p className="text-gray-600 mb-6">
                Your password has been updated successfully. You can now log in with your new password.
              </p>

              {/* Action Buttons */}
              <div className="space-y-4">
                <Link
                  to="/login"
                  className="w-full inline-flex items-center justify-center bg-linear-to-r from-amber-500 to-orange-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-amber-600 hover:to-orange-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Go to Login
                </Link>
                
                <button
                  onClick={handleReset}
                  className="w-full inline-flex items-center justify-center py-3 px-4 border border-amber-300 text-amber-700 rounded-xl font-semibold hover:bg-amber-50 transition-colors duration-200"
                >
                  Reset Another Password
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-amber-50 via-orange-50 to-red-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 login-container">
      {/* Autumn decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="autumn-leaf leaf-slow" style={{ left: '10%', animationDelay: '0s' }}></div>
        <div className="autumn-leaf leaf-fast" style={{ left: '20%', animationDelay: '1s' }}></div>
        <div className="autumn-leaf leaf-slow leaf-delay-1" style={{ left: '30%' }}></div>
        <div className="autumn-leaf leaf-fast leaf-delay-2" style={{ left: '50%' }}></div>
        <div className="autumn-leaf leaf-slow leaf-delay-3" style={{ left: '70%' }}></div>
        <div className="autumn-leaf leaf-fast" style={{ left: '85%', animationDelay: '3s' }}></div>
        
        {/* Floating elements */}
        <div className="absolute top-16 left-12 w-6 h-6 bg-amber-400 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-16 w-8 h-8 bg-orange-300 rounded-full opacity-40 animate-bounce"></div>
        <div className="absolute bottom-40 left-20 w-5 h-5 bg-red-400 rounded-full opacity-25 animate-pulse"></div>
        <div className="absolute bottom-20 right-32 w-7 h-7 bg-amber-500 rounded-full opacity-35 animate-bounce"></div>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        {/* Header with enhanced autumn styling */}
        <div className="text-center">
          <h2 className="mt-6 pb-5 text-center text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-amber-700 to-orange-800">
            Reset Password
          </h2>
          <p className="mt-3 text-center text-lg text-amber-700 font-medium">
            Enter your new password
          </p>
        </div>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white/90 backdrop-blur-sm py-10 px-8 shadow-2xl rounded-3xl border border-amber-100/50 transform hover:shadow-amber-200/50 transition-all duration-300">
          {/* Reset Password Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Error Message */}
            {error && (
              <div className="flex items-center space-x-3 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
                <FiAlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-800 mb-3">
                New Password
              </label>
              <div className="mt-1 relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="register-input appearance-none block w-full px-5 py-4 border-2 border-amber-200 rounded-xl shadow-sm placeholder-amber-400 focus:outline-none focus:ring-3 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-gray-800 text-lg pr-10"
                  placeholder="Enter your new password"
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    className="text-amber-400 hover:text-amber-500 transition-colors duration-200"
                  >
                    {showPassword ? <FiEyeOff className="h-5 w-5" /> : <FiEye className="h-5 w-5" />}
                  </button>
                </div>
              </div>
              <p className="mt-2 text-xs text-amber-600">
                At least 8 characters, including uppercase, lowercase, and a number.
              </p>
            </div>

            {/* Confirm Password Field */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-800 mb-3">
                Confirm Password
              </label>
              <div className="mt-1 relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="register-input appearance-none block w-full px-5 py-4 border-2 border-amber-200 rounded-xl shadow-sm placeholder-amber-400 focus:outline-none focus:ring-3 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-gray-800 text-lg pr-10"
                  placeholder="Confirm your new password"
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                  <button
                    type="button"
                    onClick={toggleConfirmPasswordVisibility}
                    className="text-amber-400 hover:text-amber-500 transition-colors duration-200"
                  >
                    {showConfirmPassword ? <FiEyeOff className="h-5 w-5" /> : <FiEye className="h-5 w-5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                disabled={isLoading}
                className={`group relative w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-sm text-lg font-semibold text-white bg-linear-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 focus:outline-none focus:ring-3 focus:ring-offset-2 focus:ring-amber-500 transform hover:scale-105 transition-all duration-200 ${
                  isLoading ? 'opacity-75 cursor-not-allowed' : 'hover:shadow-2xl'
                }`}
              >
                {isLoading ? (
                  <>
                    <div className="registration-loading mr-2"></div>
                    Resetting Password...
                  </>
                ) : (
                  'Reset Password'
                )}
              </button>
            </div>
          </form>

          {/* Back to Login Link */}
          <div className="mt-8 text-center">
            <Link 
              to="/" 
              className="inline-flex items-center text-amber-600 hover:text-amber-500 font-semibold transition-colors duration-200 text-lg"
            >
              <FiArrowLeft className="mr-2" />
              Back to Login
            </Link>
          </div>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Remember your password?{' '}
              <Link to="/" className="font-semibold text-amber-600 hover:text-amber-500 transition-colors duration-200">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;