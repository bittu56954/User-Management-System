import React from 'react';

function Navbar() {
  return (
    <div style={{ 
      backgroundColor: '#2f3640', 
      padding: '15px 25px', 
      color: 'white', 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '10px',
      width: '100%',
      boxSizing: 'border-box',
      boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
    }}>
      <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 'bold' }}>🏪 User Management System</h2>
      <span style={{ backgroundColor: '#4cd137', color: 'white', padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold', boxShadow: '0 2px 6px rgba(76,209,55,0.3)' }}>Active</span>
    </div>
  );
}

export default Navbar;