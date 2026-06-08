# React Context API - Provider Pattern Demo ??

A comprehensive demonstration of React's Context API and Provider pattern, including best practices, common problems, and their solutions.

## ?? Overview

This project is an **educational resource** that demonstrates:

- ? How to create and use React Context
- ? Provider pattern implementation
- ? Performance optimization techniques
- ? Common pitfalls and how to avoid them
- ? Multiple context management
- ? Real-world use cases

## ?? Features

### 1. **Theme Context** ??
- Global theme management (Light/Dark/Neon)
- Demonstrates basic context usage
- Shows useMemo and useCallback optimization

### 2. **Authentication Context** ??
- User login/logout functionality
- Async operations with loading states
- Error handling and validation
- LocalStorage integration

### 3. **Shopping Cart Context** ??
- Complex state management with useReducer
- Multiple action types
- Derived state (computed values)
- Demonstrates reducer pattern advantages

### 4. **Notification Context** ??
- UI state management
- Auto-dismissing notifications
- Queue management
- Cross-context communication

### 5. **Performance Demonstrations** ?
- Shows render optimization problems
- useMemo and useCallback usage
- Context splitting strategies
- React.memo patterns

### 6. **Problem Showcases** ??
- Missing Provider errors
- Unmemoized context values
- "God Context" anti-pattern
- Provider hell solutions
- Circular dependencies

## ??? Project Structure

```
src/
??? contexts/                   # Context definitions
?   ??? ThemeContext.jsx       # Theme management (basic)
?   ??? AuthContext.jsx        # Authentication (async + localStorage)
?   ??? CartContext.jsx        # Shopping cart (useReducer pattern)
?   ??? NotificationContext.jsx # Notifications (UI state)
?
??? components/                 # Demo components
?   ??? Header.jsx             # Multi-context consumer
?   ??? AuthDemo.jsx           # Auth functionality demo
?   ??? ShoppingCartDemo.jsx   # Cart with reducer
?   ??? PerformanceDemo.jsx    # Performance comparisons
?   ??? ProblemDemos.jsx       # Common problems
?   ??? NotificationDisplay.jsx # Toast notifications
?   ??? ContextCompositionDemo.jsx # Composition patterns
?   ??? ThemeShowcase.jsx      # Theme switching
?
??? App.js                     # Provider composition
??? App.css                    # Theme-aware styling
??? index.js                   # App entry point
```

## ?? Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at `http://localhost:5173` (Vite default port)

### Building for Production

```bash
npm run build
```

## ?? Key Concepts Covered

### 1. Context Creation
```javascript
// Create context with default value
const MyContext = createContext(defaultValue);

// Custom hook for safety
export const useMyContext = () => {
  const context = useContext(MyContext);
  if (!context) {
    throw new Error('useMyContext must be used within MyProvider');
  }
  return context;
};
```

### 2. Provider Pattern
```javascript
export const MyProvider = ({ children }) => {
  const [state, setState] = useState(initialState);
  
  // Memoize context value
  const value = useMemo(() => ({
    state,
    setState
  }), [state]);
  
  return (
    <MyContext.Provider value={value}>
      {children}
    </MyContext.Provider>
  );
};
```

### 3. Performance Optimization
```javascript
// ? BAD: Creates new object every render
<Context.Provider value={{ state, setState }}>

// ? GOOD: Memoized value
const value = useMemo(() => ({ state, setState }), [state]);
<Context.Provider value={value}>
```

### 4. Context Splitting
```javascript
// ? BEST: Split independent contexts
<CountContext.Provider value={countValue}>
  <TextContext.Provider value={textValue}>
    {children}
  </TextContext.Provider>
</CountContext.Provider>
```

## ?? Common Problems & Solutions

### Problem 1: Missing Provider
**Issue**: Using context without wrapping component in Provider
```javascript
// ? BAD
<ComponentUsingContext />

// ? GOOD
<MyProvider>
  <ComponentUsingContext />
</MyProvider>
```

### Problem 2: Unmemoized Context Value
**Issue**: Creating new object reference on every render
```javascript
// ? BAD: All consumers re-render unnecessarily
<Context.Provider value={{ state, setState }}>

// ? GOOD: Memoized value
const value = useMemo(() => ({ state, setState }), [state]);
<Context.Provider value={value}>
```

### Problem 3: Too Much Data in One Context
**Issue**: Unrelated state in single context causes unnecessary re-renders
```javascript
// ? BAD: "God Context"
const AppContext = { user, theme, cart, notifications, ... }

// ? GOOD: Split contexts
<AuthProvider>
  <ThemeProvider>
    <CartProvider>
      <App />
    </CartProvider>
  </ThemeProvider>
</AuthProvider>
```

### Problem 4: Provider Hell
**Issue**: Too many nested providers
```javascript
// ? BAD: Deeply nested
<Provider1>
  <Provider2>
    <Provider3>
      <App />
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
```

## ?? Best Practices

1. **Always provide default values** to createContext
2. **Create custom hooks** that check for provider existence
3. **Memoize context values** with useMemo
4. **Memoize callback functions** with useCallback
5. **Split contexts** based on update frequency
6. **Keep context values small** and focused
7. **Document context dependencies** clearly
8. **Use TypeScript** or PropTypes for type safety
9. **Test providers in isolation**
10. **Consider composition** over deep nesting

## ??? Safety Measures

### 1. Error Handling
```javascript
const useMyContext = () => {
  const context = useContext(MyContext);
  if (!context) {
    throw new Error('Must be used within Provider');
  }
  return context;
};
```

### 2. Data Validation
```javascript
const validateUser = (userData) => {
  if (!userData?.email || !userData?.name) {
    throw new Error('Invalid user data');
  }
  return true;
};
```

### 3. Loading States
```javascript
const [isLoading, setIsLoading] = useState(false);
// Handle loading state before async operations
```

### 4. Error States
```javascript
const [error, setError] = useState(null);
try {
  // operation
} catch (err) {
  setError(err.message);
}
```

## ?? When to Use Context

### ? Good Use Cases:
- Theme/appearance preferences
- User authentication state
- Language/localization
- Shopping cart
- Notification system
- Modal/dialog state
- Data needed by many components

### ? Avoid Context For:
- Frequently changing values (use state management library)
- Component-specific state (use local state)
- When props would be simpler
- Fine-grained subscriptions
- Very large scale apps (consider Redux/MobX)

## ?? Performance Considerations

1. **Context causes re-renders**: Every component using the context re-renders when context value changes
2. **Split contexts**: Separate frequently-changing data from static data
3. **Memoize values**: Use useMemo for objects and useCallback for functions
4. **Consider React.memo**: For expensive child components
5. **Use context selectors**: Libraries like `use-context-selector` for fine-grained subscriptions

## ?? Technologies Used

- React 19.2.0
- Vite 7.3.1
- TypeScript 5.9.3
- React Hooks (useState, useReducer, useContext, useMemo, useCallback, useEffect)
- CSS3 with theming
- LocalStorage API

## ?? Contributing

This is an educational project. Feel free to:
- Add more context examples
- Improve documentation
- Add more problem demonstrations
- Enhance styling
- Add tests

## ?? License

MIT License - feel free to use this project for learning and teaching purposes.

## ?? Learning Outcomes

After exploring this project, you should be able to:

1. Create and use React Context effectively
2. Implement the Provider pattern
3. Optimize context performance
4. Avoid common pitfalls
5. Compose multiple contexts
6. Use useReducer with Context
7. Handle async operations in context
8. Implement proper error handling
9. Structure large-scale context architecture
10. Make informed decisions about when to use Context vs other solutions

---

**Built with ?? for learning React Context API**

For questions or suggestions, feel free to explore the code - every file is heavily documented with explanations!
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
