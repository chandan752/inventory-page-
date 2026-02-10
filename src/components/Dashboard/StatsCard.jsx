import React from 'react';
import { FiTrendingUp, FiTrendingDown, FiMoreVertical } from 'react-icons/fi';
import './StatsCard.css';

const StatsCard = ({ title, value, change, icon, color, trend, changeValue }) => {
  return (
    <div className="stats-card" style={{ '--card-color': color }}>
      <div className="stats-card-header">
        <div className="stats-icon" style={{ backgroundColor: `${color}20`, color: color }}>
          {icon}
        </div>
        <button className="stats-menu-btn">
          <FiMoreVertical />
        </button>
      </div>
      
      <div className="stats-content">
        <h3 className="stats-title">{title}</h3>
        <div className="stats-value">{value}</div>
        
        <div className="stats-footer">
          <div className="stats-change">
            {trend === 'up' ? (
              <FiTrendingUp className="trend-icon up" />
            ) : (
              <FiTrendingDown className="trend-icon down" />
            )}
            <span className={`change-text ${trend === 'up' ? 'positive' : 'negative'}`}>
              {change}
            </span>
            <span className="change-label"> vs last month</span>
          </div>
          
          {changeValue && (
            <div className="change-value">
              {changeValue}
            </div>
          )}
        </div>
      </div>
      
      <div className="stats-card-bg">
        <div className="bg-circle" style={{ backgroundColor: `${color}10` }}></div>
      </div>
    </div>
  );
};

export default StatsCard;