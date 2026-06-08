import React, { createContext, useState, useContext, useMemo, useCallback, useEffect } from 'react';

/**
 * AUTH CONTEXT DEMONSTRATION
 * 
 * This demonstrates:
 * 1. Complex state management in context
 * 2. Async operations in context
 * 3. localStorage integration
 * 4. Loading and error states
 * 
 * SAFETY MEASURES:
 * - Error handling for async operations
 * - Loading states to prevent race conditions
 * - Validation before state updates
 * - Persistent storage with error handling
 */

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Initialize auth state from localStorage
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Failed to load user from localStorage:', error);
      setError('Failed to restore session');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // SAFETY: Validate user data before setting
  const validateUser = (userData) => {
    if (!userData || typeof userData !== 'object') {
      throw new Error('Invalid user data');
    }
    if (!userData.email || !userData.name) {
      throw new Error('User must have email and name');
    }
    return true;
  };

  // Simulate async login
  const login = useCallback(async (email, password) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (!email || !password) {
        throw new Error('Email and password are required');
      }

      const userData = {
        id: Date.now(),
        email,
        name: email.split('@')[0],
        role: email.includes('admin') ? 'admin' : 'user',
        loginTime: new Date().toISOString()
      };

      validateUser(userData);
      
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      
      return { success: true, user: userData };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setError(null);
    localStorage.removeItem('user');
  }, []);

  // Update user profile
  const updateProfile = useCallback((updates) => {
    setUser(prevUser => {
      if (!prevUser) return null;
      
      const updatedUser = { ...prevUser, ...updates };
      
      try {
        validateUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
        return updatedUser;
      } catch (error) {
        setError(error.message);
        return prevUser;
      }
    });
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // OPTIMIZATION: Memoize context value
  const contextValue = useMemo(() => ({
    user,
    isLoading,
    error,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    login,
    logout,
    updateProfile,
    clearError
  }), [user, isLoading, error, login, logout, updateProfile, clearError]);

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

/**
 * COMMON PROBLEMS AND SOLUTIONS:
 * 
 * PROBLEM 1: Race conditions with async operations
 * ? BAD: Not handling loading states properly
 * ? GOOD: Use loading state and disable actions during async operations
 * 
 * PROBLEM 2: Stale state in async callbacks
 * ? BAD: Using state directly in async functions
 * ? GOOD: Use functional updates with setState
 * 
 * PROBLEM 3: No error handling
 * ? BAD: Letting errors crash the app
 * ? GOOD: Try-catch blocks and error state
 * 
 * PROBLEM 4: No data validation
 * ? BAD: Setting state with any data received
 * ? GOOD: Validate data before updating state
 * 
 * PROBLEM 5: localStorage errors
 * ? BAD: Not handling quota exceeded or parsing errors
 * ? GOOD: Wrap localStorage operations in try-catch
 */
