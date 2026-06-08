import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

/**
 * THEME SHOWCASE
 * 
 * Demonstrates how context affects styling across components
 */

const ThemeShowcase = () => {
  const { theme, setTheme, renderCount } = useTheme();

  return (
    <div className="card">
      <h3>?? Theme Context Demo</h3>
      <p style={{ opacity: 0.8, marginBottom: '15px' }}>
        Change themes to see context propagate to entire app
      </p>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '15px' }}>
        <button
          onClick={() => setTheme('light')}
          style={{
            backgroundColor: theme === 'light' ? '#2196F3' : '#e0e0e0',
            color: theme === 'light' ? 'white' : '#333',
            padding: '10px 20px',
            border: theme === 'light' ? '2px solid #1976D2' : 'none'
          }}
        >
          ?? Light
        </button>
        <button
          onClick={() => setTheme('dark')}
          style={{
            backgroundColor: theme === 'dark' ? '#2196F3' : '#424242',
            color: 'white',
            padding: '10px 20px',
            border: theme === 'dark' ? '2px solid #1976D2' : 'none'
          }}
        >
          ?? Dark
        </button>
        <button
          onClick={() => setTheme('neon')}
          style={{
            background: theme === 'neon' 
              ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
              : 'linear-gradient(135deg, #a8b5f5 0%, #b8a5d4 100%)',
            color: 'white',
            padding: '10px 20px',
            border: theme === 'neon' ? '2px solid white' : 'none'
          }}
        >
          ? Neon
        </button>
      </div>

      <div style={{
        padding: '15px',
        backgroundColor: 'rgba(0,0,0,0.05)',
        borderRadius: '4px',
        marginBottom: '15px'
      }}>
        <p><strong>Current Theme:</strong> {theme}</p>
        <p><strong>Provider Renders:</strong> {renderCount}</p>
        <p style={{ fontSize: '13px', opacity: 0.8, marginTop: '10px' }}>
          Notice how the entire app's colors change instantly! This demonstrates
          how context provides a centralized way to manage global state.
        </p>
      </div>

      <div className="info-box info" style={{ fontSize: '13px' }}>
        <strong>?? Key Concepts:</strong>
        <ul style={{ marginLeft: '20px', marginTop: '5px' }}>
          <li>Single source of truth for theme</li>
          <li>All components get updates automatically</li>
          <li>No prop drilling through component tree</li>
          <li>Theme persists across all parts of the app</li>
          <li>Clean separation of concerns</li>
        </ul>
      </div>

      <div className="code-block" style={{ marginTop: '15px' }}>
{`// In any component, access theme instantly:
const { theme, setTheme } = useTheme();

// Apply theme-based styling:
<div className={theme}>
  <button onClick={() => setTheme('dark')}>
    Switch Theme
  </button>
</div>

// No props needed! Context provides global access.`}
      </div>
    </div>
  );
};

export default ThemeShowcase;
