// import { useState } from "react";
// import { Mail, Shield, ArrowRight, AlertCircle, CheckCircle } from "lucide-react";

// interface LoginPageProps {
//   onLogin: (email: string) => void;
// }

// const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
//   const [email, setEmail] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [step, setStep] = useState<'email' | 'sso' | 'success'>('email');

//   const validateEmail = (email: string) => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     return emailRegex.test(email);
//   };

//   const handleEmailSubmit = async () => {
//     setError('');
//     setIsLoading(true);

//     // Validate email format
//     if (!validateEmail(email)) {
//       setError('Please enter a valid email address');
//       setIsLoading(false);
//       return;
//     }

//     // Check if email domain is @fractal.ai
//     if (!email.endsWith('@fractal.ai')) {
//       setError('Access restricted to @fractal.ai email addresses only');
//       setIsLoading(false);
//       return;
//     }

//     try {
//       // Simulate checking if user exists
//       await new Promise(resolve => setTimeout(resolve, 1500));
//       setStep('sso');
//     } catch (err) {
//       setError('Failed to verify email. Please try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleSSOAuth = async () => {
//     setIsLoading(true);
//     setError('');

//     try {
//       // Simulate SSO authentication process
//       await new Promise(resolve => setTimeout(resolve, 2500));
      
//       setStep('success');
      
//       // Wait a moment then complete login
//       setTimeout(() => {
//         // Store authentication state
//         sessionStorage.setItem('isAuthenticated', 'true');
//         sessionStorage.setItem('userEmail', email);
//         onLogin(email);
//       }, 1500);
      
//     } catch (err) {
//       setError('Authentication failed. Please try again.');
//       setStep('email');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const resetToEmailStep = () => {
//     setStep('email');
//     setError('');
//     setIsLoading(false);
//   };

//   const handleKeyPress = (e: React.KeyboardEvent) => {
//     if (e.key === 'Enter' && step === 'email' && email && !isLoading) {
//       handleEmailSubmit();
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
//       {/* Animated background elements */}
//       <div className="absolute inset-0">
//         <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
//         <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1000ms' }}></div>
//         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '500ms' }}></div>
//       </div>

//       <div className="max-w-md w-full space-y-8 relative z-10">
//         {/* Header */}
//         <div className="text-center">
//           <div className="flex justify-center mb-6">
//             <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-4 shadow-2xl">
//               <Shield className="h-10 w-10 text-white" />
//             </div>
//           </div>
//           <h1 className="text-4xl font-bold text-white mb-2">
//             Welcome to Our Cloud Billing Dashboard
//           </h1>
//           <p className="text-lg text-slate-300">
//             {step === 'email' && 'Enter your email to continue'}
//             {step === 'sso' && 'Authenticating with SSO'}
//             {step === 'success' && 'Welcome back!'}
//           </p>
//         </div>

//         {/* Main Card */}
//         <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8">
//           {/* Email Step */}
//           {step === 'email' && (
//             <div className="space-y-6">
//               <div>
//                 <label htmlFor="email" className="block text-sm font-medium text-slate-200 mb-3">
//                   Work Email Address
//                 </label>
//                 <div className="relative">
//                   <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
//                     <Mail className="h-5 w-5 text-slate-400" />
//                   </div>
//                   <input
//                     id="email"
//                     name="email"
//                     type="email"
//                     autoComplete="email"
//                     required
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     onKeyPress={handleKeyPress}
//                     className="block w-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl placeholder-slate-400 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all backdrop-blur-sm"
//                     placeholder="your.name@fractal.ai"
//                   />
//                 </div>
//               </div>

//               {/* Error Message */}
//               {error && (
//                 <div className="flex items-center space-x-3 text-red-300 bg-red-500/20 border border-red-500/30 p-4 rounded-xl backdrop-blur-sm">
//                   <AlertCircle className="h-5 w-5 flex-shrink-0" />
//                   <span className="text-sm">{error}</span>
//                 </div>
//               )}

//               {/* Continue Button */}
//               <button
//                 onClick={handleEmailSubmit}
//                 disabled={isLoading || !email}
//                 className="group relative w-full flex justify-center py-4 px-6 border-0 text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
//               >
//                 {isLoading ? (
//                   <div className="flex items-center">
//                     <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
//                     Verifying...
//                   </div>
//                 ) : (
//                   <div className="flex items-center">
//                     Continue
//                     <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
//                   </div>
//                 )}
//               </button>
//             </div>
//           )}

//           {/* SSO Step */}
//           {step === 'sso' && (
//             <div className="text-center space-y-6">
//               <div className="flex justify-center">
//                 <div className="bg-blue-500/20 rounded-full p-4">
//                   {isLoading ? (
//                     <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400"></div>
//                   ) : (
//                     <Shield className="h-8 w-8 text-blue-400" />
//                   )}
//                 </div>
//               </div>
              
//               <div>
//                 <h3 className="text-xl font-semibold text-white mb-2">
//                   Redirecting to SSO
//                 </h3>
//                 <p className="text-slate-300 mb-4">
//                   Authenticating {email}
//                 </p>
//                 {isLoading && (
//                   <p className="text-sm text-slate-400">
//                     Please wait while we verify your credentials...
//                   </p>
//                 )}
//               </div>

//               {!isLoading && (
//                 <button
//                   onClick={handleSSOAuth}
//                   className="w-full flex justify-center py-4 px-6 text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
//                 >
//                   Authenticate with SSO
//                 </button>
//               )}

//               <button
//                 onClick={resetToEmailStep}
//                 className="text-slate-400 hover:text-white text-sm transition-colors"
//               >
//                 ← Use different email
//               </button>
//             </div>
//           )}

//           {/* Success Step */}
//           {step === 'success' && (
//             <div className="text-center space-y-6">
//               <div className="flex justify-center">
//                 <div className="bg-green-500/20 rounded-full p-4">
//                   <CheckCircle className="h-8 w-8 text-green-400" />
//                 </div>
//               </div>
              
//               <div>
//                 <h3 className="text-xl font-semibold text-white mb-2">
//                   Authentication Successful!
//                 </h3>
//                 <p className="text-slate-300">
//                   Welcome back, redirecting you to the dashboard...
//                 </p>
//               </div>

//               <div className="flex justify-center">
//                 <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-400"></div>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Footer */}
//         <div className="text-center space-y-2">
//             {/* <p className="text-xl text-slate-300">
//                  One Central Hub for Streamlined Cloud Billing  
//             </p> */}
//             <p className="text-xl font-semibold text-slate-200 tracking-wide">
//   Simplifying Cloud Billing
// </p>
// <p className="text-2xl font-semibold text-slate-200 tracking-wide">
//    All-in-One-Place
// </p>
// <br />
// <br />
//             {/* <p className="text-xs text-slate-500">
//             🔐Authentication secured via MSAL-based Microsoft SSO
//           </p> */}
//           <p className="text-xs text-slate-400">
//             © 2025 Fractal AI. All rights reserved.
//           </p>
          
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;


// import React, { useState, useEffect } from 'react';
// import { useAuth } from '../../contexts/AuthContext';
// import { Shield, AlertCircle, CheckCircle, ArrowRight } from 'lucide-react';

// const LoginPage: React.FC = () => {
//   const { login, isAuthenticated, isLoading, error, user } = useAuth();
//   const [loginStep, setLoginStep] = useState<'initial' | 'authenticating' | 'success'>('initial');

//   useEffect(() => {
//     if (isAuthenticated && user) {
//       setLoginStep('success');
//     }
//   }, [isAuthenticated, user]);

//   const handleLogin = async () => {
//     try {
//       setLoginStep('authenticating');
//       await login();
//     } catch (error) {
//       setLoginStep('initial');
//     }
//   };

//   if (isLoading && loginStep === 'initial') {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center px-4">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4"></div>
//           <p className="text-white text-lg">Initializing authentication...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
//       {/* Animated background elements */}
//       <div className="absolute inset-0">
//         <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
//         <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1000ms' }}></div>
//         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '500ms' }}></div>
//       </div>

//       <div className="max-w-md w-full space-y-8 relative z-10">
//         {/* Header */}
//         <div className="text-center">
//           <div className="flex justify-center mb-6">
//             <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-4 shadow-2xl">
//               <Shield className="h-10 w-10 text-white" />
//             </div>
//           </div>
//           <h1 className="text-4xl font-bold text-white mb-2">
//             Welcome to Fractal Cloud Billing
//           </h1>
//           <p className="text-lg text-slate-300">
//             {loginStep === 'initial' && 'Sign in with your Microsoft account'}
//             {loginStep === 'authenticating' && 'Authenticating with Microsoft...'}
//             {loginStep === 'success' && 'Welcome back!'}
//           </p>
//         </div>

//         {/* Main Card */}
//         <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8">
//           {/* Initial Step */}
//           {loginStep === 'initial' && (
//             <div className="space-y-6">
//               {/* Error Message */}
//               {error && (
//                 <div className="flex items-center space-x-3 text-red-300 bg-red-500/20 border border-red-500/30 p-4 rounded-xl backdrop-blur-sm">
//                   <AlertCircle className="h-5 w-5 flex-shrink-0" />
//                   <span className="text-sm">{error}</span>
//                 </div>
//               )}

//               {/* Sign In Button */}
//               <button
//                 onClick={handleLogin}
//                 disabled={isLoading}
//                 className="group relative w-full flex justify-center py-4 px-6 border-0 text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
//               >
//                 {isLoading ? (
//                   <div className="flex items-center">
//                     <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
//                     Signing in...
//                   </div>
//                 ) : (
//                   <div className="flex items-center">
//                     Sign in with Microsoft
//                     <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
//                   </div>
//                 )}
//               </button>

//               <div className="text-center">
//                 <p className="text-sm text-slate-400">
//                   Access restricted to @fractal.ai accounts only
//                 </p>
//               </div>
//             </div>
//           )}

//           {/* Authenticating Step */}
//           {loginStep === 'authenticating' && (
//             <div className="text-center space-y-6">
//               <div className="flex justify-center">
//                 <div className="bg-blue-500/20 rounded-full p-4">
//                   <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400"></div>
//                 </div>
//               </div>
              
//               <div>
//                 <h3 className="text-xl font-semibold text-white mb-2">
//                   Authenticating with Microsoft
//                 </h3>
//                 <p className="text-slate-300 mb-4">
//                   Please complete the authentication in the popup window
//                 </p>
//                 <p className="text-sm text-slate-400">
//                   If you don't see a popup, please check your popup blocker settings
//                 </p>
//               </div>
//             </div>
//           )}

//           {/* Success Step */}
//           {loginStep === 'success' && (
//             <div className="text-center space-y-6">
//               <div className="flex justify-center">
//                 <div className="bg-green-500/20 rounded-full p-4">
//                   <CheckCircle className="h-8 w-8 text-green-400" />
//                 </div>
//               </div>
              
//               <div>
//                 <h3 className="text-xl font-semibold text-white mb-2">
//                   Authentication Successful!
//                 </h3>
//                 <p className="text-slate-300">
//                   Welcome back, {user?.name || user?.username}
//                 </p>
//                 <p className="text-sm text-slate-400 mt-2">
//                   Redirecting to dashboard...
//                 </p>
//               </div>

//               <div className="flex justify-center">
//                 <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-400"></div>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Footer */}
//         <div className="text-center space-y-2">
//           <p className="text-xl font-semibold text-slate-200 tracking-wide">
//             Simplifying Cloud Billing
//           </p>
//           <p className="text-2xl font-semibold text-slate-200 tracking-wide">
//             All-in-One-Place
//           </p>
//           <br />
//           <p className="text-xs text-slate-400">
//             © 2025 Fractal AI. All rights reserved.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;

import React, { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { Shield, AlertCircle, CheckCircle, ArrowRight } from 'lucide-react';

const LoginPage: React.FC = () => {
  const { login, isAuthenticated, isLoading, user } = useAuth();
  const [loginStep, setLoginStep] = useState<'initial' | 'authenticating' | 'success'>('initial');

  useEffect(() => {
    if (isAuthenticated && user) {
      setLoginStep('success');
    }
  }, [isAuthenticated, user]);

  const handleLogin = async () => {
    try {
      setLoginStep('authenticating');
      await login();
    } catch (error) {
      setLoginStep('initial');
    }
  };

  if (isLoading && loginStep === 'initial') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4"></div>
          <p className="text-white text-lg">Initializing authentication...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1000ms' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '500ms' }}></div>
      </div>

      <div className="max-w-md w-full space-y-8 relative z-10">
        {/* Header */}
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-4 shadow-2xl">
              <Shield className="h-10 w-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">
            Welcome to Fractal Cloud Billing
          </h1>
          <p className="text-lg text-slate-300">
            {loginStep === 'initial' && 'Sign in with your Microsoft account'}
            {loginStep === 'authenticating' && 'Authenticating with Microsoft...'}
            {loginStep === 'success' && 'Welcome back!'}
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8">
          {/* Initial Step */}
          {loginStep === 'initial' && (
            <div className="space-y-6">
              {/* Sign In Button */}
              <button
                onClick={handleLogin}
                disabled={isLoading}
                className="group relative w-full flex justify-center py-4 px-6 border-0 text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                {isLoading ? (
                  <div className="flex items-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                    Signing in...
                  </div>
                ) : (
                  <div className="flex items-center">
                    Sign in with Microsoft
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                )}
              </button>

              <div className="text-center">
                <p className="text-sm text-slate-400">
                  Access restricted to @fractal.ai accounts only
                </p>
              </div>
            </div>
          )}

          {/* Authenticating Step */}
          {loginStep === 'authenticating' && (
            <div className="text-center space-y-6">
              <div className="flex justify-center">
                <div className="bg-blue-500/20 rounded-full p-4">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-400"></div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  Authenticating with Microsoft
                </h3>
                <p className="text-slate-300 mb-4">
                  Please complete the authentication in the popup window
                </p>
                <p className="text-sm text-slate-400">
                  If you don't see a popup, please check your popup blocker settings
                </p>
              </div>
            </div>
          )}

          {/* Success Step */}
          {loginStep === 'success' && (
            <div className="text-center space-y-6">
              <div className="flex justify-center">
                <div className="bg-green-500/20 rounded-full p-4">
                  <CheckCircle className="h-8 w-8 text-green-400" />
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  Authentication Successful!
                </h3>
                <p className="text-slate-300">
                  Welcome back, {user?.name || user?.email}
                </p>
                <p className="text-sm text-slate-400 mt-2">
                  Redirecting to dashboard...
                </p>
              </div>

              <div className="flex justify-center">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-green-400"></div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center space-y-2">
          <p className="text-xl font-semibold text-slate-200 tracking-wide">
            Simplifying Cloud Billing
          </p>
          <p className="text-2xl font-semibold text-slate-200 tracking-wide">
            All-in-One-Place
          </p>
          <br />
          <p className="text-xs text-slate-400">
            © 2025 Fractal AI. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;