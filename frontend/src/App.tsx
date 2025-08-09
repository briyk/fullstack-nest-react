import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryProvider } from './providers/QueryProvider';
import { AuthProvider } from './contexts/AuthContext';
import SignUpForm from './components/SignUpForm';
import SignInForm from './components/SignInForm';
import Dashboard from './components/Dashboard';
import { GuardRoute } from './components/GuardRoute';

const AppRoutes: React.FC = () => {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Public routes - redirect to dashboard if already authenticated */}
          <Route
            path="/signup"
            element={
              <GuardRoute type="public">
                <SignUpForm />
              </GuardRoute>
            }
          />
          <Route
            path="/signin"
            element={
              <GuardRoute type="public">
                <SignInForm />
              </GuardRoute>
            }
          />

          {/* Protected routes - redirect to signin if not authenticated */}
          <Route
            path="/dashboard"
            element={
              <GuardRoute type="protected">
                <Dashboard />
              </GuardRoute>
            }
          />

          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>
    </Router>
  );
};

const App: React.FC = () => {
  return (
    <QueryProvider>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </QueryProvider>
  );
};

export default App;
