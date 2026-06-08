import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

/**
 * HEADER COMPONENT
 * 
 * Demonstrates:
 * - Consuming multiple contexts
 * - Conditional rendering based on context
 * - Context-driven styling
 */

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout, isAuthenticated } = useAuth();
  const { itemCount } = useCart();

  return (
    <header className="app-header">
      <div className="header-content">
        <div>
          <h1 className="header-title">?? React Context Demo</h1>
          <p style={{ fontSize: '14px', opacity: 0.8, marginTop: '5px' }}>
            Comprehensive demonstration of Context API patterns
          </p>
        </div>

        <div className="header-controls">
          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme}
            style={{
              backgroundColor: theme === 'light' ? '#2196F3' : 
                              theme === 'dark' ? '#424242' : 
                              'rgba(255,255,255,0.3)',
              color: 'white',
              padding: '8px 16px',
              fontWeight: 'bold'
            }}
          >
            {'\u{1F3A8}'} Theme: {theme.toUpperCase()}
          </button>

          {/* Cart Badge */}
          <div style={{ position: 'relative' }}>
            <button style={{ 
              backgroundColor: '#4CAF50', 
              color: 'white',
              padding: '8px 16px',
              fontWeight: 'bold'
            }}>
              {'\u{1F6D2}'} Cart
            </button>
            {itemCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-8px',
                right: '-8px',
                backgroundColor: '#f44336',
                color: 'white',
                borderRadius: '50%',
                width: '24px',
                height: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: 'bold',
                border: '2px solid white'
              }}>
                {itemCount}
              </span>
            )}
          </div>

          {/* Auth Status */}
          {isAuthenticated ? (
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <span style={{ fontSize: '14px' }}>
                ?? {user.name} {user.role === 'admin' && '??'}
              </span>
              <button 
                onClick={logout}
                style={{ 
                  backgroundColor: '#f44336', 
                  color: 'white',
                  padding: '8px 16px'
                }}
              >
                Logout
              </button>
            </div>
          ) : (
            <span style={{ fontSize: '14px', opacity: 0.8 }}>
              Not logged in
            </span>
          )}
        </div>
      </div>
    </header>
  );
};

// OPTIMIZATION: React.memo prevents re-render if props haven't changed
// However, since this component uses contexts, it will still re-render
// when any of those context values change
export default React.memo(Header);

/**
 * PERFORMANCE CONSIDERATION:
 * 
 * This component subscribes to 3 different contexts:
 * - ThemeContext
 * - AuthContext  
 * - CartContext
 * 
 * It will re-render whenever ANY of these contexts change.
 * This is usually fine for a Header component since it needs to stay updated.
 * 
 * For components that only need specific values, consider:
 * 1. Splitting contexts into smaller pieces
 * 2. Using context selectors (from libraries like use-context-selector)
 * 3. Moving components down the tree and passing props
 */
