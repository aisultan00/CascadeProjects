// client/src/hooks/useAuth.js

import useAuthStore from '../store/auth.store';
import authService from '../services/auth.service';
import toast from 'react-hot-toast';

/**
 * Custom hook for authentication-related actions.
 * Provides a simplified interface to the auth store and service.
 */
const useAuth = () => {
  const { user, accessToken, isAuthenticated, login: loginStore, logout: logoutStore } = useAuthStore();

  const login = async (credentials) => {
    try {
      const data = await authService.login(credentials);
      loginStore(data.data);
      toast.success('Logged in successfully!');
      return data.data;
    } catch (error) {
      const message = error.response?.data?.message || 'Login failed';
      toast.error(message);
      throw new Error(message);
    }
  };

  const register = async (userData) => {
    try {
      const data = await authService.register(userData);
      loginStore(data.data);
      toast.success('Registered successfully!');
      return data.data;
    } catch (error) {
        const message = error.response?.data?.message || 'Registration failed';
        toast.error(message);
        throw new Error(message);
    }
  };

  const logout = () => {
    logoutStore();
    toast.success('Logged out successfully!');
  };

  return { user, accessToken, isAuthenticated, login, register, logout };
};

export default useAuth;
