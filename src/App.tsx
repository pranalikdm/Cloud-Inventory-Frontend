
// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { Layout } from "./components/layout/Layout";

// // Pages
// import Dashboard from "./pages/Dashboard";
// import Resources from "./pages/Resources";
// import VMs from "./pages/VMs";
// import Network from "./pages/Network";
// import Settings from "./pages/Settings";
// import NotFound from "./pages/NotFound";

// const queryClient = new QueryClient();

// const App = () => (
//   <QueryClientProvider client={queryClient}>
//     <TooltipProvider>
//       <Toaster />
//       <Sonner />
//       <BrowserRouter>
//         <Routes>
//           <Route element={<Layout />}>
//             <Route path="/" element={<Dashboard />} />
//             <Route path="/resources" element={<Resources />} />
//             <Route path="/vms" element={<VMs />} />
//             <Route path="/network" element={<Network />} />
//             <Route path="/settings" element={<Settings />} />
//           </Route>
//           <Route path="*" element={<NotFound />} />
//         </Routes>
//       </BrowserRouter>
//     </TooltipProvider>
//   </QueryClientProvider>
// );

// export default App;


// import { useState, useEffect } from "react";
// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import { Layout } from "./components/layout/Layout";
// import LoginPage from "./components/auth/Loginpage"; // Import the new LoginPage component

// // Pages
// import Dashboard from "./pages/Dashboard";
// import Resources from "./pages/Resources";
// import VMs from "./pages/VMs";
// import Network from "./pages/Network";
// import Settings from "./pages/Settings";
// import NotFound from "./pages/NotFound";

// const queryClient = new QueryClient();

// // Protected Route Component
// const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
//   const isAuthenticated = sessionStorage.getItem('isAuthenticated') === 'true';
  
//   if (!isAuthenticated) {
//     return <Navigate to="/login" replace />;
//   }
  
//   return <>{children}</>;
// };

// // Main App Component
// const App = () => {
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [isLoading, setIsLoading] = useState(true);

//   // Check authentication status on app load
//   useEffect(() => {
//     const authStatus = sessionStorage.getItem('isAuthenticated');
//     const userEmail = sessionStorage.getItem('userEmail');
    
//     if (authStatus === 'true' && userEmail && userEmail.endsWith('@fractal.ai')) {
//       setIsAuthenticated(true);
//     }
//     setIsLoading(false);
//   }, []);

//   const handleLogin = (email: string) => {
//     setIsAuthenticated(true);
//   };

//   // Show loading spinner while checking auth status
//   if (isLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4"></div>
//           <p className="text-white text-lg">Loading Fractal...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <QueryClientProvider client={queryClient}>
//       <TooltipProvider>
//         <Toaster />
//         <Sonner />
//         <BrowserRouter>
//           <Routes>
//             {/* Login Route */}
//             <Route 
//               path="/login" 
//               element={
//                 isAuthenticated ? 
//                 <Navigate to="/" replace /> : 
//                 <LoginPage onLogin={handleLogin} />
//               } 
//             />
            
          
//         <Route
//               element={
//                 <ProtectedRoute>
//                   <Layout />
//                 </ProtectedRoute>
//               }
//             >
//               <Route path="/" element={<Dashboard />} />
//               <Route path="/resources" element={<Resources />} />
//               <Route path="/vms" element={<VMs />} />
//               <Route path="/network" element={<Network />} />
//               <Route path="/settings" element={<Settings />} />
//               <Route path="*" element={<NotFound />} />
//             </Route>
//           </Routes>
//         </BrowserRouter>
//       </TooltipProvider>
//     </QueryClientProvider>
//   );
// };

// export default App;



import { useState, useEffect } from "react";
import { MsalProvider } from '@azure/msal-react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import LoginPage from "./components/auth/LoginPage";
import { msalInstance } from "./services/msalConfig";
import { authService } from "./services/authService";

// Pages
import Dashboard from "./pages/Dashboard";
import Resources from "./pages/Resources";
import VMs from "./pages/VMs";
import Network from "./pages/Network";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// User Info Interface
interface UserInfo {
  email: string;
  name: string;
  projectGroups: string[];
  userRole: 'admin' | 'basic';
  employeeCode?: string;
}

// Protected Route Component
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const account = authService.getCurrentAccount();
        if (account) {
          // Verify with backend
          await authService.authenticateWithBackend();
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        setIsAuthenticated(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4"></div>
          <p className="text-white text-lg">Verifying authentication...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

// Main App Component
const App = () => {
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        await msalInstance.initialize();
        
        // Check if user is already logged in
        const account = authService.getCurrentAccount();
        if (account) {
          try {
            const backendUserInfo = await authService.authenticateWithBackend();
            setUserInfo(backendUserInfo);
          } catch (error) {
            console.error('Backend authentication failed:', error);
            // Clear any stale authentication
            await authService.logout();
          }
        }
      } catch (error) {
        console.error('MSAL initialization failed:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const handleLogin = (loginUserInfo: UserInfo) => {
    setUserInfo(loginUserInfo);
  };

  const handleLogout = async () => {
    try {
      await authService.logout();
      setUserInfo(null);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  // Show loading spinner while initializing
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading Fractal...</p>
        </div>
      </div>
    );
  }

  return (
    <MsalProvider instance={msalInstance}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Login Route */}
              <Route 
                path="/login" 
                element={
                  userInfo ? 
                    <Navigate to="/" replace /> : 
                    <LoginPage onLogin={handleLogin} />
                } 
              />
              
              {/* Protected Routes */}
              <Route 
                element={
                  <ProtectedRoute>
                    <Layout userInfo={userInfo} onLogout={handleLogout} />
                  </ProtectedRoute>
                } 
              >
                <Route path="/" element={<Dashboard userInfo={userInfo} />} />
                <Route path="/resources" element={<Resources userInfo={userInfo} />} />
                <Route path="/vms" element={<VMs userInfo={userInfo} />} />
                <Route path="/network" element={<Network userInfo={userInfo} />} />
                <Route path="/settings" element={<Settings userInfo={userInfo} />} />
                <Route path="*" element={<NotFound />} />
              </Route>
              
              {/* Fallback route */}
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </MsalProvider>
  );
};

export default App;