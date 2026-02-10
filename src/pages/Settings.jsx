import React, { useState } from 'react';
import { 
  FiSave, 
  FiUpload, 
  FiBell, 
  FiLock, 
  FiUser, 
  FiGlobe,
  FiCreditCard,
  FiShield,
  FiMail,
  FiEye,
  FiEyeOff,
  FiCheck
} from 'react-icons/fi';
import './Settings.css';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings] = useState({
    // General Settings
    storeName: 'Inventory Pro',
    storeEmail: 'support@inventorypro.com',
    storePhone: '+1 (555) 123-4567',
    timezone: 'America/New_York',
    currency: 'USD',
    dateFormat: 'MM/DD/YYYY',
    language: 'en',
    
    // Security Settings
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    twoFactorEnabled: true,
    sessionTimeout: 30,
    loginNotifications: true,
    
    // Notification Settings
    emailNotifications: true,
    orderNotifications: true,
    stockNotifications: true,
    marketingEmails: false,
    smsNotifications: false,
    
    // Payment Settings
    stripeEnabled: true,
    paypalEnabled: true,
    razorpayEnabled: false,
    currencyConversion: true,
    taxRate: 8.5,
    
    // Appearance Settings
    theme: 'light',
    primaryColor: '#3b82f6',
    sidebarColor: 'dark',
    logo: null,
    favicon: null,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [saveStatus, setSaveStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    setSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaveStatus('saving');
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setSaveStatus('success');
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSettings(prev => ({ ...prev, logo: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const tabs = [
    { id: 'general', label: 'General', icon: <FiGlobe /> },
    { id: 'security', label: 'Security', icon: <FiLock /> },
    { id: 'notifications', label: 'Notifications', icon: <FiBell /> },
    { id: 'payment', label: 'Payment', icon: <FiCreditCard /> },
    { id: 'appearance', label: 'Appearance', icon: <FiUser /> },
    { id: 'advanced', label: 'Advanced', icon: <FiShield /> },
  ];

  const currencies = [
    { code: 'USD', name: 'US Dollar ($)', symbol: '$' },
    { code: 'EUR', name: 'Euro (€)', symbol: '€' },
    { code: 'GBP', name: 'British Pound (£)', symbol: '£' },
    { code: 'INR', name: 'Indian Rupee (₹)', symbol: '₹' },
    { code: 'JPY', name: 'Japanese Yen (¥)', symbol: '¥' },
    { code: 'CAD', name: 'Canadian Dollar (C$)', symbol: 'C$' },
  ];

  const timezones = [
    'America/New_York',
    'America/Chicago',
    'America/Denver',
    'America/Los_Angeles',
    'Europe/London',
    'Europe/Paris',
    'Asia/Tokyo',
    'Asia/Dubai',
    'Australia/Sydney',
  ];

  return (
    <div className="settings">
      <div className="settings-header">
        <div>
          <h1>Settings</h1>
          <p>Configure your store settings and preferences</p>
        </div>
        <div className="header-actions">
          <button 
            type="button" 
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={saveStatus === 'saving'}
          >
            {saveStatus === 'saving' ? (
              <>
                <span className="spinner-small"></span>
                Saving...
              </>
            ) : (
              <>
                <FiSave />
                Save Changes
              </>
            )}
          </button>
        </div>
      </div>

      {saveStatus === 'success' && (
        <div className="save-success">
          <FiCheck />
          Settings saved successfully!
        </div>
      )}

      <div className="settings-container">
        <div className="settings-sidebar">
          <nav className="settings-nav">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="nav-icon">{tab.icon}</span>
                <span className="nav-label">{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="settings-content">
          <form onSubmit={handleSubmit}>
            {activeTab === 'general' && (
              <div className="settings-section">
                <h2 className="section-title">General Settings</h2>
                <p className="section-description">Configure your store's basic information and preferences</p>
                
                <div className="settings-grid">
                  <div className="form-group">
                    <label className="form-label">Store Name *</label>
                    <input
                      type="text"
                      name="storeName"
                      value={settings.storeName}
                      onChange={handleChange}
                      required
                      className="form-control"
                      placeholder="Enter your store name"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Store Email *</label>
                    <div className="input-with-icon">
                      <FiMail className="input-icon" />
                      <input
                        type="email"
                        name="storeEmail"
                        value={settings.storeEmail}
                        onChange={handleChange}
                        required
                        className="form-control"
                        placeholder="support@example.com"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="tel"
                      name="storePhone"
                      value={settings.storePhone}
                      onChange={handleChange}
                      className="form-control"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Default Currency *</label>
                    <select
                      name="currency"
                      value={settings.currency}
                      onChange={handleChange}
                      required
                      className="form-control"
                    >
                      {currencies.map((currency) => (
                        <option key={currency.code} value={currency.code}>
                          {currency.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Timezone *</label>
                    <select
                      name="timezone"
                      value={settings.timezone}
                      onChange={handleChange}
                      required
                      className="form-control"
                    >
                      {timezones.map((tz) => (
                        <option key={tz} value={tz}>
                          {tz}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Date Format *</label>
                    <select
                      name="dateFormat"
                      value={settings.dateFormat}
                      onChange={handleChange}
                      required
                      className="form-control"
                    >
                      <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                      <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                      <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="settings-section">
                <h2 className="section-title">Security Settings</h2>
                <p className="section-description">Manage your account security and authentication</p>
                
                <div className="security-grid">
                  <div className="password-form">
                    <h3 className="form-title">Change Password</h3>
                    
                    <div className="form-group">
                      <label className="form-label">Current Password</label>
                      <div className="password-input">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          name="currentPassword"
                          value={settings.currentPassword}
                          onChange={handleChange}
                          className="form-control"
                          placeholder="Enter current password"
                        />
                        <button
                          type="button"
                          className="password-toggle"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <FiEyeOff /> : <FiEye />}
                        </button>
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">New Password</label>
                      <div className="password-input">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          name="newPassword"
                          value={settings.newPassword}
                          onChange={handleChange}
                          className="form-control"
                          placeholder="Enter new password"
                        />
                      </div>
                      <div className="password-strength">
                        <div className="strength-bar">
                          <div className="strength-fill" style={{ width: '60%' }}></div>
                        </div>
                        <span className="strength-text">Medium strength</span>
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Confirm New Password</label>
                      <div className="password-input">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          name="confirmPassword"
                          value={settings.confirmPassword}
                          onChange={handleChange}
                          className="form-control"
                          placeholder="Confirm new password"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="security-options">
                    <h3 className="form-title">Security Options</h3>
                    
                    <div className="option-item">
                      <div className="option-info">
                        <h4>Two-Factor Authentication</h4>
                        <p>Add an extra layer of security to your account</p>
                      </div>
                      <label className="switch">
                        <input
                          type="checkbox"
                          name="twoFactorEnabled"
                          checked={settings.twoFactorEnabled}
                          onChange={handleChange}
                        />
                        <span className="slider"></span>
                      </label>
                    </div>

                    <div className="option-item">
                      <div className="option-info">
                        <h4>Login Notifications</h4>
                        <p>Get notified about new sign-ins to your account</p>
                      </div>
                      <label className="switch">
                        <input
                          type="checkbox"
                          name="loginNotifications"
                          checked={settings.loginNotifications}
                          onChange={handleChange}
                        />
                        <span className="slider"></span>
                      </label>
                    </div>

                    <div className="option-item">
                      <div className="option-info">
                        <h4>Session Timeout</h4>
                        <p>Automatically log out after period of inactivity</p>
                      </div>
                      <select
                        name="sessionTimeout"
                        value={settings.sessionTimeout}
                        onChange={handleChange}
                        className="timeout-select"
                      >
                        <option value="15">15 minutes</option>
                        <option value="30">30 minutes</option>
                        <option value="60">1 hour</option>
                        <option value="120">2 hours</option>
                        <option value="0">Never</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="settings-section">
                <h2 className="section-title">Notification Settings</h2>
                <p className="section-description">Configure how and when you receive notifications</p>
                
                <div className="notification-grid">
                  <div className="notification-group">
                    <h3 className="group-title">Email Notifications</h3>
                    
                    <div className="notification-item">
                      <div className="notification-info">
                        <h4>Order Notifications</h4>
                        <p>Receive emails for new orders, cancellations, and refunds</p>
                      </div>
                      <label className="switch">
                        <input
                          type="checkbox"
                          name="orderNotifications"
                          checked={settings.orderNotifications}
                          onChange={handleChange}
                        />
                        <span className="slider"></span>
                      </label>
                    </div>

                    <div className="notification-item">
                      <div className="notification-info">
                        <h4>Stock Alerts</h4>
                        <p>Get notified when products are running low in stock</p>
                      </div>
                      <label className="switch">
                        <input
                          type="checkbox"
                          name="stockNotifications"
                          checked={settings.stockNotifications}
                          onChange={handleChange}
                        />
                        <span className="slider"></span>
                      </label>
                    </div>

                    <div className="notification-item">
                      <div className="notification-info">
                        <h4>Marketing Emails</h4>
                        <p>Receive updates about new features and promotions</p>
                      </div>
                      <label className="switch">
                        <input
                          type="checkbox"
                          name="marketingEmails"
                          checked={settings.marketingEmails}
                          onChange={handleChange}
                        />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>

                  <div className="notification-group">
                    <h3 className="group-title">SMS Notifications</h3>
                    
                    <div className="notification-item">
                      <div className="notification-info">
                        <h4>SMS Alerts</h4>
                        <p>Receive important alerts via SMS</p>
                      </div>
                      <label className="switch">
                        <input
                          type="checkbox"
                          name="smsNotifications"
                          checked={settings.smsNotifications}
                          onChange={handleChange}
                        />
                        <span className="slider"></span>
                      </label>
                    </div>

                    <div className="sms-settings">
                      <div className="form-group">
                        <label className="form-label">Phone Number for SMS</label>
                        <input
                          type="tel"
                          className="form-control"
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="notification-group">
                    <h3 className="group-title">Push Notifications</h3>
                    
                    <div className="notification-item">
                      <div className="notification-info">
                        <h4>Browser Notifications</h4>
                        <p>Receive notifications in your browser</p>
                      </div>
                      <label className="switch">
                        <input
                          type="checkbox"
                          name="browserNotifications"
                          checked={true}
                          onChange={() => {}}
                        />
                        <span className="slider"></span>
                      </label>
                    </div>

                    <div className="notification-item">
                      <div className="notification-info">
                        <h4>Desktop Notifications</h4>
                        <p>Receive notifications on your desktop</p>
                      </div>
                      <label className="switch">
                        <input
                          type="checkbox"
                          name="desktopNotifications"
                          checked={false}
                          onChange={() => {}}
                        />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'payment' && (
              <div className="settings-section">
                <h2 className="section-title">Payment Settings</h2>
                <p className="section-description">Configure payment gateways and tax settings</p>
                
                <div className="payment-grid">
                  <div className="payment-gateways">
                    <h3 className="section-subtitle">Payment Gateways</h3>
                    
                    <div className="gateway-item">
                      <div className="gateway-info">
                        <div className="gateway-logo stripe">Stripe</div>
                        <div className="gateway-details">
                          <h4>Stripe</h4>
                          <p>Credit cards, Apple Pay, Google Pay</p>
                        </div>
                      </div>
                      <label className="switch">
                        <input
                          type="checkbox"
                          name="stripeEnabled"
                          checked={settings.stripeEnabled}
                          onChange={handleChange}
                        />
                        <span className="slider"></span>
                      </label>
                    </div>

                    <div className="gateway-item">
                      <div className="gateway-info">
                        <div className="gateway-logo paypal">PayPal</div>
                        <div className="gateway-details">
                          <h4>PayPal</h4>
                          <p>PayPal, Venmo, Credit Cards</p>
                        </div>
                      </div>
                      <label className="switch">
                        <input
                          type="checkbox"
                          name="paypalEnabled"
                          checked={settings.paypalEnabled}
                          onChange={handleChange}
                        />
                        <span className="slider"></span>
                      </label>
                    </div>

                    <div className="gateway-item">
                      <div className="gateway-info">
                        <div className="gateway-logo razorpay">Razorpay</div>
                        <div className="gateway-details">
                          <h4>Razorpay</h4>
                          <p>Indian payment gateway</p>
                        </div>
                      </div>
                      <label className="switch">
                        <input
                          type="checkbox"
                          name="razorpayEnabled"
                          checked={settings.razorpayEnabled}
                          onChange={handleChange}
                        />
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>

                  <div className="tax-settings">
                    <h3 className="section-subtitle">Tax Settings</h3>
                    
                    <div className="form-group">
                      <label className="form-label">Tax Rate (%)</label>
                      <div className="input-with-suffix">
                        <input
                          type="number"
                          name="taxRate"
                          value={settings.taxRate}
                          onChange={handleChange}
                          min="0"
                          max="100"
                          step="0.1"
                          className="form-control"
                        />
                        <span className="input-suffix">%</span>
                      </div>
                    </div>

                    <div className="checkbox-group">
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          name="currencyConversion"
                          checked={settings.currencyConversion}
                          onChange={handleChange}
                          className="checkbox-input"
                        />
                        <span className="checkbox-custom"></span>
                        Enable automatic currency conversion
                      </label>

                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          name="taxInclusive"
                          checked={true}
                          onChange={() => {}}
                          className="checkbox-input"
                        />
                        <span className="checkbox-custom"></span>
                        Prices include tax
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div className="settings-section">
                <h2 className="section-title">Appearance Settings</h2>
                <p className="section-description">Customize the look and feel of your store</p>
                
                <div className="appearance-grid">
                  <div className="logo-upload">
                    <h3 className="section-subtitle">Store Logo</h3>
                    <div className="upload-area" onClick={() => document.getElementById('logo-upload').click()}>
                      {settings.logo ? (
                        <img src={settings.logo} alt="Store Logo" className="logo-preview" />
                      ) : (
                        <>
                          <FiUpload className="upload-icon" />
                          <p>Click to upload logo</p>
                          <p className="upload-hint">Recommended: 200x60px PNG or SVG</p>
                        </>
                      )}
                      <input
                        type="file"
                        id="logo-upload"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        style={{ display: 'none' }}
                      />
                    </div>
                  </div>

                  <div className="theme-settings">
                    <h3 className="section-subtitle">Theme Settings</h3>
                    
                    <div className="theme-options">
                      <label className="theme-option">
                        <input
                          type="radio"
                          name="theme"
                          value="light"
                          checked={settings.theme === 'light'}
                          onChange={handleChange}
                          className="theme-input"
                        />
                        <div className="theme-preview light">
                          <div className="preview-header"></div>
                          <div className="preview-content"></div>
                        </div>
                        <span className="theme-label">Light</span>
                      </label>

                      <label className="theme-option">
                        <input
                          type="radio"
                          name="theme"
                          value="dark"
                          checked={settings.theme === 'dark'}
                          onChange={handleChange}
                          className="theme-input"
                        />
                        <div className="theme-preview dark">
                          <div className="preview-header"></div>
                          <div className="preview-content"></div>
                        </div>
                        <span className="theme-label">Dark</span>
                      </label>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Primary Color</label>
                      <div className="color-picker">
                        <input
                          type="color"
                          name="primaryColor"
                          value={settings.primaryColor}
                          onChange={handleChange}
                          className="color-input"
                        />
                        <span className="color-value">{settings.primaryColor}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'advanced' && (
              <div className="settings-section">
                <h2 className="section-title">Advanced Settings</h2>
                <p className="section-description">Configure advanced features and integrations</p>
                
                <div className="advanced-grid">
                  <div className="form-group">
                    <label className="form-label">API Key</label>
                    <div className="api-key-input">
                      <input
                        type="text"
                        value="sk_live_51Hx...X9vQ"
                        readOnly
                        className="form-control"
                      />
                      <button type="button" className="btn btn-secondary btn-sm">
                        Copy
                      </button>
                      <button type="button" className="btn btn-danger btn-sm">
                        Regenerate
                      </button>
                    </div>
                    <div className="form-text">Use this key to authenticate API requests</div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Webhook URL</label>
                    <input
                      type="url"
                      placeholder="https://your-domain.com/webhook"
                      className="form-control"
                    />
                    <div className="form-text">Receive real-time updates about your store</div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Backup Frequency</label>
                    <select className="form-control" defaultValue="daily">
                      <option value="hourly">Every Hour</option>
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="monthly">Monthly</option>
                    </select>
                  </div>

                  <div className="danger-zone">
                    <h3 className="danger-title">Danger Zone</h3>
                    <p className="danger-description">Irreversible and destructive actions</p>
                    
                    <div className="danger-actions">
                      <button type="button" className="btn btn-outline">
                        Export All Data
                      </button>
                      <button type="button" className="btn btn-outline">
                        Clear Cache
                      </button>
                      <button type="button" className="btn btn-danger">
                        Delete Store
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Settings;