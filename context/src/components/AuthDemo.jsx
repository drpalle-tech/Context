import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNotification } from '../contexts/NotificationContext';

/**
 * AUTH DEMO COMPONENT
 * 
 * Demonstrates:
 * - Form handling with context
 * - Async operations
 * - Error handling
 * - Loading states
 * - Cross-context communication
 */

const AuthDemo = () => {
  const { user, isLoading, error, login, updateProfile, clearError } = useAuth();
  const { success, error: notifyError } = useNotification();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newName, setNewName] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    clearError();
    
    const result = await login(email, password);
    
    if (result.success) {
      success(`Welcome back, ${result.user.name}! ${'\u{1F389}'}`);
      setEmail('');
      setPassword('');
    } else {
      notifyError(result.error || 'Login failed');
    }
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    
    updateProfile({ name: newName });
    success('Profile updated! ?');
    setNewName('');
  };

  return (
    <div className="card">
      <h3>?? Authentication Context Demo</h3>
      
      {error && (
        <div className="info-box error" style={{ marginTop: '10px' }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {!user ? (
        <div>
          <p style={{ marginBottom: '15px', opacity: 0.8 }}>
            Try logging in with any email and password. 
            Use "admin@example.com" to get admin role.
          </p>
          
          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
              required
            />
            <button 
              type="submit" 
              disabled={isLoading}
              style={{ 
                backgroundColor: isLoading ? '#ccc' : '#2196F3',
                color: 'white',
                padding: '10px'
              }}
            >
              {isLoading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div className="info-box info" style={{ marginTop: '15px', fontSize: '13px' }}>
            <strong>?? What's happening:</strong>
            <ul style={{ marginLeft: '20px', marginTop: '5px' }}>
              <li>AuthContext manages login state</li>
              <li>Async operation with loading state</li>
              <li>Error handling and validation</li>
              <li>Persists to localStorage</li>
              <li>NotificationContext for user feedback</li>
            </ul>
          </div>
        </div>
      ) : (
        <div>
          <div style={{ 
            padding: '15px', 
            backgroundColor: 'rgba(76, 175, 80, 0.1)',
            borderRadius: '4px',
            marginBottom: '15px'
          }}>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Role:</strong> {user.role} {user.role === 'admin' && '??'}</p>
            <p><strong>Login Time:</strong> {new Date(user.loginTime).toLocaleTimeString()}</p>
          </div>

          <form onSubmit={handleUpdateProfile} style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
            <input
              type="text"
              placeholder="New name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
            <button 
              type="submit"
              style={{ backgroundColor: '#4CAF50', color: 'white' }}
            >
              Update Profile
            </button>
          </form>

          <div className="info-box success" style={{ fontSize: '13px' }}>
            <strong>? Context Features:</strong>
            <ul style={{ marginLeft: '20px', marginTop: '5px' }}>
              <li>State persists across components</li>
              <li>Real-time updates everywhere</li>
              <li>Centralized authentication logic</li>
              <li>Protected from race conditions</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuthDemo;
