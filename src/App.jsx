import React, { useState } from 'react';
import Navbar from './components/Navbar';
import UserForm from './components/UserForm';
import UserList from './components/UserList';

function App() {
  
  const [users, setUsers] = useState([
    { id: 1, name: 'Amit Sharma', email: 'amit@gmail.com', role: 'Admin' },
    { id: 2, name: 'Rahul Verma', email: 'rahul@gmail.com', role: 'User' },
    { id: 3, name: 'Priya Singh', email: 'priya@gmail.com', role: 'Designer' }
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
    <div style={{ backgroundColor: '#f5f6fa', minHeight: '100vh', fontFamily: 'Arial' }}>
      <Navbar />
      
      <div style={{ maxWidth: '1100px', margin: '30px auto', padding: '0 20px', display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
        
        
        <div style={{ flex: '1', minWidth: '300px' }}>
          <UserForm onSave={handleSaveUser} editingUser={editingUser} setEditingUser={setEditingUser} />
        </div>

        
        <div style={{ flex: '2', minWidth: '500px' }}>
        
          <input 
            type="text" 
            placeholder="🔍 Name se search karein..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ width: '100%', padding: '12px', fontSize: '16px', borderRadius: '8px', border: '1px solid #dcdde1', marginBottom: '20px', boxSizing: 'border-box' }}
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