import React from 'react';

function Navbar() {
  return (
    <div style={{ backgroundColor: '#2f3640', padding: '15px 30px', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h2 style={{ margin: 0 }}>🏪 Team Dashboard</h2>
      <span style={{ backgroundColor: '#4cd137', padding: '5px 10px', borderRadius: '15px', fontSize: '14px', fontWeight: 'bold' }}>Active</span>
    </div>
  );
}

export default Navbar;