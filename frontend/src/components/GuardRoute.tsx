import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

interface GuardRouteProps {
  children: React.ReactNode;
  type: 'public' | 'protected';
  redirectTo?: string;
}

/**
 * GuardRoute HOC - Handles route protection and public route redirection
 * 
 * @param type - 'public' | 'protected' - Type of route guard
 * @param redirectTo - Optional redirect path (defaults to '/signin' for protected, '/dashboard' for public)
 * 
 * @example
 * ```tsx
 * // Protected route
 * <GuardRoute type="protected">
 *   <Dashboard />
 * </GuardRoute>
 * 
 * // Public route with custom redirect
 * <GuardRoute type="public" redirectTo="/home">
 *   <SignInForm />
 * </GuardRoute>
 * ```
 */
export const GuardRoute: React.FC<GuardRouteProps> = ({ 
  children, 
  type, 
  redirectTo 
}) => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (type === 'protected') {
    // If route is protected and user is not authenticated, redirect to signin
    if (!isAuthenticated) {
      const redirectPath = redirectTo || '/signin';
      return <Navigate to={redirectPath} state={{ from: location }} replace />;
    }
    // If authenticated, render the protected component
    return <>{children}</>;
  }

  if (type === 'public') {
    // If route is public and user is authenticated, redirect to dashboard
    if (isAuthenticated) {
      const redirectPath = redirectTo || '/dashboard';
      return <Navigate to={redirectPath} replace />;
    }
    // If not authenticated, render the public component
    return <>{children}</>;
  }

  // Fallback - render children if no valid type specified
  return <>{children}</>;
};

/**
 * HOC for creating protected route components
 * 
 * @example
 * ```tsx
 * const ProtectedDashboard = withProtectedRoute(Dashboard);
 * 
 * // Usage in routes
 * <Route path="/dashboard" element={<ProtectedDashboard />} />
 * ```
 */
export const withProtectedRoute = <P extends object>(
  Component: React.ComponentType<P>
) => {
  const ProtectedComponent: React.FC<P> = (props) => (
    <GuardRoute type="protected">
      <Component {...props} />
    </GuardRoute>
  );

  ProtectedComponent.displayName = `withProtectedRoute(${Component.displayName || Component.name})`;
  return ProtectedComponent;
};

/**
 * HOC for creating public route components (redirects authenticated users)
 * 
 * @example
 * ```tsx
 * const PublicSignIn = withPublicRoute(SignInForm);
 * 
 * // Usage in routes
 * <Route path="/signin" element={<PublicSignIn />} />
 * ```
 */
export const withPublicRoute = <P extends object>(
  Component: React.ComponentType<P>
) => {
  const PublicComponent: React.FC<P> = (props) => (
    <GuardRoute type="public">
      <Component {...props} />
    </GuardRoute>
  );

  PublicComponent.displayName = `withPublicRoute(${Component.displayName || Component.name})`;
  return PublicComponent;
};

/**
 * HOC for creating conditional route components based on custom logic
 * 
 * @example
 * ```tsx
 * const ConditionalRoute = withConditionalRoute(
 *   Dashboard,
 *   () => hasSpecialPermission(),
 *   '/unauthorized'
 * );
 * ```
 */
export const withConditionalRoute = <P extends object>(
  Component: React.ComponentType<P>,
  condition: () => boolean,
  redirectTo: string = '/signin'
) => {
  const ConditionalComponent: React.FC<P> = (props) => (
    <GuardRoute type={condition() ? 'protected' : 'public'} redirectTo={redirectTo}>
      <Component {...props} />
    </GuardRoute>
  );

  ConditionalComponent.displayName = `withConditionalRoute(${Component.displayName || Component.name})`;
  return ConditionalComponent;
};
