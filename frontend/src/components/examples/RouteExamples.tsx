import React from 'react';
import { GuardRoute, withProtectedRoute, withPublicRoute, withConditionalRoute } from '../GuardRoute';
import Dashboard from '../Dashboard';
import SignInForm from '../SignInForm';
import SignUpForm from '../SignUpForm';

// Example 1: Using GuardRoute directly
export const Example1: React.FC = () => {
  return (
    <div>
      {/* Protected route */}
      <GuardRoute type="protected">
        <Dashboard />
      </GuardRoute>

      {/* Public route */}
      <GuardRoute type="public">
        <SignInForm />
      </GuardRoute>

      {/* Public route with custom redirect */}
      <GuardRoute type="public" redirectTo="/home">
        <SignUpForm />
      </GuardRoute>
    </div>
  );
};

// Example 2: Using HOC withProtectedRoute
export const ProtectedDashboardExample = withProtectedRoute(Dashboard);

// Example 3: Using HOC withPublicRoute
export const PublicSignInExample = withPublicRoute(SignInForm);
export const PublicSignUpExample = withPublicRoute(SignUpForm);

// Example 4: Using HOC withConditionalRoute
const hasSpecialPermission = () => {
  // Custom logic to check if user has special permission
  return localStorage.getItem('specialPermission') === 'true';
};

export const ConditionalDashboardExample = withConditionalRoute(
  Dashboard,
  hasSpecialPermission,
  '/unauthorized'
);

// Example 5: Complex conditional route
const hasAdminRole = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  return user.role === 'admin';
};

export const AdminDashboardExample = withConditionalRoute(
  Dashboard,
  hasAdminRole,
  '/access-denied'
);
