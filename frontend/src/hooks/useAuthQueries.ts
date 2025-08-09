import { useMutation, useQuery } from '@tanstack/react-query';
import { apiService } from '../services/api';
import type { SignUpData, SignInData } from '../types/auth';
import { useAuth } from '../contexts/AuthContext';

// Query keys
export const authKeys = {
  all: ['auth'] as const,
  profile: () => [...authKeys.all, 'profile'] as const,
  user: () => [...authKeys.all, 'user'] as const,
};

// Hook for fetching user profile
export const useProfile = () => {
  const { isAuthenticated, logout } = useAuth();

  return useQuery({
    queryKey: authKeys.profile(),
    queryFn: () => apiService.getProfile(),
    enabled: isAuthenticated,
    retry: (failureCount, error: any) => {
      if (error?.response?.status === 401) {
        logout();
        return false;
      }
      return failureCount < 3;
    },
  });
};

// Hook for sign up mutation
export const useSignUp = () => {
  const { login } = useAuth();

  return useMutation({
    mutationFn: (data: SignUpData) => apiService.signUp(data),
    onSuccess: (data) => {
      login(data.user, data.token);
    },
  });
};

// Hook for sign in mutation
export const useSignIn = () => {
  const { login } = useAuth();

  return useMutation({
    mutationFn: (data: SignInData) => apiService.signIn(data),
    onSuccess: (data) => {
      login(data.user, data.token);
    },
  });
};
