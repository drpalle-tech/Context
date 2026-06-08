import React, { useState, useCallback, useMemo, createContext, useContext } from 'react';
import { useNotification } from '../contexts/NotificationContext';

/**
 * PERFORMANCE DEMO
 * 
 * Demonstrates:
 * - Common performance pitfalls with Context
 * - Solutions using useMemo and useCallback
 * - Context splitting to prevent unnecessary re-renders
 * - React.memo optimization
 */

// ? BAD: Context without optimization
const BadContext = createContext();

const BadProvider = ({ children }) => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  // ? PROBLEM: New object created on every render
  const value = {
    count,
    setCount,
    text,
    setText
  };

  return <BadContext.Provider value={value}>{children}</BadContext.Provider>;
};

// ? GOOD: Optimized context
const GoodContext = createContext();

const GoodProvider = ({ children }) => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  // ? SOLUTION: Memoize the value
  const value = useMemo(() => ({
    count,
    setCount,
    text,
    setText
  }), [count, text]);

  return <GoodContext.Provider value={value}>{children}</GoodContext.Provider>;
};

// ? BETTER: Split contexts
const CountContext = createContext();
const TextContext = createContext();

const SplitProvider = ({ children }) => {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');

  const countValue = useMemo(() => ({ count, setCount }), [count]);
  const textValue = useMemo(() => ({ text, setText }), [text]);

  return (
    <CountContext.Provider value={countValue}>
      <TextContext.Provider value={textValue}>
        {children}
      </TextContext.Provider>
    </CountContext.Provider>
  );
};

// Component that only needs count
const CountDisplay = React.memo(({ type }) => {
  const [renderCount, setRenderCount] = useState(0);

  React.useEffect(() => {
    setRenderCount(prev => prev + 1);
  });

  if (type === 'bad') {
    const { count } = useContext(BadContext);
    return (
      <div style={{ 
        padding: '10px', 
        backgroundColor: 'rgba(244, 67, 54, 0.1)',
        borderRadius: '4px',
        marginBottom: '10px'
      }}>
        <div>Count: {count}</div>
        <div style={{ fontSize: '12px', color: '#f44336' }}>
          ? Renders: {renderCount} (re-renders when text changes!)
        </div>
      </div>
    );
  } else if (type === 'good') {
    const { count } = useContext(GoodContext);
    return (
      <div style={{ 
        padding: '10px', 
        backgroundColor: 'rgba(255, 152, 0, 0.1)',
        borderRadius: '4px',
        marginBottom: '10px'
      }}>
        <div>Count: {count}</div>
        <div style={{ fontSize: '12px', color: '#ff9800' }}>
          ?? Renders: {renderCount} (still re-renders when text changes)
        </div>
      </div>
    );
  } else {
    const { count } = useContext(CountContext);
    return (
      <div style={{ 
        padding: '10px', 
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        borderRadius: '4px',
        marginBottom: '10px'
      }}>
        <div>Count: {count}</div>
        <div style={{ fontSize: '12px', color: '#4CAF50' }}>
          ? Renders: {renderCount} (only re-renders when count changes!)
        </div>
      </div>
    );
  }
});

const PerformanceDemo = () => {
  const { info } = useNotification();

  return (
    <div className="card">
      <h3>? Performance Optimization Demo</h3>
      <p style={{ opacity: 0.8, marginBottom: '20px' }}>
        Common performance problems and their solutions
      </p>

      {/* Bad Example */}
      <div className="warning-demo" style={{ 
        padding: '15px', 
        marginBottom: '20px',
        borderRadius: '4px',
        backgroundColor: 'rgba(244, 67, 54, 0.05)'
      }}>
        <h4 style={{ marginBottom: '10px' }}>? Without Optimization</h4>
        <BadProvider>
          <BadContextDemo onInfo={info} />
        </BadProvider>
      </div>

      {/* Good Example */}
      <div className="problem-demo" style={{ 
        padding: '15px', 
        marginBottom: '20px',
        borderRadius: '4px',
        backgroundColor: 'rgba(255, 152, 0, 0.05)'
      }}>
        <h4 style={{ marginBottom: '10px' }}>?? With useMemo</h4>
        <GoodProvider>
          <GoodContextDemo onInfo={info} />
        </GoodProvider>
      </div>

      {/* Best Example */}
      <div className="solution-demo" style={{ 
        padding: '15px', 
        marginBottom: '20px',
        borderRadius: '4px',
        backgroundColor: 'rgba(76, 175, 80, 0.05)'
      }}>
        <h4 style={{ marginBottom: '10px' }}>? Split Contexts</h4>
        <SplitProvider>
          <SplitContextDemo onInfo={info} />
        </SplitProvider>
      </div>

      {/* Explanation */}
      <div className="info-box info" style={{ fontSize: '13px' }}>
        <strong>?? Performance Lessons:</strong>
        <ul style={{ marginLeft: '20px', marginTop: '5px' }}>
          <li><strong>Problem 1:</strong> Creating new objects in value prop causes all consumers to re-render</li>
          <li><strong>Solution 1:</strong> Use useMemo to memoize the value object</li>
          <li><strong>Problem 2:</strong> Even with useMemo, changes to ANY value trigger ALL consumers</li>
          <li><strong>Solution 2:</strong> Split context into smaller pieces based on update frequency</li>
          <li><strong>Best Practice:</strong> Keep contexts focused and split when needed</li>
          <li><strong>Rule of Thumb:</strong> If two values update independently, use separate contexts</li>
        </ul>
      </div>

      <div className="code-block" style={{ marginTop: '15px' }}>
        {`// ? BAD: New object every render
<Context.Provider value={{ state, setState }}>

// ?? BETTER: Memoized object
const value = useMemo(() => ({ state, setState }), [state]);
<Context.Provider value={value}>

// ? BEST: Split contexts
<StateContext.Provider value={state}>
  <SetStateContext.Provider value={setState}>`}
      </div>
    </div>
  );
};

const BadContextDemo = ({ onInfo }) => {
  const { count, setCount, text, setText } = useContext(BadContext);

  return (
    <div>
      <CountDisplay type="bad" />
      <div style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}>
        <button 
          onClick={() => setCount(c => c + 1)}
          style={{ backgroundColor: '#2196F3', color: 'white' }}
        >
          Increment Count
        </button>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type here (causes CountDisplay to re-render!)"
        />
      </div>
    </div>
  );
};

const GoodContextDemo = ({ onInfo }) => {
  const { count, setCount, text, setText } = useContext(GoodContext);

  return (
    <div>
      <CountDisplay type="good" />
      <div style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}>
        <button 
          onClick={() => setCount(c => c + 1)}
          style={{ backgroundColor: '#2196F3', color: 'white' }}
        >
          Increment Count
        </button>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type here (still causes re-render)"
        />
      </div>
    </div>
  );
};

const SplitContextDemo = ({ onInfo }) => {
  const { count, setCount } = useContext(CountContext);
  const { text, setText } = useContext(TextContext);

  return (
    <div>
      <CountDisplay type="split" />
      <div style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}>
        <button 
          onClick={() => setCount(c => c + 1)}
          style={{ backgroundColor: '#2196F3', color: 'white' }}
        >
          Increment Count
        </button>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type here (CountDisplay doesn't re-render!)"
        />
      </div>
    </div>
  );
};

export default PerformanceDemo;
