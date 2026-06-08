import React, { createContext, useContext, useReducer, useMemo, useCallback } from 'react';

/**
 * CART CONTEXT DEMONSTRATION
 * 
 * This demonstrates:
 * 1. Using useReducer for complex state logic
 * 2. Multiple action types
 * 3. Computed values (derived state)
 * 4. Context with reducer pattern
 * 
 * ADVANTAGES OF REDUCER:
 * - Centralized state logic
 * - Easier to test
 * - Better for complex state transitions
 * - Predictable state updates
 */

const CartContext = createContext(null);

// Action types
const ACTIONS = {
  ADD_ITEM: 'ADD_ITEM',
  REMOVE_ITEM: 'REMOVE_ITEM',
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',
  CLEAR_CART: 'CLEAR_CART',
  APPLY_DISCOUNT: 'APPLY_DISCOUNT'
};

// Reducer function - pure function that handles state updates
const cartReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.ADD_ITEM: {
      const existingItemIndex = state.items.findIndex(
        item => item.id === action.payload.id
      );

      if (existingItemIndex >= 0) {
        // Item exists, update quantity
        const newItems = [...state.items];
        newItems[existingItemIndex] = {
          ...newItems[existingItemIndex],
          quantity: newItems[existingItemIndex].quantity + 1
        };
        return { ...state, items: newItems };
      } else {
        // New item
        return {
          ...state,
          items: [...state.items, { ...action.payload, quantity: 1 }]
        };
      }
    }

    case ACTIONS.REMOVE_ITEM: {
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      };
    }

    case ACTIONS.UPDATE_QUANTITY: {
      const { id, quantity } = action.payload;
      
      if (quantity <= 0) {
        return {
          ...state,
          items: state.items.filter(item => item.id !== id)
        };
      }

      return {
        ...state,
        items: state.items.map(item =>
          item.id === id ? { ...item, quantity } : item
        )
      };
    }

    case ACTIONS.CLEAR_CART: {
      return {
        ...state,
        items: []
      };
    }

    case ACTIONS.APPLY_DISCOUNT: {
      return {
        ...state,
        discount: action.payload
      };
    }

    default:
      return state;
  }
};

// Initial state
const initialState = {
  items: [],
  discount: 0
};

export const useCart = () => {
  const context = useContext(CartContext);
  
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  
  return context;
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Action creators - wrapped with useCallback for stability
  const addItem = useCallback((item) => {
    if (!item || !item.id || !item.name || typeof item.price !== 'number') {
      console.error('Invalid item:', item);
      return;
    }
    dispatch({ type: ACTIONS.ADD_ITEM, payload: item });
  }, []);

  const removeItem = useCallback((itemId) => {
    dispatch({ type: ACTIONS.REMOVE_ITEM, payload: itemId });
  }, []);

  const updateQuantity = useCallback((itemId, quantity) => {
    if (typeof quantity !== 'number' || quantity < 0) {
      console.error('Invalid quantity:', quantity);
      return;
    }
    dispatch({ type: ACTIONS.UPDATE_QUANTITY, payload: { id: itemId, quantity } });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: ACTIONS.CLEAR_CART });
  }, []);

  const applyDiscount = useCallback((discountPercent) => {
    if (typeof discountPercent !== 'number' || discountPercent < 0 || discountPercent > 100) {
      console.error('Invalid discount:', discountPercent);
      return;
    }
    dispatch({ type: ACTIONS.APPLY_DISCOUNT, payload: discountPercent });
  }, []);

  // DERIVED STATE: Computed values - only recalculated when items or discount change
  const cartStats = useMemo(() => {
    const subtotal = state.items.reduce(
      (sum, item) => sum + (item.price * item.quantity), 
      0
    );
    const discountAmount = (subtotal * state.discount) / 100;
    const total = subtotal - discountAmount;
    const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);

    return {
      subtotal,
      discountAmount,
      total,
      itemCount
    };
  }, [state.items, state.discount]);

  // OPTIMIZATION: Memoize context value
  const contextValue = useMemo(() => ({
    items: state.items,
    discount: state.discount,
    ...cartStats,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    applyDiscount
  }), [state.items, state.discount, cartStats, addItem, removeItem, updateQuantity, clearCart, applyDiscount]);

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};

/**
 * ADVANTAGES OF REDUCER PATTERN:
 * 
 * 1. PREDICTABILITY: All state changes go through reducer
 * 2. TESTABILITY: Reducer is pure function, easy to test
 * 3. SCALABILITY: Easy to add new actions
 * 4. DEBUGGING: Can log all actions and state changes
 * 5. TIME-TRAVEL: Can replay actions for debugging
 * 
 * WHEN TO USE REDUCER:
 * - Multiple related state values
 * - Complex state transitions
 * - Need to track state history
 * - Multiple ways to update the same state
 * 
 * WHEN TO USE useState:
 * - Simple, independent state
 * - Few state updates
 * - Simple toggles or single values
 */
