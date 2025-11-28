import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiMail, 
  FiArrowLeft,
  FiCheckCircle,
  FiAlertCircle
} from 'react-icons/fi';
import './login.css';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Basic email validation
    if (!email) {
      setError('Please enter your email address');
      setIsLoading(false);
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address');
      setIsLoading(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      console.log('Password reset requested for:', email);
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const handleReset = () => {
    setEmail('');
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
              Check Your Email
            </h2>
            <p className="mt-3 text-center text-lg text-amber-700 font-medium">
              We've sent a password reset link to your email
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
                Reset Link Sent!
              </h3>
              
              <p className="text-gray-600 mb-2">
                We've sent a password reset link to:
              </p>
              <p className="text-amber-600 font-semibold text-lg mb-6">
                {email}
              </p>
              
              <p className="text-gray-500 text-sm mb-8">
                Click the link in the email to reset your password. The link will expire in 1 hour.
              </p>

              {/* Action Buttons */}
              <div className="space-y-4">
                <button
                  onClick={handleReset}
                  className="w-full bg-linear-to-r from-amber-500 to-orange-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-amber-600 hover:to-orange-700 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Send to a different email
                </button>
                
                <Link
                  to="/login"
                  className="w-full inline-flex items-center justify-center py-3 px-4 border border-amber-300 text-amber-700 rounded-xl font-semibold hover:bg-amber-50 transition-colors duration-200"
                >
                  <FiArrowLeft className="mr-2" />
                  Back to Login
                </Link>
              </div>
            </div>

            {/* Help Text */}
            <div className="mt-8 text-center">
              <p className="text-xs text-amber-600/70">
                Didn't receive the email? Check your spam folder or{' '}
                <button
                  onClick={handleReset}
                  className="font-semibold hover:text-amber-500 underline"
                >
                  try again
                </button>
              </p>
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
          <div className="mx-auto h-16 w-16 bg-linear-to-r from-amber-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform duration-200">
            <span className="text-white font-bold text-2xl">?</span>
          </div>
          <h2 className="mt-6 text-center text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-amber-700 to-orange-800">
            Forgot Password
          </h2>
          <p className="mt-3 text-center text-lg text-amber-700 font-medium">
            Enter your email to reset your password
          </p>
        </div>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white/90 backdrop-blur-sm py-10 px-8 shadow-2xl rounded-3xl border border-amber-100/50 transform hover:shadow-amber-200/50 transition-all duration-300">
          {/* Forgot Password Form */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* Error Message */}
            {error && (
              <div className="flex items-center space-x-3 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
                <FiAlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-800 mb-3">
                Email Address
              </label>
              <div className="mt-1 relative">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="register-input appearance-none block w-full px-5 py-4 border-2 border-amber-200 rounded-xl shadow-sm placeholder-amber-400 focus:outline-none focus:ring-3 focus:ring-amber-500 focus:border-amber-500 transition-all duration-200 text-gray-800 text-lg"
                  placeholder="your@email.com"
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <FiMail className="h-5 w-5 text-amber-400" />
                </div>
              </div>
              <p className="mt-2 text-xs text-amber-600">
                Enter the email address associated with your account
              </p>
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
                    Sending Reset Link...
                  </>
                ) : (
                  'Send Reset Link'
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

          {/* Security Notice */}
          <div className="mt-6 text-center">
            <p className="text-xs text-amber-600/70">
              We'll send you a secure link to reset your password. The link expires in 1 hour.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;