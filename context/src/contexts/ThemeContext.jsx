import React, { createContext, useState, useContext, useMemo, useCallback } from 'react';

/**
 * THEME CONTEXT DEMONSTRATION
 * 
 * This demonstrates:
 * 1. Basic Context creation with createContext
 * 2. Provider pattern with state management
 * 3. Performance optimization using useMemo and useCallback
 * 4. Custom hook for consuming context
 * 
 * SAFETY MEASURES:
 * - Default value provided to createContext
 * - Custom hook throws error if used outside Provider
 * - Memoized context value to prevent unnecessary re-renders
 */

// Create context with default value (used when no Provider is present)
const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
  setTheme: () => {}
});

// Custom hook for consuming theme context
// SAFETY: Throws error if used outside Provider
export const useTheme = () => {
  const context = useContext(ThemeContext);
  
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  
  return context;
};

// Theme Provider Component
export const ThemeProvider = ({ children }) => {
  const [theme, setThemeState] = useState('light');
  const [renderCount, setRenderCount] = useState(0);

  // Track renders for demonstration purposes
  React.useEffect(() => {
    setRenderCount(prev => prev + 1);
  });

  // OPTIMIZATION: useCallback prevents function recreation on every render
  const toggleTheme = useCallback(() => {
    setThemeState(prevTheme => {
      const themes = ['light', 'dark', 'neon'];
      const currentIndex = themes.indexOf(prevTheme);
      const nextIndex = (currentIndex + 1) % themes.length;
      return themes[nextIndex];
    });
  }, []);

  const setTheme = useCallback((newTheme) => {
    if (['light', 'dark', 'neon'].includes(newTheme)) {
      setThemeState(newTheme);
    } else {
      console.warn(`Invalid theme: ${newTheme}. Using 'light' instead.`);
      setThemeState('light');
    }
  }, []);

  // OPTIMIZATION: useMemo prevents object recreation on every render
  // Without this, every component consuming this context would re-render
  // even if the actual values haven't changed
  const contextValue = useMemo(() => ({
    theme,
    toggleTheme,
    setTheme,
    renderCount // For demonstration purposes
  }), [theme, toggleTheme, setTheme, renderCount]);

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

// Export context for advanced usage (not recommended for normal consumption)
export default ThemeContext;

/**
 * COMMON PROBLEMS AND SOLUTIONS:
 * 
 * PROBLEM 1: Creating new object/array in value prop
 * ? BAD: value={{ theme, toggleTheme }}
 * This creates a new object on every render, causing all consumers to re-render
 * 
 * ? GOOD: Use useMemo to memoize the value object
 * 
 * PROBLEM 2: Using context without Provider
 * ? BAD: Components crash or behave unexpectedly
 * ? GOOD: Check if context exists in custom hook and throw helpful error
 * 
 * PROBLEM 3: Inline function definitions
 * ? BAD: toggleTheme: () => setTheme(...)
 * Creates new function reference on every render
 * ? GOOD: Use useCallback to memoize functions
 * 
 * PROBLEM 4: No default value
 * ? BAD: createContext()
 * ? GOOD: createContext(defaultValue) - provides fallback and better TypeScript support
 */
