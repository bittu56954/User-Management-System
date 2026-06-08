import React from 'react';

function Navbar() {
  return (
    <div style={{ 
      backgroundColor: '#2f3640', 
      padding: '15px 20px', 
      color: 'white', 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
    }}>
      <h2 style={{ margin: 0, fontSize: '20px' }}>🏪 User Management System</h2>
      <span style={{ backgroundColor: '#4cd137', padding: '4px 10px', borderRadius: '15px', fontSize: '12px', fontWeight: 'bold' }}>Active</span>
    </div>
  );
}

export default Navbar;