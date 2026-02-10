import React from 'react';
import { 
  FiPackage, 
  FiShoppingCart, 
  FiUsers, 
  FiDollarSign,
  FiCheckCircle,
  FiAlertCircle,
  FiClock
} from 'react-icons/fi';
import './RecentActivity.css';

const RecentActivity = () => {
  const activities = [
    { 
      id: 1, 
      action: 'New product added', 
      item: 'MacBook Pro M2', 
      time: '10 minutes ago',
      icon: <FiPackage />,
      color: '#3b82f6',
      status: 'success'
    },
    { 
      id: 2, 
      action: 'Order completed', 
      item: 'Order #ORD-7842', 
      time: '1 hour ago',
      icon: <FiShoppingCart />,
      color: '#8b5cf6',
      status: 'success'
    },
    { 
      id: 3, 
      action: 'Low stock alert', 
      item: 'iPhone 14 Pro', 
      time: '2 hours ago',
      icon: <FiAlertCircle />,
      color: '#f59e0b',
      status: 'warning'
    },
    { 
      id: 4, 
      action: 'New customer registered', 
      item: 'Sarah Johnson', 
      time: '1 day ago',
      icon: <FiUsers />,
      color: '#10b981',
      status: 'success'
    },
    { 
      id: 5, 
      action: 'Payment received', 
      item: '$2,499.99', 
      time: '2 days ago',
      icon: <FiDollarSign />,
      color: '#10b981',
      status: 'success'
    },
    { 
      id: 6, 
      action: 'Inventory updated', 
      item: 'AirPods Pro (25 units)', 
      time: '3 days ago',
      icon: <FiCheckCircle />,
      color: '#3b82f6',
      status: 'success'
    },
  ];

  const getStatusIcon = (status) => {
    switch(status) {
      case 'success': return <FiCheckCircle className="status-icon success" />;
      case 'warning': return <FiAlertCircle className="status-icon warning" />;
      case 'pending': return <FiClock className="status-icon pending" />;
      default: return <FiCheckCircle className="status-icon success" />;
    }
  };

  return (
    <div className="recent-activity">
      <div className="activity-filters">
        <button className="filter-btn active">All</button>
        <button className="filter-btn">Products</button>
        <button className="filter-btn">Orders</button>
        <button className="filter-btn">System</button>
      </div>
      
      <div className="activity-list">
        {activities.map((activity) => (
          <div key={activity.id} className="activity-item">
            <div className="activity-icon" style={{ backgroundColor: `${activity.color}15`, color: activity.color }}>
              {activity.icon}
            </div>
            
            <div className="activity-content">
              <div className="activity-header">
                <h4 className="activity-title">{activity.action}</h4>
                {getStatusIcon(activity.status)}
              </div>
              <p className="activity-desc">{activity.item}</p>
              
              <div className="activity-footer">
                <span className="activity-time">
                  <FiClock className="time-icon" />
                  {activity.time}
                </span>
                <button className="activity-action">View Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="activity-footer">
        <button className="btn btn-outline btn-sm">
          Load More Activities
        </button>
      </div>
    </div>
  );
};

export default RecentActivity;