import React, { useState } from 'react';
import Navbar from './components/Navbar';
import UserForm from './components/UserForm';
import UserList from './components/UserList';
import './App.css';

function App() {
  const [users, setUsers] = useState([
    { id: 1, name: 'Bittu Kumar', email: 'krbittu803110@gmail.com', role: 'Admin' },
    { id: 2, name: 'Chintu Kumar', email: 'krchintu803110@gmail.com', role: 'User' },
    { id: 3, name: 'Ajeet Kumar', email: 'krajeet803110@gmail.com', role: 'Designer' }
  ]);

  const [editingUser, setEditingUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSaveUser = (userData) => {
    if (editingUser) {
      setUsers(users.map(u => u.id === editingUser.id ? { ...u, ...userData } : u));
      setEditingUser(null);
    } else {
      setUsers([...users, { id: Date.now(), ...userData }]);
    }
  };

  const handleDelete = (id) => {
    setUsers(users.filter(u => u.id !== id));
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ 
      backgroundColor: '#f5f6fa', 
      minHeight: '100vh', 
      width: '100%',
      fontFamily: 'Arial, sans-serif', 
      paddingBottom: '30px',
      margin: 0,
      boxSizing: 'border-box'
    }}>
      <Navbar />
      
      {/* 100% EDGE-TO-EDGE CONTAINER */}
      <div style={{ 
        width: '100%', 
        padding: '25px 20px', // Dono sides par bas halka sa premium gap rakhne ke liye
        display: 'flex', 
        gap: '24px', 
        flexFlow: 'row wrap', 
        boxSizing: 'border-box'
      }}>
        
        {/* Left Side: Form Container */}
        <div style={{ flex: '1 1 350px', maxWidth: '420px', width: '100%', boxSizing: 'border-box' }}>
          <UserForm onSave={handleSaveUser} editingUser={editingUser} setEditingUser={setEditingUser} />
        </div>

        {/* Right Side: Search Box & Table List */}
        <div style={{ flex: '3 1 700px', minWidth: '0', width: '100%', boxSizing: 'border-box' }}> 
          
          <input 
            type="text" 
            placeholder="🔍 Name se search karein..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '14px 16px', 
              fontSize: '16px', 
              borderRadius: '8px', 
              border: '1px solid #dcdde1', 
              marginBottom: '20px', 
              boxSizing: 'border-box',
              outline: 'none',
              boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
            }}
          />
          
          <UserList 
            users={filteredUsers} 
            onDelete={handleDelete} 
            onEdit={(user) => setEditingUser(user)} 
          />
        </div>

      </div>
    </div>
  );
}

export default App;