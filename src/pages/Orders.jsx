import React, { useState } from 'react';
import { 
  FiFilter, 
  FiDownload, 
  FiPlus,
  FiSearch,
  FiCalendar,
  FiUser,
  FiDollarSign,
  FiPackage,
  FiCheckCircle,
  FiClock,
  FiTruck,
  FiAlertCircle
} from 'react-icons/fi';
import './Orders.css';

const Orders = () => {
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateRange, setDateRange] = useState('today');

  const orders = [
    { 
      id: 'ORD-7842', 
      customer: 'Sarah Johnson', 
      date: '2024-01-15', 
      amount: '$2,499.99', 
      status: 'Delivered',
      items: 3,
      payment: 'Paid',
      tracking: 'UPS-789456123'
    },
    { 
      id: 'ORD-7841', 
      customer: 'Michael Brown', 
      date: '2024-01-14', 
      amount: '$1,199.99', 
      status: 'Processing',
      items: 2,
      payment: 'Paid',
      tracking: null
    },
    { 
      id: 'ORD-7840', 
      customer: 'Emma Wilson', 
      date: '2024-01-13', 
      amount: '$89.99', 
      status: 'Pending',
      items: 1,
      payment: 'Pending',
      tracking: null
    },
    { 
      id: 'ORD-7839', 
      customer: 'David Lee', 
      date: '2024-01-12', 
      amount: '$399.99', 
      status: 'Shipped',
      items: 1,
      payment: 'Paid',
      tracking: 'FEDEX-456789123'
    },
    { 
      id: 'ORD-7838', 
      customer: 'Lisa Taylor', 
      date: '2024-01-11', 
      amount: '$599.99', 
      status: 'Delivered',
      items: 4,
      payment: 'Paid',
      tracking: 'DHL-123456789'
    },
    { 
      id: 'ORD-7837', 
      customer: 'Robert Garcia', 
      date: '2024-01-10', 
      amount: '$1,899.99', 
      status: 'Cancelled',
      items: 1,
      payment: 'Refunded',
      tracking: null
    },
    { 
      id: 'ORD-7836', 
      customer: 'Jennifer Miller', 
      date: '2024-01-09', 
      amount: '$299.99', 
      status: 'Processing',
      items: 2,
      payment: 'Paid',
      tracking: null
    },
    { 
      id: 'ORD-7835', 
      customer: 'Thomas Anderson', 
      date: '2024-01-08', 
      amount: '$149.99', 
      status: 'Shipped',
      items: 1,
      payment: 'Paid',
      tracking: 'UPS-321654987'
    },
  ];

  const statusFilters = [
    { value: 'all', label: 'All Orders', count: 124 },
    { value: 'pending', label: 'Pending', count: 8 },
    { value: 'processing', label: 'Processing', count: 12 },
    { value: 'shipped', label: 'Shipped', count: 18 },
    { value: 'delivered', label: 'Delivered', count: 86 },
    { value: 'cancelled', label: 'Cancelled', count: 5 },
  ];

  const dateRanges = [
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'This Quarter' },
    { value: 'year', label: 'This Year' },
    { value: 'custom', label: 'Custom Range' },
  ];

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Delivered': return <FiCheckCircle className="status-icon delivered" />;
      case 'Processing': return <FiPackage className="status-icon processing" />;
      case 'Pending': return <FiClock className="status-icon pending" />;
      case 'Shipped': return <FiTruck className="status-icon shipped" />;
      case 'Cancelled': return <FiAlertCircle className="status-icon cancelled" />;
      default: return <FiClock className="status-icon pending" />;
    }
  };

  const getStatusClass = (status) => {
    switch(status) {
      case 'Delivered': return 'badge-success';
      case 'Processing': return 'badge-info';
      case 'Pending': return 'badge-warning';
      case 'Shipped': return 'badge-primary';
      case 'Cancelled': return 'badge-danger';
      default: return 'badge-secondary';
    }
  };

  const getPaymentClass = (payment) => {
    switch(payment) {
      case 'Paid': return 'badge-success';
      case 'Pending': return 'badge-warning';
      case 'Refunded': return 'badge-danger';
      default: return 'badge-secondary';
    }
  };

  const filteredOrders = statusFilter === 'all' 
    ? orders 
    : orders.filter(order => order.status.toLowerCase() === statusFilter);

  const totalRevenue = orders.reduce((sum, order) => {
    const amount = parseFloat(order.amount.replace('$', '').replace(',', ''));
    return sum + amount;
  }, 0);

  const averageOrderValue = totalRevenue / orders.length;

  return (
    <div className="orders">
      <div className="orders-header">
        <div>
          <h1>Order Management</h1>
          <p>View and manage all customer orders</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary">
            <FiDownload /> Export
          </button>
          <button className="btn btn-primary">
            <FiPlus /> Create Order
          </button>
        </div>
      </div>

      <div className="orders-overview">
        <div className="overview-card">
          <div className="overview-icon" style={{ backgroundColor: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }}>
            <FiDollarSign />
          </div>
          <div className="overview-content">
            <span className="overview-label">Total Revenue</span>
            <span className="overview-value">${totalRevenue.toLocaleString()}</span>
          </div>
        </div>
        
        <div className="overview-card">
          <div className="overview-icon" style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>
            <FiPackage />
          </div>
          <div className="overview-content">
            <span className="overview-label">Total Orders</span>
            <span className="overview-value">{orders.length}</span>
          </div>
        </div>
        
        <div className="overview-card">
          <div className="overview-icon" style={{ backgroundColor: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b' }}>
            <FiUser />
          </div>
          <div className="overview-content">
            <span className="overview-label">Average Order Value</span>
            <span className="overview-value">${averageOrderValue.toFixed(2)}</span>
          </div>
        </div>
        
        <div className="overview-card">
          <div className="overview-icon" style={{ backgroundColor: 'rgba(139, 92, 246, 0.1)', color: '#8b5cf6' }}>
            <FiCalendar />
          </div>
          <div className="overview-content">
            <span className="overview-label">Conversion Rate</span>
            <span className="overview-value">4.8%</span>
          </div>
        </div>
      </div>

      <div className="orders-controls">
        <div className="control-group">
          <div className="search-box">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search orders by ID, customer, or email..."
              className="search-input"
            />
          </div>
          
          <div className="filters-group">
            <div className="filter-dropdown">
              <label className="filter-label">Status</label>
              <select 
                className="filter-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                {statusFilters.map((filter) => (
                  <option key={filter.value} value={filter.value}>
                    {filter.label} ({filter.count})
                  </option>
                ))}
              </select>
            </div>
            
            <div className="filter-dropdown">
              <label className="filter-label">Date Range</label>
              <select 
                className="filter-select"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
              >
                {dateRanges.map((range) => (
                  <option key={range.value} value={range.value}>
                    {range.label}
                  </option>
                ))}
              </select>
            </div>
            
            <button className="btn btn-secondary">
              <FiFilter /> More Filters
            </button>
          </div>
        </div>
      </div>

      <div className="orders-content">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Items</th>
                <th>Payment</th>
                <th>Tracking</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id}>
                  <td>
                    <span className="order-id">{order.id}</span>
                  </td>
                  <td>
                    <div className="customer-cell">
                      <div className="customer-avatar">
                        {order.customer.charAt(0)}
                      </div>
                      <div className="customer-info">
                        <span className="customer-name">{order.customer}</span>
                        <span className="customer-email">{order.customer.toLowerCase().replace(' ', '.')}@example.com</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="order-date">{order.date}</span>
                  </td>
                  <td>
                    <span className="order-amount">{order.amount}</span>
                  </td>
                  <td>
                    <div className="status-cell">
                      {getStatusIcon(order.status)}
                      <span className={`badge ${getStatusClass(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                  </td>
                  <td>
                    <span className="order-items">{order.items} items</span>
                  </td>
                  <td>
                    <span className={`badge ${getPaymentClass(order.payment)}`}>
                      {order.payment}
                    </span>
                  </td>
                  <td>
                    {order.tracking ? (
                      <a href="#" className="tracking-link">
                        {order.tracking}
                      </a>
                    ) : (
                      <span className="tracking-na">N/A</span>
                    )}
                  </td>
                  <td>
                    <div className="order-actions">
                      <button className="action-btn view-btn" title="View Details">
                        View
                      </button>
                      <button className="action-btn edit-btn" title="Edit Order">
                        Edit
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="orders-footer">
        <div className="pagination-info">
          Showing {filteredOrders.length} of {orders.length} orders
        </div>
        <div className="pagination">
          <button className="pagination-btn disabled">Previous</button>
          <button className="pagination-btn active">1</button>
          <button className="pagination-btn">2</button>
          <button className="pagination-btn">3</button>
          <span className="pagination-dots">...</span>
          <button className="pagination-btn">10</button>
          <button className="pagination-btn">Next</button>
        </div>
      </div>
    </div>
  );
};

export default Orders;