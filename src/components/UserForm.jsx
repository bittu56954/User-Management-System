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
    <div style={{ backgroundColor: 'white', padding: '26px 20px', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', boxSizing: 'border-box', textAlign: 'center', width: '100%' }}>
      <h3 style={{ marginTop: 0, color: '#2f3640', borderBottom: '3px solid #00a8ff', paddingBottom: '12px', fontSize: '20px', fontWeight: 'bold' }}>
        {editingUser ? '✏️ Edit User Details' : '➕ New User Add'}
      </h3>
      
      <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold', fontSize: '14px', color: '#57606f' }}>Full Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #dcdde1', boxSizing: 'border-box', fontSize: '15px', outline: 'none' }} />
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold', fontSize: '14px', color: '#57606f' }}>Email ID</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #dcdde1', boxSizing: 'border-box', fontSize: '15px', outline: 'none' }} />
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold', fontSize: '14px', color: '#57606f' }}>Role</label>
          <select value={role} onChange={(e) => setRole(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #dcdde1', boxSizing: 'border-box', fontSize: '15px', outline: 'none', backgroundColor: '#fff', cursor: 'pointer' }}>
            <option value="User">User</option>
            <option value="Admin">Admin</option>
            <option value="Designer">Designer</option>
          </select>
        </div>

        <button type="submit" style={{ width: '100%', padding: '14px', backgroundColor: editingUser ? '#fbc531' : '#4cd137', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
          {editingUser ? 'Update User' : 'Add User'}
        </button>

        {editingUser && (
          <button type="button" onClick={() => setEditingUser(null)} style={{ width: '100%', marginTop: '10px', padding: '12px', backgroundColor: '#718093', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '15px', fontWeight: 'bold' }}>
            Cancel Edit
          </button>
        )}
      </form>
    </div>
  );
}

export default UserForm;