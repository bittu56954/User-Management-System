import React from 'react';

function UserList({ users, onDelete, onEdit }) {
  
  const getBadgeStyle = (role) => {
    let bg = '#ffeaa7', color = '#d63031'; 
    if (role === 'User') { bg = '#dff9fb'; color = '#0097e6'; } 
    if (role === 'Designer') { bg = '#f5cd79'; color = '#574b90'; } 
    
    return {
      backgroundColor: bg,
      color: color,
      padding: '5px 10px',
      borderRadius: '6px',
      fontSize: '12px', 
      fontWeight: 'bold',
      display: 'inline-block'
    };
  };

  return (
    <div style={{ 
      backgroundColor: 'white', 
      borderRadius: '12px', 
      boxShadow: '0 4px 20px rgba(0,0,0,0.06)', 
      overflowX: 'auto', 
      width: '100%',
      boxSizing: 'border-box'
    }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '650px' }}>
        <thead>
          <tr style={{ backgroundColor: '#f1f2f6', color: '#2f3640', fontSize: '15px', borderBottom: '2px solid #edf2f7' }}>
            <th style={{ padding: '16px 20px' }}>Name : </th>
            <th style={{ padding: '16px 20px' }}>Email : </th>
            <th style={{ padding: '16px 20px' }}>Role : </th>
            <th style={{ padding: '16px 20px', textAlign: 'center' }}>Actions :</th>
          </tr>
        </thead>
        <tbody style={{ fontSize: '15px' }}>
          {users.length === 0 ? (
            <tr>
              <td colSpan="4" style={{ padding: '30px', textAlign: 'center', color: '#a4b0be', fontStyle: 'italic' }}>❌ No User Data Found!</td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id} style={{ borderBottom: '1px solid #f1f2f6' }}>
                <td style={{ padding: '16px 20px', fontWeight: 'bold', color: '#2f3640' }}>
                  <span style={{ marginRight: '8px' }}>👤</span>{user.name}
                </td>
                <td style={{ padding: '16px 20px', color: '#57606f', wordBreak: 'break-all' }}>
                  {user.email}
                </td>
                <td style={{ padding: '16px 20px' }}>
                  <span style={getBadgeStyle(user.role)}>{user.role}</span>
                </td>
                <td style={{ padding: '16px 20px', textAlign: 'center' }}>
                  <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', alignItems: 'center' }}>
                    <button 
                      onClick={() => onEdit(user)} 
                      style={{ padding: '8px 12px', backgroundColor: '#00a8ff', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', boxShadow: '0 2px 6px rgba(0,168,255,0.3)' }}
                    >
                      ✏️
                    </button>
                    <button 
                      onClick={() => onDelete(user.id)} 
                      style={{ padding: '8px 12px', backgroundColor: '#e84118', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', boxShadow: '0 2px 6px rgba(232,65,24,0.3)' }}
                    >
                      🗑️
                    </button>
                  </div>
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