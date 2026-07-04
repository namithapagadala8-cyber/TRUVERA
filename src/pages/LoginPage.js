import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, Sparkles, Rocket, Heart } from 'lucide-react';
import TruveraLogo from '../components/TruveraLogo';
import { useApp } from '../context/AppContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { userRole, userName, userEmail, setUserEmail, setIsLoggedIn, setUserName } = useApp();
  const [showCreativeMessage, setShowCreativeMessage] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const googleButtonRef = useRef(null);
  const googleClientId = '387289247340-okeeqbt9puh06044hb3juq5l94ue35sc.apps.googleusercontent.com';

  useEffect(() => {
    // Show creative message for 3 seconds, then proceed to login form
    const timer = setTimeout(() => {
      setShowCreativeMessage(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Debug: Log current context values
  useEffect(() => {
    console.log('LoginPage - Context values:', { userRole, userName, userEmail });
  }, [userRole, userName, userEmail]);

  const creativeMessages = {
    student: "🚀 Ready to transform your coding journey from zero to hero?",
    company: "🎯 About to discover exceptional talent for your team!",
    'non-coding': "💡 Preparing to unlock your potential in the tech world!"
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    console.log('Login attempt:', { email, userRole, userName });
    
    // Simulate login process
    setTimeout(() => {
      // Update context with logged in user
      setUserEmail(email);
      setIsLoggedIn(true);
      
      console.log('Navigating based on role:', userRole);
      
      // Navigate based on user role from context
      if (userRole === 'student') {
        console.log('Navigating to student career path');
        navigate('/student-career-path');
      } else if (userRole === 'company') {
        console.log('Navigating to company dashboard');
        navigate('/company-dashboard');
      } else if (userRole === 'non-coding') {
        console.log('Navigating to non-coding career');
        navigate('/non-coding-career');
      } else {
        console.log('No role set, navigating to landing');
        // Fallback to landing if role is not set
        navigate('/');
      }
    }, 1500);
  };

  const parseJwt = (token) => {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => `%${('00' + c.charCodeAt(0).toString(16)).slice(-2)}`)
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      return null;
    }
  };

  const handleGoogleCredential = (response) => {
    if (!response?.credential) return;
    const payload = parseJwt(response.credential);
    if (!payload?.email) return;
    if (!userRole) {
      navigate('/onboarding');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setUserEmail(payload.email);
      if (payload.name) {
        setUserName(payload.name);
      }
      setIsLoggedIn(true);

      if (userRole === 'student') {
        navigate('/student-career-path');
      } else if (userRole === 'company') {
        navigate('/company-dashboard');
      } else if (userRole === 'non-coding') {
        navigate('/non-coding-career');
      } else {
        navigate('/');
      }
    }, 500);
  };

  useEffect(() => {
    if (showCreativeMessage) return;
    if (!googleButtonRef.current) return;
    if (!window.google?.accounts?.id) return;

    window.google.accounts.id.initialize({
      client_id: googleClientId,
      callback: handleGoogleCredential,
      auto_select: false,
      cancel_on_tap_outside: true
    });

    googleButtonRef.current.innerHTML = '';
    window.google.accounts.id.renderButton(googleButtonRef.current, {
      theme: 'outline',
      size: 'large',
      shape: 'pill',
      text: 'continue_with',
      width: 360
    });
  }, [showCreativeMessage, googleClientId]);

  if (showCreativeMessage) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-white to-section flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-8"
          >
            <Sparkles className="w-12 h-12 text-white" />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-4xl font-bold text-blue-900 mb-6"
          >
            {creativeMessages[userRole] || "🌟 Welcome to Truvera!"}
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-center space-x-2">
              <Rocket className="w-5 h-5 text-blue-600" />
              <p className="text-gray-700">Your personalized journey begins now</p>
              <Heart className="w-5 h-5 text-red-500" />
            </div>
            
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="w-16 h-1 bg-blue-600 mx-auto rounded-full"
            />
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-white to-section flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full"
      >
        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-white p-3 rounded-2xl border border-blue-100 shadow-sm">
              <TruveraLogo size={140} showTagline={false} />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
          <p className="text-gray-600">
            {userRole === 'student' && "Continue your learning journey"}
            {userRole === 'company' && "Find your next team member"}
            {userRole === 'non-coding' && "Explore your career path"}
            {!userRole && "Please select your role first"}
          </p>
          {userName && (
            <p className="text-blue-600 font-medium mt-2">Hello, {userName}!</p>
          )}
          {!userRole && (
            <button
              onClick={() => navigate('/onboarding')}
              className="text-blue-600 hover:text-blue-700 font-medium mt-2 underline"
            >
              Go to Onboarding
            </button>
          )}
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="w-full flex justify-center">
            <div ref={googleButtonRef} className="w-full flex justify-center" />
          </div>

          <div className="relative text-center">
            <span className="px-3 bg-white text-sm text-gray-400">or</span>
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input type="checkbox" className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
              <span className="ml-2 text-sm text-gray-600">Remember me</span>
            </label>
            <a href="#" className="text-sm text-blue-600 hover:text-blue-700">
              Forgot password?
            </a>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isLoading || !userRole}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full mr-2"
                />
                Signing in...
              </div>
            ) : (
              "Sign In"
            )}
          </motion.button>
        </form>


        {/* Sign Up Link */}
        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Don't have an account?{' '}
            <a href="#" className="text-blue-600 hover:text-blue-700 font-semibold">
              Sign up
            </a>
          </p>
        </div>

        {/* Demo Account Info */}
        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800 text-center">
            <strong>Demo Account:</strong> Use any email and password to continue
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
