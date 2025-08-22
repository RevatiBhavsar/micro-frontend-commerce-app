import React, { useState, useEffect } from 'react';

const UserProfile = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/users')
      .then(res => res.json())
      .then(data => {
        setUsers(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch users:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading users...</div>;

  return (
    <div>
      <h3>User Management</h3>
      <div style={{ display: 'flex', gap: '20px' }}>
        <div style={{ flex: 1 }}>
          <h4>Users List</h4>
          {users.map(user => (
            <div 
              key={user.id} 
              style={{ 
                padding: '10px', 
                margin: '10px 0', 
                border: '1px solid #ddd', 
                borderRadius: '4px',
                cursor: 'pointer',
                backgroundColor: selectedUser?.id === user.id ? '#e3f2fd' : 'white'
              }}
              onClick={() => setSelectedUser(user)}
            >
              <strong>{user.name}</strong>
              <p>{user.email}</p>
            </div>
          ))}
        </div>
        <div style={{ flex: 1 }}>
          <h4>User Details</h4>
          {selectedUser ? (
            <div style={{ 
              padding: '20px', 
              border: '1px solid #ddd', 
              borderRadius: '8px',
              backgroundColor: '#f5f5f5'
            }}>
              <h5>{selectedUser.name}</h5>
              <p><strong>Email:</strong> {selectedUser.email}</p>
              <p><strong>Role:</strong> {selectedUser.role}</p>
              <p><strong>Joined:</strong> {selectedUser.joinedDate}</p>
              <button style={{
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '4px',
                cursor: 'pointer',
                marginRight: '10px'
              }}>
                Edit User
              </button>
              <button style={{
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '4px',
                cursor: 'pointer'
              }}>
                Delete User
              </button>
            </div>
          ) : (
            <p>Select a user to view details</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;