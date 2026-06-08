import React, { useState } from 'react';
import Navbar from './components/Navbar';
import UserForm from './components/UserForm';
import UserList from './components/UserList';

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
    <div style={{ backgroundColor: '#f5f6fa', minHeight: '100vh', fontFamily: 'Arial, sans-serif', paddingBottom: '30px' }}>
      <Navbar />
      
      {/* Responsive Main Container */}
      <div style={{ 
        maxWidth: '1200px', 
        margin: '20px auto', 
        padding: '0 15px', 
        display: 'flex', 
        gap: '20px', 
        flexFlow: 'row wrap' 
      }}>
        
       
        <div style={{ flex: '1 1 320px' }}>
          <UserForm onSave={handleSaveUser} editingUser={editingUser} setEditingUser={setEditingUser} />
        </div>

        
        <div style={{ flex: '2 1 500px', minWidth: '0' }}> 
          
          <input 
            type="text" 
            placeholder="🔍 Name se search karein..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ 
              width: '100%', 
              padding: '12px 15px', 
              fontSize: '16px', 
              borderRadius: '8px', 
              border: '1px solid #dcdde1', 
              marginBottom: '15px', 
              boxSizing: 'border-box',
              outline: 'none'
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