import React, { createContext, useContext, useState } from 'react';

/**
 * COMMON PROBLEMS AND SOLUTIONS
 * 
 * This component demonstrates common mistakes when using Context
 * and how to fix them
 */

// Problem 1: Missing Provider
const MissingProviderContext = createContext();

const ComponentWithMissingProvider = () => {
  try {
    const value = useContext(MissingProviderContext);
    return <div>This will show default/undefined: {JSON.stringify(value)}</div>;
  } catch (error) {
    return <div className="error-boundary">Error: {error.message}</div>;
  }
};

// Solution: Custom hook with error checking
const SafeContext = createContext(null);

const useSafeContext = () => {
  const context = useContext(SafeContext);
  if (!context) {
    throw new Error('useSafeContext must be used within SafeProvider');
  }
  return context;
};

// Problem 2: Context value not memoized
const UnoptimizedContext = createContext();

const UnoptimizedProvider = ({ children }) => {
  const [count, setCount] = useState(0);
  
  // ? PROBLEM: New object created every render
  return (
    <UnoptimizedContext.Provider value={{ count, setCount }}>
      {children}
    </UnoptimizedContext.Provider>
  );
};

// Problem 3: Too much data in one context
const GodContext = createContext();

const GodProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('light');
  const [cart, setCart] = useState([]);
  const [notifications, setNotifications] = useState([]);
  // ... many more states
  
  // ? PROBLEM: Any update causes ALL consumers to re-render
  return (
    <GodContext.Provider value={{ 
      user, setUser, 
      theme, setTheme, 
      cart, setCart,
      notifications, setNotifications 
    }}>
      {children}
    </GodContext.Provider>
  );
};

const ProblemDemos = () => {
  return (
    <div className="card">
      <h3>?? Common Problems & Solutions</h3>
      
      {/* Problem 1 */}
      <div style={{ marginTop: '20px' }}>
        <h4>Problem 1: Missing Provider</h4>
        <div className="code-block">
{`// ? Component uses context without Provider
<ComponentWithContext /> // undefined or error

// ? Solution: Wrap with Provider
<MyProvider>
  <ComponentWithContext />
</MyProvider>

// ? Better: Custom hook with check
const useMyContext = () => {
  const context = useContext(MyContext);
  if (!context) {
    throw new Error('Must be used within Provider');
  }
  return context;
};`}
        </div>
        <div className="info-box warning" style={{ marginTop: '10px' }}>
          <strong>Warning:</strong> Always check if context exists in custom hooks to provide helpful error messages.
        </div>
      </div>

      {/* Problem 2 */}
      <div style={{ marginTop: '20px' }}>
        <h4>Problem 2: Value Object Not Memoized</h4>
        <div className="code-block">
{`// ? BAD: New object every render
<Context.Provider value={{ state, setState }}>
  {children}
</Context.Provider>

// ? GOOD: Memoized value
const value = useMemo(
  () => ({ state, setState }),
  [state]
);
<Context.Provider value={value}>
  {children}
</Context.Provider>`}
        </div>
        <div className="info-box error" style={{ marginTop: '10px' }}>
          <strong>Impact:</strong> Without memoization, ALL context consumers re-render on EVERY provider render, even if values didn't change.
        </div>
      </div>

      {/* Problem 3 */}
      <div style={{ marginTop: '20px' }}>
        <h4>Problem 3: Too Much Data in One Context</h4>
        <div className="code-block">
{`// ? BAD: "God Context" with everything
const AppContext = createContext();
<AppContext.Provider value={{
  user, setUser,
  theme, setTheme,
  cart, setCart,
  // ... 20 more things
}}>

// ? GOOD: Split into focused contexts
<AuthProvider>
  <ThemeProvider>
    <CartProvider>
      <App />
    </CartProvider>
  </ThemeProvider>
</AuthProvider>`}
        </div>
        <div className="info-box warning" style={{ marginTop: '10px' }}>
          <strong>Principle:</strong> Split contexts based on update frequency and dependencies. Components should only subscribe to data they actually need.
        </div>
      </div>

      {/* Problem 4 */}
      <div style={{ marginTop: '20px' }}>
        <h4>Problem 4: Inline Functions in Context Value</h4>
        <div className="code-block">
{`// ? BAD: Inline function
const value = {
  count,
  increment: () => setCount(c => c + 1)
};

// ? GOOD: useCallback
const increment = useCallback(() => {
  setCount(c => c + 1);
}, []);

const value = useMemo(
  () => ({ count, increment }),
  [count, increment]
);`}
        </div>
      </div>

      {/* Problem 5 */}
      <div style={{ marginTop: '20px' }}>
        <h4>Problem 5: Provider Hell (Too Many Nested Providers)</h4>
        <div className="code-block">
{`// ? BAD: Deeply nested providers
<Provider1>
  <Provider2>
    <Provider3>
      <Provider4>
        <Provider5>
          <App />
        </Provider5>
      </Provider4>
    </Provider3>
  </Provider2>
</Provider1>

// ? GOOD: Compose providers
const AppProviders = ({ children }) => (
  <Provider1>
    <Provider2>
      <Provider3>
        {children}
      </Provider3>
    </Provider2>
  </Provider1>
);

<AppProviders>
  <App />
</AppProviders>`}
        </div>
      </div>

      {/* Problem 6 */}
      <div style={{ marginTop: '20px' }}>
        <h4>Problem 6: Circular Dependencies</h4>
        <div className="code-block">
{`// ? BAD: Context A needs Context B, B needs A
const useA = () => {
  const b = useB(); // Circular!
  return {...};
};

// ? GOOD: Lift shared logic up or use composition
const SharedProvider = ({ children }) => {
  const [sharedState] = useState();
  return (
    <ContextA.Provider value={{sharedState}}>
      <ContextB.Provider value={{sharedState}}>
        {children}
      </ContextB.Provider>
    </ContextA.Provider>
  );
};`}
        </div>
      </div>

      {/* Best Practices Summary */}
      <div className="info-box success" style={{ marginTop: '20px' }}>
        <strong>? Best Practices Summary:</strong>
        <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
          <li>Always provide default values to createContext</li>
          <li>Create custom hooks that check for provider existence</li>
          <li>Memoize context values with useMemo</li>
          <li>Memoize callback functions with useCallback</li>
          <li>Split contexts based on update frequency</li>
          <li>Keep context values as small as possible</li>
          <li>Consider composition over deep nesting</li>
          <li>Document context dependencies clearly</li>
          <li>Use TypeScript or PropTypes for type safety</li>
          <li>Test context providers in isolation</li>
        </ul>
      </div>

      {/* When NOT to use Context */}
      <div className="info-box warning" style={{ marginTop: '20px' }}>
        <strong>?? When NOT to Use Context:</strong>
        <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
          <li>For frequently updating values (use state management library)</li>
          <li>When props would be simpler (don't over-engineer)</li>
          <li>For component-specific state (use local state)</li>
          <li>When you need fine-grained subscriptions (use specialized libraries)</li>
          <li>For very large scale apps (consider Redux, MobX, or Zustand)</li>
        </ul>
      </div>
    </div>
  );
};

export default ProblemDemos;
