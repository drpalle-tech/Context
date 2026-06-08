import React, { useState } from 'react';
import { useCart } from '../contexts/CartContext';
import { useNotification } from '../contexts/NotificationContext';

/**
 * SHOPPING CART DEMO
 * 
 * Demonstrates:
 * - useReducer pattern in context
 * - Complex state management
 * - Derived state (computed values)
 * - Multiple action types
 */

const SAMPLE_PRODUCTS = [
  { id: 1, name: String.fromCodePoint(0x1F34E) + ' Apple', price: 2.99, emoji: String.fromCodePoint(0x1F34E) },
  { id: 2, name: String.fromCodePoint(0x1F34C) + ' Banana', price: 1.99, emoji: String.fromCodePoint(0x1F34C) },
  { id: 3, name: String.fromCodePoint(0x1F34A) + ' Orange', price: 3.49, emoji: String.fromCodePoint(0x1F34A) },
  { id: 4, name: String.fromCodePoint(0x1F951) + ' Avocado', price: 4.99, emoji: String.fromCodePoint(0x1F951) },
  { id: 5, name: String.fromCodePoint(0x1F955) + ' Carrot', price: 1.49, emoji: String.fromCodePoint(0x1F955) },
  { id: 6, name: String.fromCodePoint(0x1F347) + ' Grapes', price: 5.99, emoji: String.fromCodePoint(0x1F347) }
];

const ShoppingCartDemo = () => {
  const { 
    items, 
    subtotal, 
    discount, 
    discountAmount, 
    total, 
    itemCount,
    addItem, 
    removeItem, 
    updateQuantity, 
    clearCart,
    applyDiscount 
  } = useCart();
  
  const { success } = useNotification();
  const [discountInput, setDiscountInput] = useState('');

  const handleAddItem = (product) => {
    addItem(product);
    success(`Added ${product.emoji} to cart!`);
  };

  const handleApplyDiscount = () => {
    const discountValue = parseFloat(discountInput);
    if (!isNaN(discountValue)) {
      applyDiscount(discountValue);
      success(`${discountValue}% discount applied!`);
      setDiscountInput('');
    }
  };

  const handleClearCart = () => {
    clearCart();
    success('Cart cleared!');
  };

  return (
    <div className="card">
      <h3>{String.fromCodePoint(0x1F6D2)} Shopping Cart Context Demo</h3>
      <p style={{ opacity: 0.8, marginBottom: '15px' }}>
        Uses useReducer for complex state management
      </p>

      {/* Product List */}
      <div style={{ marginBottom: '20px' }}>
        <h4 style={{ marginBottom: '10px' }}>Available Products:</h4>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', 
          gap: '10px' 
        }}>
          {SAMPLE_PRODUCTS.map(product => (
            <button
              key={product.id}
              onClick={() => handleAddItem(product)}
              style={{
                padding: '10px',
                backgroundColor: '#4CAF50',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <span style={{ fontSize: '24px' }}>{product.emoji}</span>
              <span style={{ fontSize: '12px' }}>${product.price}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Cart Items */}
      {items.length > 0 ? (
        <div>
          <h4 style={{ marginBottom: '10px' }}>Cart Items ({itemCount}):</h4>
          <div style={{ marginBottom: '15px' }}>
            {items.map(item => (
              <div 
                key={item.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px',
                  backgroundColor: 'rgba(0,0,0,0.05)',
                  borderRadius: '4px',
                  marginBottom: '8px'
                }}
              >
                <div>
                  <span style={{ fontSize: '18px', marginRight: '10px' }}>{item.emoji}</span>
                  <span>{item.name}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    style={{ 
                      width: '30px', 
                      height: '30px',
                      backgroundColor: '#ff9800',
                      color: 'white'
                    }}
                  >
                    -
                  </button>
                  <span style={{ fontWeight: 'bold', minWidth: '30px', textAlign: 'center' }}>
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    style={{ 
                      width: '30px', 
                      height: '30px',
                      backgroundColor: '#4CAF50',
                      color: 'white'
                    }}
                  >
                    +
                  </button>
                  <span style={{ minWidth: '60px', textAlign: 'right' }}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                  <button
                    onClick={() => removeItem(item.id)}
                    style={{ 
                      backgroundColor: '#f44336',
                      color: 'white',
                      padding: '5px 10px'
                    }}
                  >
                    {String.fromCodePoint(0x1F5D1, 0xFE0F)}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Discount Section */}
          <div style={{ marginBottom: '15px' }}>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
              <input
                type="number"
                placeholder="Discount %"
                value={discountInput}
                onChange={(e) => setDiscountInput(e.target.value)}
                min="0"
                max="100"
                style={{ flex: 1 }}
              />
              <button 
                onClick={handleApplyDiscount}
                style={{ backgroundColor: '#9C27B0', color: 'white' }}
              >
                Apply Discount
              </button>
            </div>
            {discount > 0 && (
              <div style={{ 
                padding: '8px', 
                backgroundColor: 'rgba(156, 39, 176, 0.1)',
                borderRadius: '4px',
                fontSize: '14px'
              }}>
                {String.fromCodePoint(0x1F389)} {discount}% discount active!
              </div>
            )}
          </div>

          {/* Cart Summary */}
          <div style={{ 
            padding: '15px',
            backgroundColor: 'rgba(33, 150, 243, 0.1)',
            borderRadius: '4px',
            marginBottom: '15px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', color: '#4CAF50' }}>
                <span>Discount ({discount}%):</span>
                <span>-${discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              paddingTop: '10px',
              borderTop: '2px solid rgba(0,0,0,0.1)',
              fontWeight: 'bold',
              fontSize: '18px'
            }}>
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={handleClearCart}
            style={{ 
              width: '100%',
              backgroundColor: '#f44336',
              color: 'white',
              padding: '12px'
            }}
          >
            Clear Cart
          </button>

          <div className="info-box info" style={{ marginTop: '15px', fontSize: '13px' }}>
            <strong>{String.fromCodePoint(0x1F3AF)} Reducer Pattern Benefits:</strong>
            <ul style={{ marginLeft: '20px', marginTop: '5px' }}>
              <li>Centralized state logic (all updates in reducer)</li>
              <li>Predictable state transitions</li>
              <li>Easy to test (pure functions)</li>
              <li>Derived state computed efficiently</li>
              <li>Multiple action types handled cleanly</li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="info-box warning">
          <p>{String.fromCodePoint(0x1F6D2)} Your cart is empty. Add some products!</p>
        </div>
      )}
    </div>
  );
};

export default ShoppingCartDemo;
