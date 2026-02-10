import React from 'react';
import { FiBarChart2, FiTrendingUp } from 'react-icons/fi';

const InventoryChart = () => {
  const data = [
    { month: 'Jan', sales: 65, revenue: 45, target: 70 },
    { month: 'Feb', sales: 59, revenue: 51, target: 65 },
    { month: 'Mar', sales: 80, revenue: 68, target: 75 },
    { month: 'Apr', sales: 81, revenue: 72, target: 80 },
    { month: 'May', sales: 56, revenue: 48, target: 70 },
    { month: 'Jun', sales: 55, revenue: 47, target: 65 },
    { month: 'Jul', sales: 40, revenue: 35, target: 60 },
  ];

  const maxValue = Math.max(...data.map(d => Math.max(d.sales, d.revenue, d.target)));

  return (
    <div className="inventory-chart">
      <div className="chart-container">
        <div className="chart-bars">
          {data.map((item, index) => (
            <div key={index} className="chart-column">
              <div className="bars-container">
                {/* Target Line */}
                <div 
                  className="target-line" 
                  style={{ 
                    bottom: `${(item.target / maxValue) * 100}%`,
                    backgroundColor: '#6b7280'
                  }}
                >
                  <span className="target-value">{item.target}</span>
                </div>
                
                {/* Sales Bar */}
                <div 
                  className="bar sales-bar" 
                  style={{ 
                    height: `${(item.sales / maxValue) * 100}%`,
                    backgroundColor: '#3b82f6'
                  }}
                >
                  <span className="bar-value">{item.sales}</span>
                </div>
                
                {/* Revenue Bar */}
                <div 
                  className="bar revenue-bar" 
                  style={{ 
                    height: `${(item.revenue / maxValue) * 100}%`,
                    backgroundColor: '#10b981'
                  }}
                >
                  <span className="bar-value">{item.revenue}</span>
                </div>
              </div>
              <div className="chart-label">{item.month}</div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="chart-footer">
        <div className="chart-stats">
          <div className="stat">
            <div className="stat-icon" style={{ color: '#3b82f6' }}>
              <FiBarChart2 />
            </div>
            <div className="stat-info">
              <span className="stat-label">Total Sales</span>
              <span className="stat-value">456 units</span>
            </div>
          </div>
          <div className="stat">
            <div className="stat-icon" style={{ color: '#10b981' }}>
              <FiTrendingUp />
            </div>
            <div className="stat-info">
              <span className="stat-label">Growth Rate</span>
              <span className="stat-value positive">+12.5%</span>
            </div>
          </div>
        </div>
        
        <div className="chart-legend">
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#3b82f6' }}></div>
            <span>Sales Volume</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#10b981' }}></div>
            <span>Revenue ($k)</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#6b7280' }}></div>
            <span>Target</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryChart;