import React, { createContext, useContext, useMemo } from 'react';

/**
 * CONTEXT COMPOSITION DEMO
 * 
 * Demonstrates:
 * - Composing multiple contexts
 * - Creating derived contexts
 * - Context dependency patterns
 * - Clean provider composition
 */

// Base contexts
const UserContext = createContext(null);
const PermissionsContext = createContext(null);

// Composed context that uses both
const UserPermissionsContext = createContext(null);

const useUserPermissions = () => {
  const context = useContext(UserPermissionsContext);
  if (!context) {
    throw new Error('useUserPermissions must be used within UserPermissionsProvider');
  }
  return context;
};

// Provider that composes other contexts
const UserPermissionsProvider = ({ children }) => {
  const user = useContext(UserContext);
  const permissions = useContext(PermissionsContext);

  // Derive new data from composed contexts
  const value = useMemo(() => {
    if (!user || !permissions) {
      return { 
        hasAccess: () => false, 
        canEdit: false, 
        canDelete: false,
        isReady: false 
      };
    }

    const userPermissions = permissions[user.role] || [];

    return {
      hasAccess: (resource) => userPermissions.includes(resource),
      canEdit: userPermissions.includes('edit'),
      canDelete: userPermissions.includes('delete'),
      canView: userPermissions.includes('view'),
      isAdmin: user.role === 'admin',
      isReady: true
    };
  }, [user, permissions]);

  return (
    <UserPermissionsContext.Provider value={value}>
      {children}
    </UserPermissionsContext.Provider>
  );
};

const ContextCompositionDemo = () => {
  // Mock data
  const mockUser = { id: 1, name: 'John Doe', role: 'admin' };
  const mockPermissions = {
    admin: ['view', 'edit', 'delete', 'manage'],
    user: ['view', 'edit'],
    guest: ['view']
  };

  return (
    <div className="card">
      <h3>?? Context Composition Demo</h3>
      <p style={{ opacity: 0.8, marginBottom: '20px' }}>
        Demonstrates composing multiple contexts together
      </p>

      <UserContext.Provider value={mockUser}>
        <PermissionsContext.Provider value={mockPermissions}>
          <UserPermissionsProvider>
            <PermissionDisplay />
          </UserPermissionsProvider>
        </PermissionsContext.Provider>
      </UserContext.Provider>

      <div className="code-block" style={{ marginTop: '20px' }}>
{`// Pattern: Composed Context Provider
const UserPermissionsProvider = ({ children }) => {
  const user = useContext(UserContext);
  const permissions = useContext(PermissionsContext);
  
  // Derive new data from multiple contexts
  const value = useMemo(() => ({
    hasAccess: (resource) => 
      permissions[user.role]?.includes(resource),
    canEdit: permissions[user.role]?.includes('edit'),
    // ... more derived data
  }), [user, permissions]);
  
  return (
    <ComposedContext.Provider value={value}>
      {children}
    </ComposedContext.Provider>
  );
};

// Usage: Clean nesting
<UserProvider>
  <PermissionsProvider>
    <UserPermissionsProvider>
      <App />
    </UserPermissionsProvider>
  </PermissionsProvider>
</UserProvider>`}
      </div>

      <div className="info-box success" style={{ marginTop: '15px', fontSize: '13px' }}>
        <strong>? Benefits of Composition:</strong>
        <ul style={{ marginLeft: '20px', marginTop: '5px' }}>
          <li>Separate concerns into focused contexts</li>
          <li>Reuse base contexts in multiple compositions</li>
          <li>Create derived data without duplicating logic</li>
          <li>Easier to test individual contexts</li>
          <li>More flexible and maintainable</li>
        </ul>
      </div>

      <div className="info-box info" style={{ marginTop: '15px', fontSize: '13px' }}>
        <strong>?? When to Compose:</strong>
        <ul style={{ marginLeft: '20px', marginTop: '5px' }}>
          <li>When multiple contexts are frequently used together</li>
          <li>When you need derived state from multiple sources</li>
          <li>When you want to hide complexity from consumers</li>
          <li>When building reusable context patterns</li>
        </ul>
      </div>
    </div>
  );
};

const PermissionDisplay = () => {
  const user = useContext(UserContext);
  const { hasAccess, canEdit, canDelete, canView, isAdmin } = useUserPermissions();

  return (
    <div style={{ 
      padding: '15px',
      backgroundColor: 'rgba(33, 150, 243, 0.1)',
      borderRadius: '4px',
      marginTop: '15px'
    }}>
      <h4>User: {user.name} ({user.role})</h4>
      <div style={{ marginTop: '10px' }}>
        <div>??? Can View: {canView ? '?' : '?'}</div>
        <div>?? Can Edit: {canEdit ? '?' : '?'}</div>
        <div>??? Can Delete: {canDelete ? '?' : '?'}</div>
        <div>?? Is Admin: {isAdmin ? '?' : '?'}</div>
        <div>?? Access to Dashboard: {hasAccess('manage') ? '?' : '?'}</div>
      </div>
    </div>
  );
};

export default ContextCompositionDemo;
