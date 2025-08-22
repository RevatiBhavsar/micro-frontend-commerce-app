import React from 'react';
import UserProfile from './components/UserProfile';
import './styles/global.css';

const App = () => {
  return (
    <div className="user-container">
      <div className="user-list">
        <h2>Users Micro Frontend</h2>
        {/* Example placeholder for user list (replace with real component if needed) */}
        <ul>
          <li className="selected">
            <span className="user-name">John Doe</span>
            <span className="user-email">john@example.com</span>
          </li>
          <li>
            <span className="user-name">Jane Smith</span>
            <span className="user-email">jane@example.com</span>
          </li>
        </ul>
      </div>

      <div className="user-details">
        <UserProfile />

        <div className="user-actions">
          <button className="btn edit">Edit</button>
          <button className="btn delete">Delete</button>
        </div>
      </div>
    </div>
  );
};

export default App;