import React from 'react';

function UserList({ users, onDelete, onEdit }) {
  return (

    <div style={{ 
      backgroundColor: 'white', 
      borderRadius: '10px', 
      boxShadow: '0 4px 10px rgba(0,0,0,0.05)', 
      overflowX: 'auto', 
      width: '100%'
    }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '500px' }}>
        
        <thead>
          <tr style={{ backgroundColor: '#dcdde1', color: '#2f3640', fontSize: '14px' }}>
            <th style={{ padding: '12px 10px' }}>Naam</th>
            <th style={{ padding: '12px 10px' }}>Email</th>
            <th style={{ padding: '12px 10px' }}>Role</th>
            <th style={{ padding: '12px 10px', textAlign: 'center' }}>Actions</th>
          </tr>
        </thead>
        <tbody style={{ fontSize: '14px' }}>
          {users.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ padding: '20px', textAlign: 'center', color: 'gray', fontStyle: 'italic' }}>❌ Not user Data Found!</td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id} style={{ borderBottom: '1px solid #f5f6fa' }}>
                <td style={{ padding: '12px 10px', fontWeight: 'bold', color: '#2f3640' }}>👤 {user.name}</td>
                <td style={{ padding: '12px 10px', color: '#7f8c8d', wordBreak: 'break-all' }}>{user.email}</td>
                <td style={{ padding: '12px 10px' }}>
                  <span style={{ backgroundColor: '#eccc68', padding: '3px 6px', borderRadius: '4px', fontSize: '11px', fontWeight: 'bold' }}>{user.role}</span>
                </td>
                <td style={{ padding: '12px 10px', display: 'flex', gap: '6px', justifyContent: 'center' }}>
                  <button onClick={() => onEdit(user)} style={{ padding: '5px 10px', backgroundColor: '#00a8ff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}>
                    ✏️
                  </button>
                  <button onClick={() => onDelete(user.id)} style={{ padding: '5px 10px', backgroundColor: '#e84118', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}>
                    🗑️
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default UserList;