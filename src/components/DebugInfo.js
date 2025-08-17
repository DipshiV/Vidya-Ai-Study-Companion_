import React from 'react';
import authService from '../services/authService';

const DebugInfo = () => {
  const token = authService.getToken();
  const username = authService.getUsername();
  const role = authService.getRole();
  const userId = authService.getUserId();
  const isAuthenticated = authService.isAuthenticated();

  return (
    <div style={{
      position: 'fixed',
      top: '10px',
      right: '10px',
      background: '#f8f9fa',
      border: '1px solid #dee2e6',
      borderRadius: '5px',
      padding: '10px',
      fontSize: '12px',
      zIndex: 1000,
      maxWidth: '300px'
    }}>
      <h6 style={{ margin: '0 0 5px 0', color: '#495057' }}>🔍 Debug Info</h6>
      <div style={{ marginBottom: '3px' }}>
        <strong>Token:</strong> {token ? '✅ Present' : '❌ Missing'}
      </div>
      <div style={{ marginBottom: '3px' }}>
        <strong>Username:</strong> {username || '❌ Not found'}
      </div>
      <div style={{ marginBottom: '3px' }}>
        <strong>Role:</strong> {role || '❌ Not found'}
      </div>
      <div style={{ marginBottom: '3px' }}>
        <strong>User ID:</strong> {userId || '❌ Not found'}
      </div>
      <div style={{ marginBottom: '3px' }}>
        <strong>Authenticated:</strong> {isAuthenticated ? '✅ Yes' : '❌ No'}
      </div>
      {token && (
        <div style={{ marginTop: '5px', fontSize: '10px', wordBreak: 'break-all' }}>
          <strong>Token Preview:</strong> {token.substring(0, 30)}...
        </div>
      )}
    </div>
  );
};

export default DebugInfo; 