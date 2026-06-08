import React from 'react';

function UserList({ users, onDelete, onEdit }) {
  return (
    <div style={{ backgroundColor: 'white', borderRadius: '10px', boxShadow: '0 4px 10px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
        <thead>
          <tr style={{ backgroundColor: '#dcdde1', color: '#2f3640' }}>
            <th style={{ padding: '15px' }}>Naam</th>
            <th style={{ padding: '15px' }}>Email</th>
            <th style={{ padding: '15px' }}>Role</th>
            <th style={{ padding: '15px', textAlign: 'center' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ padding: '20px', textAlign: 'center', color: 'gray', fontStyle: 'italic' }}>❌ No Any User</td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id} style={{ borderBottom: '1px solid #f5f6fa' }}>
                <td style={{ padding: '15px', fontWeight: 'bold', color: '#2f3640' }}>👤 {user.name}</td>
                <td style={{ padding: '15px', color: '#7f8c8d' }}>{user.email}</td>
                <td style={{ padding: '15px' }}>
                  <span style={{ backgroundColor: '#eccc68', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold' }}>{user.role}</span>
                </td>
                <td style={{ padding: '15px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
                
                  <button onClick={() => onEdit(user)} style={{ padding: '6px 12px', backgroundColor: '#00a8ff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    ✏️ Edit
                  </button>
                 
                  <button onClick={() => onDelete(user.id)} style={{ padding: '6px 12px', backgroundColor: '#e84118', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    🗑️ Delete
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