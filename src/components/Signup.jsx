import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { registerUser } from '../utils/userService';

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPopup, setShowPopup] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // Get current port dynamically
  const getCurrentPort = () => {
    const port = window.location.port;
    return port ? port : '3001'; // Default to 3001 if no port (for production)
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    // At least 6 characters, contains at least one letter and one number
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{6,}$/;
    return passwordRegex.test(password);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors({});

    // Validation
    let hasErrors = false;
    const newErrors = {};

    // Full Name validation
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
      hasErrors = true;
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Full name must be at least 2 characters';
      hasErrors = true;
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
      hasErrors = true;
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
      hasErrors = true;
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
      hasErrors = true;
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      hasErrors = true;
    } else if (!validatePassword(formData.password)) {
      newErrors.password = 'Password must contain at least one letter and one number';
      hasErrors = true;
    }

    // Confirm Password validation
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
      hasErrors = true;
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
      hasErrors = true;
    }

    if (hasErrors) {
      setErrors(newErrors);
      return;
    }

    // Register user
    const result = registerUser(formData.fullName, formData.email, formData.password);
    
    if (result.success) {
      setShowPopup(true);
    } else {
      setErrors({ general: result.message });
    }
  };

  const handleClosePopup = () => {
    setShowPopup(false);
    // Reset form and navigate to login page after successful signup
    setFormData({
      fullName: '',
      email: '',
      password: '',
      confirmPassword: ''
    });
    setErrors({});
    navigate('/');
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Signup Form */}
      <div className="w-full lg:w-1/2 bg-gray-50 flex items-center justify-center p-8 pb-24 lg:pb-8">
        <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Hello!</h1>
          <p className="text-gray-600 mb-8">Please signup to continue</p>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            {errors.general && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                {errors.general}
              </div>
            )}

            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                placeholder="John Doe"
                value={formData.fullName}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                  errors.fullName 
                    ? 'border-red-500 focus:ring-red-500' 
                    : 'border-gray-300 focus:ring-green-500 focus:border-transparent'
                }`}
                required
              />
              {errors.fullName && (
                <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="johndoe@gmail.com"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                  errors.email 
                    ? 'border-red-500 focus:ring-red-500' 
                    : 'border-gray-300 focus:ring-green-500 focus:border-transparent'
                }`}
                required
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder=""
                value={formData.password}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                  errors.password 
                    ? 'border-red-500 focus:ring-red-500' 
                    : 'border-gray-300 focus:ring-green-500 focus:border-transparent'
                }`}
                required
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-600">{errors.password}</p>
              )}
              {!errors.password && formData.password && (
                <p className="mt-1 text-xs text-gray-500">Must be at least 6 characters with letters and numbers</p>
              )}
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                placeholder=""
                value={formData.confirmPassword}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 ${
                  errors.confirmPassword 
                    ? 'border-red-500 focus:ring-red-500' 
                    : 'border-gray-300 focus:ring-green-500 focus:border-transparent'
                }`}
                required
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition duration-200 mt-6"
            >
              Sign Up
            </button>
          </form>

          <div className="mt-6">
            <p className="text-center text-sm text-gray-600 mb-4">or</p>
            <p className="text-center text-sm text-gray-600 mb-4">Signup with</p>
            <div className="flex justify-center gap-4">
              <button
                type="button"
                className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition duration-200"
                aria-label="Sign up with Facebook"
              >
                <span className="font-bold text-xl text-white">f</span>
              </button>
              <button
                type="button"
                className="w-12 h-12 rounded-full bg-blue-400 text-white flex items-center justify-center hover:bg-blue-500 transition duration-200"
                aria-label="Sign up with Twitter"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Promotional/Sign In (Desktop) */}
      <div className="hidden lg:flex lg:w-1/2 bg-green-600 flex-col items-center justify-center p-8 text-white">
        <div className="text-center">
          <div className="mb-8">
            <div className="w-24 h-24 mx-auto bg-white rounded-full flex items-center justify-center shadow-lg">
              <svg className="w-20 h-20 text-green-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
                <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M12 3 L12 21 M3 12 L21 12" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M6 6 L18 18 M18 6 L6 18" stroke="currentColor" strokeWidth="1.5"/>
              </svg>
            </div>
          </div>
          <h2 className="text-2xl font-bold mb-4">Soccer Ball</h2>
          <p className="text-lg mb-8">Already have an account?</p>
          <Link
            to="/"
            className="inline-block bg-white text-green-600 px-8 py-3 rounded-md font-semibold hover:bg-gray-100 transition duration-200"
          >
            Sign In
          </Link>
        </div>
      </div>

      {/* Mobile Sign In Link */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-green-600 text-white p-4 text-center">
        <p className="mb-2">Already have an account?</p>
        <Link
          to="/"
          className="inline-block bg-white text-green-600 px-6 py-2 rounded-md font-semibold hover:bg-gray-100 transition duration-200"
        >
          Sign In
        </Link>
      </div>

      {/* Success Popup - Browser Alert Style */}
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-start justify-end p-4 z-50" onClick={handleClosePopup}>
          <div className="bg-white rounded-lg shadow-2xl border border-gray-300 popup mt-4 mr-4 min-w-[300px]" onClick={(e) => e.stopPropagation()}>
            {/* Browser Header */}
            <div className="bg-gray-100 px-4 py-2 border-b border-gray-300 rounded-t-lg">
              <p className="text-sm font-medium text-gray-700">localhost:{getCurrentPort()} says</p>
            </div>
            {/* Popup Content */}
            <div className="p-4">
              <p className="text-gray-800 mb-2">Signup successful</p>
              <p className="text-sm text-gray-600 mb-4">Email: {formData.email}</p>
              <div className="flex justify-end">
                <button
                  onClick={handleClosePopup}
                  className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 transition duration-200"
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Signup;
