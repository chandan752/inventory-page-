import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FiHome, 
  FiPackage, 
  FiShoppingCart, 
  FiSettings,
  FiUsers, 
  FiBarChart2, 
  FiFileText,
  FiHelpCircle,
  FiChevronLeft,
  FiChevronRight
} from 'react-icons/fi';
import './Sidebar.css';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const menuItems = [
    { path: '/', icon: <FiHome />, label: 'Dashboard', badge: null },
    { path: '/inventory', icon: <FiPackage />, label: 'Inventory', badge: '12' },
    { path: '/orders', icon: <FiShoppingCart />, label: 'Orders', badge: '3' },
    { path: '#customers', icon: <FiUsers />, label: 'Customers', badge: null },
    { path: '#analytics', icon: <FiBarChart2 />, label: 'Analytics', badge: 'New' },
    { path: '#reports', icon: <FiFileText />, label: 'Reports', badge: null },
    { path: '/settings', icon: <FiSettings />, label: 'Settings', badge: null },
    { path: '#support', icon: <FiHelpCircle />, label: 'Support', badge: null },
  ];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : 'collapsed'}`}>
      <div className="sidebar-header">
        <div className="sidebar-brand">
          {isOpen ? (
            <>
              <div className="brand-logo">
                <FiPackage className="logo-icon" />
              </div>
              <div className="brand-text">
                <h2>Inventory Pro</h2>
                <p className="brand-subtitle">v2.0</p>
              </div>
            </>
          ) : (
            <div className="brand-logo">
              <FiPackage className="logo-icon" />
            </div>
          )}
        </div>
        <button className="sidebar-toggle" onClick={toggleSidebar}>
          {isOpen ? <FiChevronLeft /> : <FiChevronRight />}
        </button>
      </div>
      
      <div className="sidebar-content">
        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => 
                `nav-item ${isActive ? 'active' : ''}`
              }
            >
              <span className="nav-icon">{item.icon}</span>
              {isOpen && <span className="nav-label">{item.label}</span>}
              {item.badge && isOpen && (
                <span className="nav-badge">{item.badge}</span>
              )}
            </NavLink>
          ))}
        </nav>
        
        <div className="sidebar-upgrade">
          {isOpen ? (
            <div className="upgrade-content">
              <div className="upgrade-icon">⭐</div>
              <div className="upgrade-text">
                <h4>Upgrade to Pro</h4>
                <p>Get access to all features</p>
              </div>
              <button className="upgrade-btn">Upgrade</button>
            </div>
          ) : (
            <div className="upgrade-icon-mini">⭐</div>
          )}
        </div>
      </div>
      
      <div className="sidebar-footer">
        {isOpen ? (
          <div className="user-profile">
            <div className="user-avatar">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="Admin" />
            </div>
            <div className="user-info">
              <h4 className="user-name">Alex Johnson</h4>
              <p className="user-email">admin@example.com</p>
            </div>
          </div>
        ) : (
          <div className="user-avatar-mini">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="Admin" />
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;