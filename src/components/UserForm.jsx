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
    <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 10px rgba(0,0,0,0.05)', boxSizing: 'border-box' }}>
      <h3 style={{ marginTop: 0, color: '#2f3640', borderBottom: '2px solid #00a8ff', paddingBottom: '10px', fontSize: '18px' }}>
        {editingUser ? '✏️ Edit User Details' : '➕ Naya User Jodein'}
      </h3>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '12px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', fontSize: '13px' }}>Poora Naam</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #dcdde1', boxSizing: 'border-box', fontSize: '14px' }} />
        </div>

        <div style={{ marginBottom: '12px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', fontSize: '13px' }}>Email ID</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #dcdde1', boxSizing: 'border-box', fontSize: '14px' }} />
        </div>

        <div style={{ marginBottom: '18px' }}>
          <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', fontSize: '13px' }}>Role</label>
          <select value={role} onChange={(e) => setRole(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #dcdde1', boxSizing: 'border-box', fontSize: '14px' }}>
            <option value="User">User</option>
            <option value="Admin">Admin</option>
            <option value="Designer">Designer</option>
          </select>
        </div>

        <button type="submit" style={{ width: '100%', padding: '12px', backgroundColor: editingUser ? '#fbc531' : '#4cd137', color: 'white', border: 'none', borderRadius: '5px', fontSize: '15px', fontWeight: 'bold', cursor: 'pointer' }}>
          {editingUser ? 'Update User' : 'Add User'}
        </button>

        {editingUser && (
          <button type="button" onClick={() => setEditingUser(null)} style={{ width: '100%', marginTop: '8px', padding: '10px', backgroundColor: '#e1b12c', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '14px' }}>
            Cancel Edit
          </button>
        )}
      </form>
    </div>
  );
}

export default UserForm;