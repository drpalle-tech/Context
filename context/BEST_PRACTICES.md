# React Context API - Best Practices & Safety Guide ???

## Table of Contents
1. [Safety Measures](#safety-measures)
2. [Common Problems & Solutions](#common-problems--solutions)
3. [Performance Optimization](#performance-optimization)
4. [Testing Strategies](#testing-strategies)
5. [Advanced Patterns](#advanced-patterns)
6. [Do's and Don'ts](#dos-and-donts)

---

## Safety Measures

### 1. Always Check for Provider

**Problem**: Components crash when context is used outside Provider

**Solution**: Create custom hooks with error checking

```javascript
// ? BAD
export const useMyContext = () => useContext(MyContext);

// ? GOOD
export const useMyContext = () => {
  const context = useContext(MyContext);
  if (!context) {
    throw new Error('useMyContext must be used within MyProvider');
  }
  return context;
};
```

### 2. Provide Default Values

**Problem**: Undefined values when Provider is missing

**Solution**: Always provide sensible defaults

```javascript
// ? BAD
const MyContext = createContext();

// ? GOOD
const MyContext = createContext({
  value: null,
  setValue: () => console.warn('No provider found'),
});
```

### 3. Validate Data Before Setting State

**Problem**: Invalid data causes runtime errors

**Solution**: Validate before state updates

```javascript
const validateUser = (user) => {
  if (!user || typeof user !== 'object') {
    throw new Error('Invalid user object');
  }
  if (!user.email || !user.name) {
    throw new Error('User must have email and name');
  }
  return true;
};

const updateUser = (newUser) => {
  try {
    validateUser(newUser);
    setUser(newUser);
  } catch (error) {
    setError(error.message);
  }
};
```

### 4. Handle Async Operations Safely

**Problem**: Race conditions and stale state

**Solution**: Use loading states and cleanup

```javascript
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState(null);

const fetchData = useCallback(async () => {
  setIsLoading(true);
  setError(null);
  
  try {
    const result = await api.fetch();
    setData(result);
  } catch (err) {
    setError(err.message);
  } finally {
    setIsLoading(false);
  }
}, []);
```

---

## Common Problems & Solutions

### Problem 1: Unmemoized Context Value

**Impact**: ALL context consumers re-render on every Provider render

```javascript
// ? BAD: New object every render
const MyProvider = ({ children }) => {
  const [state, setState] = useState();
  
  return (
    <MyContext.Provider value={{ state, setState }}>
      {children}
    </MyContext.Provider>
  );
};

// ? GOOD: Memoized value
const MyProvider = ({ children }) => {
  const [state, setState] = useState();
  
  const value = useMemo(
    () => ({ state, setState }),
    [state]
  );
  
  return (
    <MyContext.Provider value={value}>
      {children}
    </MyContext.Provider>
  );
};
```

### Problem 2: Inline Functions

**Impact**: New function references cause re-renders

```javascript
// ? BAD: Inline function
const value = {
  count,
  increment: () => setCount(c => c + 1)
};

// ? GOOD: Memoized with useCallback
const increment = useCallback(() => {
  setCount(c => c + 1);
}, []);

const value = useMemo(
  () => ({ count, increment }),
  [count, increment]
);
```

### Problem 3: God Context

**Impact**: Unrelated updates cause unnecessary re-renders

```javascript
// ? BAD: Everything in one context
const AppContext = {
  user, setUser,
  theme, setTheme,
  cart, setCart,
  notifications, setNotifications,
  // ... 20 more things
};

// ? GOOD: Split into focused contexts
<AuthProvider>
  <ThemeProvider>
    <CartProvider>
      <NotificationProvider>
        <App />
      </NotificationProvider>
    </CartProvider>
  </ThemeProvider>
</AuthProvider>
```

### Problem 4: Context in Component State

**Impact**: Context updates don't trigger re-renders

```javascript
// ? BAD: Storing context in state
const MyComponent = () => {
  const contextValue = useContext(MyContext);
  const [cached] = useState(contextValue); // Won't update!
  
  return <div>{cached.value}</div>;
};

// ? GOOD: Use context directly
const MyComponent = () => {
  const { value } = useContext(MyContext);
  
  return <div>{value}</div>;
};
```

### Problem 5: Circular Dependencies

**Impact**: Infinite loops or initialization errors

```javascript
// ? BAD: A needs B, B needs A
const ContextA = () => {
  const b = useContextB(); // Circular!
  return {...};
};

const ContextB = () => {
  const a = useContextA(); // Circular!
  return {...};
};

// ? GOOD: Lift shared state up
const SharedProvider = ({ children }) => {
  const [sharedState] = useState();
  
  return (
    <ContextA.Provider value={{ sharedState }}>
      <ContextB.Provider value={{ sharedState }}>
        {children}
      </ContextB.Provider>
    </ContextA.Provider>
  );
};
```

---

## Performance Optimization

### 1. Split Contexts by Update Frequency

```javascript
// ? BAD: Mixed update frequencies
const AppContext = {
  theme, // Changes rarely
  mousePosition, // Changes constantly
};

// ? GOOD: Separate contexts
<ThemeContext.Provider value={theme}>
  <MouseContext.Provider value={mousePosition}>
    <App />
  </MouseContext.Provider>
</ThemeContext.Provider>
```

### 2. Use React.memo for Pure Components

```javascript
// Component that only needs specific context values
const ExpensiveComponent = React.memo(({ data }) => {
  // Expensive rendering logic
  return <div>{data}</div>;
});

// Parent consumes context and passes props
const Parent = () => {
  const { specificData } = useContext(MyContext);
  return <ExpensiveComponent data={specificData} />;
};
```

### 3. Context Selectors Pattern

```javascript
// For libraries that support selectors
import { useContextSelector } from 'use-context-selector';

const MyComponent = () => {
  // Only re-renders when 'name' changes
  const name = useContextSelector(
    UserContext,
    state => state.name
  );
  
  return <div>{name}</div>;
};
```

### 4. Derived State Outside Context

```javascript
// ? BAD: Computing in every consumer
const MyComponent = () => {
  const { items } = useCart();
  const total = items.reduce((sum, item) => sum + item.price, 0);
  return <div>{total}</div>;
};

// ? GOOD: Compute once in provider
const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  
  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price, 0),
    [items]
  );
  
  const value = useMemo(
    () => ({ items, total, setItems }),
    [items, total]
  );
  
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
```

---

## Testing Strategies

### 1. Test Provider in Isolation

```javascript
import { render, screen } from '@testing-library/react';
import { MyProvider, useMyContext } from './MyContext';

const TestComponent = () => {
  const { value } = useMyContext();
  return <div>{value}</div>;
};

test('provider provides value', () => {
  render(
    <MyProvider>
      <TestComponent />
    </MyProvider>
  );
  
  expect(screen.getByText('expected value')).toBeInTheDocument();
});
```

### 2. Test Error Cases

```javascript
test('throws error without provider', () => {
  const spy = jest.spyOn(console, 'error').mockImplementation();
  
  expect(() => {
    render(<TestComponent />);
  }).toThrow('must be used within MyProvider');
  
  spy.mockRestore();
});
```

### 3. Test State Updates

```javascript
test('updates context value', () => {
  const { result } = renderHook(() => useMyContext(), {
    wrapper: MyProvider,
  });
  
  act(() => {
    result.current.setValue('new value');
  });
  
  expect(result.current.value).toBe('new value');
});
```

---

## Advanced Patterns

### 1. Context Composition

```javascript
// Compose multiple contexts into one
const UserPermissionsProvider = ({ children }) => {
  const user = useContext(UserContext);
  const permissions = useContext(PermissionsContext);
  
  const value = useMemo(() => ({
    hasAccess: (resource) => 
      permissions[user.role]?.includes(resource),
    canEdit: permissions[user.role]?.includes('edit'),
    isAdmin: user.role === 'admin',
  }), [user, permissions]);
  
  return (
    <UserPermissionsContext.Provider value={value}>
      {children}
    </UserPermissionsContext.Provider>
  );
};
```

### 2. Context with Reducer

```javascript
const reducer = (state, action) => {
  switch (action.type) {
    case 'ADD': return { ...state, items: [...state.items, action.payload] };
    case 'REMOVE': return { ...state, items: state.items.filter(i => i.id !== action.payload) };
    default: return state;
  }
};

const MyProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  
  const value = useMemo(() => ({ state, dispatch }), [state]);
  
  return <MyContext.Provider value={value}>{children}</MyContext.Provider>;
};
```

### 3. Lazy Context Initialization

```javascript
const MyProvider = ({ children }) => {
  const [state, setState] = useState(() => {
    // Expensive initialization
    const stored = localStorage.getItem('key');
    return stored ? JSON.parse(stored) : defaultValue;
  });
  
  const value = useMemo(() => ({ state, setState }), [state]);
  
  return <MyContext.Provider value={value}>{children}</MyContext.Provider>;
};
```

### 4. Context with Middleware

```javascript
const withLogger = (dispatch) => (action) => {
  console.log('Action:', action);
  const result = dispatch(action);
  console.log('New State:', result);
  return result;
};

const MyProvider = ({ children }) => {
  const [state, baseDispatch] = useReducer(reducer, initialState);
  
  const dispatch = useCallback(
    (action) => withLogger(baseDispatch)(action),
    [baseDispatch]
  );
  
  const value = useMemo(() => ({ state, dispatch }), [state, dispatch]);
  
  return <MyContext.Provider value={value}>{children}</MyContext.Provider>;
};
```

---

## Do's and Don'ts

### ? DO

1. **Do** provide default values to createContext
2. **Do** create custom hooks with error checking
3. **Do** memoize context values with useMemo
4. **Do** memoize functions with useCallback
5. **Do** split contexts by concern and update frequency
6. **Do** validate data before state updates
7. **Do** handle errors in async operations
8. **Do** document context dependencies
9. **Do** test providers in isolation
10. **Do** consider alternatives (props, component composition)

### ? DON'T

1. **Don't** create new objects/arrays in value prop
2. **Don't** put everything in one context
3. **Don't** use context for frequently changing values
4. **Don't** store context values in component state
5. **Don't** create circular dependencies between contexts
6. **Don't** forget to handle loading and error states
7. **Don't** use context when props would be simpler
8. **Don't** skip validation for user input
9. **Don't** forget cleanup in useEffect
10. **Don't** over-engineer simple state management

---

## When to Use Context vs Alternatives

### Use Context When:
- Data is needed by many components at different levels
- Prop drilling becomes unwieldy (>3 levels)
- Data updates infrequently
- You need simple global state

### Use Props When:
- Only 1-2 components need the data
- Parent-child relationship is direct
- Component reusability is important

### Use State Management Library When:
- Very large application
- Frequent state updates
- Need time-travel debugging
- Complex state logic across many features
- Need fine-grained subscriptions

### Use URL State When:
- Need to share/bookmark state
- Navigation-related state
- Filter/search parameters

---

## Conclusion

React Context is a powerful tool for managing global state in React applications. By following these best practices and safety measures, you can:

- Avoid common pitfalls
- Optimize performance
- Write maintainable code
- Create scalable architecture

Remember: **Context is not a replacement for all state management**. Use it wisely and consider alternatives when appropriate.

---

**Happy Coding! ??**
