import React, { useState, useEffect } from 'react';

function UserForm({ onSave, editingUser, setEditingUser }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('User');

  
  useEffect(() => {
    if (editingUser) {
      setName(editingUser.name);
      setEmail(editingUser.email);
      setRole(editingUser.role);
    } else {
      setName('');
      setEmail('');
      setRole('User');
    }
  }, [editingUser]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) return alert("Bhai, saari fields bharo!");
    
    onSave({ name, email, role });
    setName('');
    setEmail('');
    setRole('User');
  };

  return (
    <div style={{ backgroundColor: 'white', padding: '25px', borderRadius: '10px', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
      <h3 style={{ marginTop: 0, color: '#2f3640', borderBottom: '2px solid #00a8ff', paddingBottom: '10px' }}>
        {editingUser ? '✏️ Edit User Details' : '➕ New User Add'}
      </h3>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', fontSize: '14px' }}>Full Name : </label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #dcdde1', boxSizing: 'border-box' }} />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', fontSize: '14px' }}>Email ID</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #dcdde1', boxSizing: 'border-box' }} />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', fontSize: '14px' }}>Role</label>
          <select value={role} onChange={(e) => setRole(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #dcdde1', boxSizing: 'border-box' }}>
            <option value="User">User</option>
            <option value="Admin">Admin</option>
            <option value="Designer">Designer</option>
          </select>
        </div>

        <button type="submit" style={{ width: '100%', padding: '12px', backgroundColor: editingUser ? '#fbc531' : '#4cd137', color: 'white', border: 'none', borderRadius: '5px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>
          {editingUser ? 'Update User' : 'Add User'}
        </button>

        {editingUser && (
          <button type="button" onClick={() => setEditingUser(null)} style={{ width: '100%', marginTop: '10px', padding: '10px', backgroundColor: '#e1b12c', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
            Cancel Edit
          </button>
        )}
      </form>
    </div>
  );
}

export default UserForm;