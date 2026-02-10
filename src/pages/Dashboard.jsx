import React from 'react';
import StatsCard from '../components/Dashboard/StatsCard';
import RecentActivity from '../components/Dashboard/RecentActivity';
import InventoryChart from '../components/Dashboard/InventoryChart';
import { 
  FiPackage, 
  FiShoppingCart, 
  FiUsers, 
  FiDollarSign,
  FiTrendingUp,
  FiTrendingDown,
  FiArrowUpRight,
  FiPlus
} from 'react-icons/fi';
import './Dashboard.css';

const Dashboard = () => {
  const statsData = [
    { 
      title: 'Total Products', 
      value: '1,248', 
      change: '+12.5%', 
      icon: <FiPackage />, 
      color: '#3b82f6',
      trend: 'up',
      changeValue: '138'
    },
    { 
      title: 'Total Orders', 
      value: '324', 
      change: '+8.2%', 
      icon: <FiShoppingCart />, 
      color: '#8b5cf6',
      trend: 'up',
      changeValue: '25'
    },
    { 
      title: 'Active Customers', 
      value: '1,892', 
      change: '+5.7%', 
      icon: <FiUsers />, 
      color: '#10b981',
      trend: 'up',
      changeValue: '102'
    },
    { 
      title: 'Total Revenue', 
      value: '$24,856', 
      change: '+18.3%', 
      icon: <FiDollarSign />, 
      color: '#f59e0b',
      trend: 'up',
      changeValue: '$3,845'
    },
  ];

  const topProducts = [
    { name: 'MacBook Pro M2', sales: 245, revenue: '$36,750', growth: '+24%' },
    { name: 'iPhone 14 Pro', sales: 189, revenue: '$18,711', growth: '+18%' },
    { name: 'AirPods Pro', sales: 156, revenue: '$4,212', growth: '+32%' },
    { name: 'iPad Air', sales: 132, revenue: '$8,184', growth: '+12%' },
    { name: 'Apple Watch', sales: 98, revenue: '$3,822', growth: '+8%' },
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Welcome back! Here's what's happening with your store today.</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary">
            <FiArrowUpRight /> Export Report
          </button>
          <button className="btn btn-primary">
            <FiPlus /> Add Product
          </button>
        </div>
      </div>
      
      <div className="stats-grid">
        {statsData.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>
      
      <div className="dashboard-content">
        <div className="content-left">
          <div className="chart-card card">
            <div className="card-header">
              <div>
                <h3 className="card-title">Sales Overview</h3>
                <p className="card-subtitle">Monthly revenue performance</p>
              </div>
              <select className="period-select">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last 90 days</option>
              </select>
            </div>
            <InventoryChart />
          </div>
          
          <div className="top-products card">
            <div className="card-header">
              <div>
                <h3 className="card-title">Top Selling Products</h3>
                <p className="card-subtitle">Based on sales volume</p>
              </div>
              <button className="btn btn-sm btn-outline">View All</button>
            </div>
            <div className="products-list">
              {topProducts.map((product, index) => (
                <div key={index} className="product-item">
                  <div className="product-info">
                    <span className="product-rank">{index + 1}</span>
                    <div className="product-details">
                      <h4 className="product-name">{product.name}</h4>
                      <p className="product-sales">{product.sales} units sold</p>
                    </div>
                  </div>
                  <div className="product-stats">
                    <span className="product-revenue">{product.revenue}</span>
                    <span className={`product-growth ${product.growth.includes('+') ? 'positive' : 'negative'}`}>
                      {product.growth}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="content-right">
          <div className="activity-card card">
            <div className="card-header">
              <div>
                <h3 className="card-title">Recent Activity</h3>
                <p className="card-subtitle">Latest updates from your store</p>
              </div>
            </div>
            <RecentActivity />
          </div>
          
          <div className="quick-stats card">
            <div className="card-header">
              <h3 className="card-title">Quick Stats</h3>
            </div>
            <div className="stats-list">
              <div className="stat-item">
                <div className="stat-icon" style={{ backgroundColor: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }}>
                  <FiPackage />
                </div>
                <div className="stat-details">
                  <span className="stat-label">Low Stock Items</span>
                  <span className="stat-value">12</span>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon" style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>
                  <FiShoppingCart />
                </div>
                <div className="stat-details">
                  <span className="stat-label">Pending Orders</span>
                  <span className="stat-value">8</span>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon" style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' }}>
                  <FiUsers />
                </div>
                <div className="stat-details">
                  <span className="stat-label">New Customers</span>
                  <span className="stat-value">24</span>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#ef4444' }}>
                  <FiDollarSign />
                </div>
                <div className="stat-details">
                  <span className="stat-label">Refunds</span>
                  <span className="stat-value">$850</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;