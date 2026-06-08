import React, { useContext, useState } from 'react';
import './App.css';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { NotificationProvider } from './contexts/NotificationContext';
import Header from './components/Header';
import AuthDemo from './components/AuthDemo';
import ShoppingCartDemo from './components/ShoppingCartDemo';
import PerformanceDemo from './components/PerformanceDemo';
import ProblemDemos from './components/ProblemDemos';
import NotificationDisplay from './components/NotificationDisplay';
import ContextCompositionDemo from './components/ContextCompositionDemo';
import ThemeShowcase from './components/ThemeShowcase';

/**
 * MAIN APP COMPONENT
 * 
 * Demonstrates:
 * - Provider composition pattern
 * - Clean provider organization
 * - Multiple context integration
 */

// Compose all providers into one component for cleaner code
const AppProviders = ({ children }) => {
  return (
    <ThemeProvider>
      <NotificationProvider>
        <AuthProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </AuthProvider>
      </NotificationProvider>
    </ThemeProvider>
  );
};

const ThemeNotificationProvider = ({ children }) => {
  return (
    <ThemeProvider>
      <NotificationProvider>
            {children}
      </NotificationProvider>
    </ThemeProvider>
  );
};


// Main app content that uses contexts
const AppContent = () => {
  const { theme, setTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className={`App ${theme}`}>
      <Header />
      <NotificationDisplay />
      
      <div className="container">
        {/* Navigation Tabs */}
        <div className="nav-tabs">
          <div 
            className={`nav-tab ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            {'\u{1F4CB}'} Overview
          </div>
          <div 
            className={`nav-tab ${activeTab === 'examples' ? 'active' : ''}`}
            onClick={() => setActiveTab('examples')}
          >
            {'\u{1F3AF}'} Examples
          </div>
          <div 
            className={`nav-tab ${activeTab === 'performance' ? 'active' : ''}`}
            onClick={() => setActiveTab('performance')}
          >
            {'\u{26A1}'} Performance
          </div>
          <div 
            className={`nav-tab ${activeTab === 'problems' ? 'active' : ''}`}
            onClick={() => setActiveTab('problems')}
          >
            {'\u{26A0}\uFE0F'} Problems & Solutions
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div>
            <div className="section-header">
              <h2 className="section-title">Welcome to React Context Demo</h2>
            </div>
            
            <div className="card">
              <h3>?? What is Context?</h3>
              <p style={{ lineHeight: '1.6', marginTop: '10px' }}>
                Context provides a way to pass data through the component tree without having to 
                pass props down manually at every level. It's designed to share data that can be 
                considered "global" for a tree of React components.
              </p>
            </div>

            <div className="card">
              <h3>?? When to Use Context</h3>
              <div className="info-box success" style={{ marginTop: '10px' }}>
                <strong>? Good Use Cases:</strong>
                <ul style={{ marginLeft: '20px', marginTop: '5px' }}>
                  <li>Theme (light/dark mode)</li>
                  <li>User authentication state</li>
                  <li>Preferred language</li>
                  <li>Shopping cart data</li>
                  <li>Notification system</li>
                  <li>Any data needed by many components at different nesting levels</li>
                </ul>
              </div>
              <div className="info-box warning" style={{ marginTop: '10px' }}>
                <strong>?? When NOT to Use:</strong>
                <ul style={{ marginLeft: '20px', marginTop: '5px' }}>
                  <li>Component-specific state (use useState instead)</li>
                  <li>Frequently changing values (performance concerns)</li>
                  <li>When props would be simpler (avoid over-engineering)</li>
                  <li>Very large scale state (consider Redux, MobX, or Zustand)</li>
                </ul>
              </div>
            </div>

            <div className="card">
              <h3>{'\u{1F527}'} Core Concepts</h3>
              <div style={{ display: 'grid', gap: '15px', marginTop: '15px' }}>
                <div style={{ padding: '15px', backgroundColor: 'rgba(33, 150, 243, 0.1)', borderRadius: '4px' }}>
                  <h4>1?? createContext()</h4>
                  <p style={{ fontSize: '14px', marginTop: '5px' }}>
                    Creates a Context object. Components subscribing to this context will read 
                    the current value from the closest matching Provider above them.
                  </p>
                </div>
                <div style={{ padding: '15px', backgroundColor: 'rgba(76, 175, 80, 0.1)', borderRadius: '4px' }}>
                  <h4>2?? Provider</h4>
                  <p style={{ fontSize: '14px', marginTop: '5px' }}>
                    Every Context object comes with a Provider component that allows consuming 
                    components to subscribe to context changes.
                  </p>
                </div>
                <div style={{ padding: '15px', backgroundColor: 'rgba(255, 152, 0, 0.1)', borderRadius: '4px' }}>
                  <h4>3{'\uFE0F\u20E3'} useContext()</h4>
                  <p style={{ fontSize: '14px', marginTop: '5px' }}>
                    A Hook that lets you read context and subscribe to its changes. It returns 
                    the current context value from the nearest Provider.
                  </p>
                </div>
              </div>
            </div>

            <div className="card">
              <h3>?? Project Structure</h3>
              <div className="code-block">
{`src/
??? contexts/           # Context definitions
?   ??? ThemeContext.jsx        # Theme management
?   ??? AuthContext.jsx         # Authentication
?   ??? CartContext.jsx         # Shopping cart (useReducer)
?   ??? NotificationContext.jsx # Notifications
??? components/         # Demo components
?   ??? Header.jsx             # Multi-context usage
?   ??? AuthDemo.jsx           # Auth examples
?   ??? ShoppingCartDemo.jsx   # Reducer pattern
?   ??? PerformanceDemo.jsx    # Optimization
?   ??? ProblemDemos.jsx       # Common issues
?   ??? ...
??? App.js             # Provider composition`}
              </div>
            </div>

            <div className="card">
              <h3>?? What You'll Learn</h3>
              <ul style={{ lineHeight: '1.8', marginLeft: '20px' }}>
                <li>? How to create and use Context</li>
                <li>? Provider pattern and composition</li>
                <li>? Performance optimization (useMemo, useCallback)</li>
                <li>? Using useReducer with Context</li>
                <li>? Common problems and their solutions</li>
                <li>? When to split contexts</li>
                <li>? Context composition patterns</li>
                <li>? Best practices and safety measures</li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'examples' && (
          <div>
            <div className="section-header">
              <h2 className="section-title">Context Examples</h2>
            </div>
            
            <div className="demo-grid">
              <ThemeShowcase />
              <AuthDemo />
            </div>
            
            <div className="demo-grid">
              <ShoppingCartDemo />
              <ContextCompositionDemo />
            </div>
          </div>
        )}

        {activeTab === 'performance' && (
          <div>
            <div className="section-header">
              <h2 className="section-title">Performance Optimization</h2>
            </div>
            <PerformanceDemo />
          </div>
        )}

        {activeTab === 'problems' && (
          <div>
            <div className="section-header">
              <h2 className="section-title">Common Problems & Solutions</h2>
            </div>
            <ProblemDemos />
          </div>
        )}

        {/* Footer */}
        <div style={{ 
          marginTop: '40px', 
          paddingTop: '20px', 
          borderTop: '2px solid rgba(0,0,0,0.1)',
          textAlign: 'center',
          opacity: 0.7
        }}>
          <p>Built with ?? React Context API</p>
          <p style={{ fontSize: '14px', marginTop: '5px' }}>
            Explore the code to see implementation details and best practices!
          </p>
        </div>
      </div>
    </div>
  );
};

// Main App with all providers
function App() {
  return (
    <AppProviders>
      <AppContent />
    </AppProviders>
  );
}

export default App;

/**
 * KEY TAKEAWAYS:
 * 
 * 1. PROVIDER COMPOSITION
 *    - Organize providers in a single component
 *    - Order matters: inner providers can use outer ones
 *    - Keep provider logic separate from UI
 * 
 * 2. SEPARATION OF CONCERNS
 *    - Each context has one responsibility
 *    - Contexts are independent and reusable
 *    - Components can use multiple contexts
 * 
 * 3. SCALABILITY
 *    - Easy to add new contexts
 *    - Easy to remove or modify existing ones
 *    - Clear structure and organization
 * 
 * 4. MAINTAINABILITY
 *    - All context definitions in one folder
 *    - Consistent patterns across contexts
 *    - Well-documented with comments
 */
