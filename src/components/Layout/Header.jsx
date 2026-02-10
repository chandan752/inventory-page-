import React, { useState, useEffect } from 'react';
import { FiMenu, FiBell, FiSearch, FiUser, FiChevronDown, FiSun, FiMoon } from 'react-icons/fi';
import './Header.css';

const Header = ({ toggleSidebar }) => {
  const [notifications] = useState([
    { id: 1, message: 'New order #ORD-7842 received', time: '5 min ago', read: false },
    { id: 2, message: 'Inventory low for MacBook Pro', time: '1 hour ago', read: false },
    { id: 3, message: 'Monthly sales report is ready', time: '2 hours ago', read: true },
    { id: 4, message: 'Payment received from John Doe', time: '1 day ago', read: true },
  ]);

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const count = notifications.filter(n => !n.read).length;
    setUnreadCount(count);
  }, [notifications]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  };

  const markAllAsRead = () => {
    setShowNotifications(false);
  };

  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-toggle" onClick={toggleSidebar}>
          <FiMenu />
        </button>
        <div className="search-container">
          <FiSearch className="search-icon" />
          <input 
            type="text" 
            placeholder="Search products, orders, customers..." 
            className="search-input"
          />
        </div>
      </div>
      
      <div className="header-right">
        <button className="theme-toggle" onClick={toggleDarkMode}>
          {darkMode ? <FiSun /> : <FiMoon />}
        </button>
        
        <div className="notification-wrapper">
          <button 
            className="action-btn notification-btn"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <FiBell />
            {unreadCount > 0 && (
              <span className="notification-count">{unreadCount}</span>
            )}
          </button>
          
          {showNotifications && (
            <div className="notification-dropdown">
              <div className="notification-header">
                <h3>Notifications</h3>
                {unreadCount > 0 && (
                  <button className="mark-read-btn" onClick={markAllAsRead}>
                    Mark all as read
                  </button>
                )}
              </div>
              <div className="notification-list">
                {notifications.map((notification) => (
                  <div 
                    key={notification.id} 
                    className={`notification-item ${!notification.read ? 'unread' : ''}`}
                  >
                    <div className="notification-dot"></div>
                    <div className="notification-content">
                      <p className="notification-message">{notification.message}</p>
                      <span className="notification-time">{notification.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="notification-footer">
                <button className="view-all-btn">View All Notifications</button>
              </div>
            </div>
          )}
        </div>
        
        <div className="profile-wrapper">
          <button 
            className="profile-btn"
            onClick={() => setShowProfile(!showProfile)}
          >
            <div className="profile-avatar">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="Profile" />
            </div>
            <div className="profile-info">
              <span className="profile-name">Alex Johnson</span>
              <span className="profile-role">Administrator</span>
            </div>
            <FiChevronDown className={`chevron ${showProfile ? 'rotate' : ''}`} />
          </button>
          
          {showProfile && (
            <div className="profile-dropdown">
              <div className="profile-dropdown-header">
                <div className="dropdown-avatar">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="Profile" />
                </div>
                <div className="dropdown-info">
                  <h4>Alex Johnson</h4>
                  <p>admin@example.com</p>
                </div>
              </div>
              <div className="dropdown-divider"></div>
              <div className="dropdown-menu">
                <a href="#profile" className="dropdown-item">
                  <FiUser className="dropdown-icon" />
                  <span>My Profile</span>
                </a>
                <a href="/settings" className="dropdown-item">
                  <FiUser className="dropdown-icon" />
                  <span>Account Settings</span>
                </a>
              </div>
              <div className="dropdown-divider"></div>
              <button className="dropdown-item logout">
                <span>Log Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;