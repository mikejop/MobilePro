
import React, { useState, useEffect } from 'react';
import LoginScreen from './components/LoginScreen';
import Dashboard from './components/Dashboard';

const App: React.FC = () => {
  // Login logic disabled by request. Authenticated by default.
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [isInitializing, setIsInitializing] = useState<boolean>(true);

  useEffect(() => {
    // Check local storage on mount (Legacy check, kept but not blocking)
    const storedAuth = localStorage.getItem('filmmaker_auth');
    if (storedAuth) {
      setIsAuthenticated(true);
    }
    setIsInitializing(false);
  }, []);

  const handleLoginSuccess = (code: string) => {
    localStorage.setItem('filmmaker_auth', code);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('filmmaker_auth');
    setIsAuthenticated(false);
  };

  if (isInitializing) {
    return (
      <div className="min-h-screen w-full bg-slate-950 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <>
      {isAuthenticated ? (
        <Dashboard onLogout={handleLogout} />
      ) : (
        <LoginScreen onLoginSuccess={handleLoginSuccess} />
      )}
    </>
  );
};

export default App;
