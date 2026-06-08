import React from 'react';
import { useNotification } from '../contexts/NotificationContext';

/**
 * NOTIFICATION DISPLAY COMPONENT
 * 
 * Demonstrates:
 * - UI state management with context
 * - Dynamic rendering based on context
 * - Auto-dismissing items
 */

const NotificationDisplay = () => {
  const { notifications, removeNotification } = useNotification();

  if (notifications.length === 0) return null;

  const getNotificationStyle = (type) => {
    const baseStyle = {
      padding: '15px 20px',
      borderRadius: '4px',
      marginBottom: '10px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      animation: 'fadeIn 0.3s ease',
      boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
      minWidth: '300px'
    };

    const typeStyles = {
      success: { backgroundColor: '#4CAF50', color: 'white' },
      error: { backgroundColor: '#f44336', color: 'white' },
      warning: { backgroundColor: '#ff9800', color: 'white' },
      info: { backgroundColor: '#2196F3', color: 'white' }
    };

    return { ...baseStyle, ...typeStyles[type] };
  };

  const getEmoji = (type) => {
    const emojis = {
      success: '?',
      error: '?',
      warning: '??',
      info: '??'
    };
    return emojis[type] || '??';
  };

  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      zIndex: 9999,
      maxWidth: '400px'
    }}>
      {notifications.map(notification => (
        <div
          key={notification.id}
          style={getNotificationStyle(notification.type)}
          className="fade-in"
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '20px' }}>{getEmoji(notification.type)}</span>
            <span>{notification.message}</span>
          </div>
          <button
            onClick={() => removeNotification(notification.id)}
            style={{
              background: 'rgba(255,255,255,0.3)',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              padding: '5px 10px',
              borderRadius: '3px',
              marginLeft: '10px',
              fontWeight: 'bold'
            }}
          >
            ?
          </button>
        </div>
      ))}
    </div>
  );
};

export default NotificationDisplay;
