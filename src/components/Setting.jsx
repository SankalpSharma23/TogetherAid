// Settings.jsx
import React, { useState, useEffect } from 'react';
import { 
  FaBell, 
  FaShieldAlt, 
  FaGlobe, 
  FaUser,
  FaMapMarkerAlt,
  FaUsers,
  FaSearch,
  FaExchangeAlt,
  FaSave,
  FaSignOutAlt,
  FaEnvelope,
  FaPhone,
  FaUserCircle,
  FaLock,
  FaTrash
} from 'react-icons/fa';
import Navbar from './navbar';
import Footer from './Footer';
import './Style/Setting.css';

const Settings = () => {
  const [settings, setSettings] = useState({
    // Map Settings
    showAidPoints: true,
    showCommunityResources: true,
    showShelters: false,
    autoCenterMap: true,
    mapRefreshRate: 30,
    
    // Community Settings
    allowMessages: true,
    showInCommunity: true,
    joinPublicGroups: false,
    communityNotifications: true,
    
    // Missing Persons Alerts
    missingAlerts: true,
    alertRadius: 50,
    urgentAlertsOnly: false,
    
    // Barter Settings
    showBarterOffers: true,
    barterRadius: 25,
    autoExpireOffers: true,
    barterNotifications: true,
    
    // Privacy & Account
    profileVisibility: 'community',
    locationSharing: true,
    language: 'en',
    emailNotifications: true,

    // Account Settings
    username: 'john_doe',
    email: 'john@example.com',
    phone: '+1 234 567 8900',
    emailVerified: true,
    phoneVerified: false
  });

  const [activeTab, setActiveTab] = useState('map');
  const [animatedElements, setAnimatedElements] = useState(new Set());

  useEffect(() => {
    const handleScroll = () => {
      const elements = document.querySelectorAll('.glass-card, .setting-group, .sidebar-tab, .btn-primary, .btn-secondary');
      elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < window.innerHeight * 0.8 && !animatedElements.has(element)) {
          element.classList.add('animate-in');
          setAnimatedElements(prev => new Set(prev).add(element));
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [animatedElements]);

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSave = () => {
    localStorage.setItem('togetherAidSettings', JSON.stringify(settings));
    
    const saveBtn = document.querySelector('.save-btn');
    if (saveBtn) {
      saveBtn.classList.add('pulse');
      setTimeout(() => saveBtn.classList.remove('pulse'), 600);
    }
  };

  const handleReset = () => {
    if (window.confirm('Reset all settings to default values?')) {
      setSettings({
        showAidPoints: true,
        showCommunityResources: true,
        showShelters: false,
        autoCenterMap: true,
        mapRefreshRate: 30,
        allowMessages: true,
        showInCommunity: true,
        joinPublicGroups: false,
        communityNotifications: true,
        missingAlerts: true,
        alertRadius: 50,
        urgentAlertsOnly: false,
        showBarterOffers: true,
        barterRadius: 25,
        autoExpireOffers: true,
        barterNotifications: true,
        profileVisibility: 'community',
        locationSharing: true,
        language: 'en',
        emailNotifications: true,
        username: 'john_doe',
        email: 'john@example.com',
        phone: '+1 234 567 8900',
        emailVerified: true,
        phoneVerified: false
      });
    }
  };

  const tabs = [
    { id: 'map', label: 'Map', icon: <FaMapMarkerAlt /> },
    { id: 'community', label: 'Community', icon: <FaUsers /> },
    { id: 'missing', label: 'Missing', icon: <FaSearch /> },
    { id: 'barter', label: 'Barter', icon: <FaExchangeAlt /> },
    { id: 'privacy', label: 'Privacy', icon: <FaShieldAlt /> },
    { id: 'account', label: 'Account', icon: <FaUser /> }
  ];

  return (
    <div className="settings-page">
      <Navbar />
      
      <div className="settings-container">
        {/* Glass Card Container */}
        <div className="glass-card animate-in">
          <div className="settings-header">
            <div className="header-content">
              <h1>Settings</h1>
              <p>Configure your Together Aid experience</p>
            </div>
            
            <div className="header-actions">
              <button className="btn-secondary" onClick={handleReset}>
                Reset Defaults
              </button>
              <button className="btn-primary save-btn" onClick={handleSave}>
                <FaSave /> Save Changes
              </button>
            </div>
          </div>

          <div className="settings-layout">
            {/* Sidebar Navigation */}
            <div className="settings-sidebar">
              {tabs.map((tab, index) => (
                <button
                  key={tab.id}
                  className={`sidebar-tab ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <span className="tab-icon">{tab.icon}</span>
                  <span className="tab-label">{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Main Content */}
            <div className="settings-content">
              {/* Map Settings */}
              {activeTab === 'map' && (
                <div className="tab-content">
                  <h2>Map Settings</h2>
                  
                  <div className="setting-group animate-in">
                    <h3>Map Display</h3>
                    
                    <div className="setting-item toggle-item">
                      <div className="toggle-label">
                        <span>Show Aid Points</span>
                        <p>Display aid locations and resources on map</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={settings.showAidPoints}
                          onChange={(e) => handleSettingChange('showAidPoints', e.target.checked)}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>

                    <div className="setting-item toggle-item">
                      <div className="toggle-label">
                        <span>Show Community Resources</span>
                        <p>Display community centers and gathering points</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={settings.showCommunityResources}
                          onChange={(e) => handleSettingChange('showCommunityResources', e.target.checked)}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>

                    <div className="setting-item toggle-item">
                      <div className="toggle-label">
                        <span>Show Shelters</span>
                        <p>Display emergency shelters and safe locations</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={settings.showShelters}
                          onChange={(e) => handleSettingChange('showShelters', e.target.checked)}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>

                    <div className="setting-item toggle-item">
                      <div className="toggle-label">
                        <span>Auto-center Map</span>
                        <p>Automatically center map on your location</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={settings.autoCenterMap}
                          onChange={(e) => handleSettingChange('autoCenterMap', e.target.checked)}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>

                    <div className="setting-item">
                      <label>Map Refresh Rate (seconds)</label>
                      <select 
                        value={settings.mapRefreshRate}
                        onChange={(e) => handleSettingChange('mapRefreshRate', parseInt(e.target.value))}
                        className="setting-select"
                      >
                        <option value={15}>15 seconds</option>
                        <option value={30}>30 seconds</option>
                        <option value={60}>1 minute</option>
                        <option value={300}>5 minutes</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Community Settings */}
              {activeTab === 'community' && (
                <div className="tab-content">
                  <h2>Community Settings</h2>
                  
                  <div className="setting-group animate-in">
                    <h3>Community Features</h3>
                    
                    <div className="setting-item toggle-item">
                      <div className="toggle-label">
                        <span>Allow Direct Messages</span>
                        <p>Allow other community members to message you</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={settings.allowMessages}
                          onChange={(e) => handleSettingChange('allowMessages', e.target.checked)}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>

                    <div className="setting-item toggle-item">
                      <div className="toggle-label">
                        <span>Show in Community Directory</span>
                        <p>Make your profile visible to other community members</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={settings.showInCommunity}
                          onChange={(e) => handleSettingChange('showInCommunity', e.target.checked)}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>

                    <div className="setting-item toggle-item">
                      <div className="toggle-label">
                        <span>Join Public Groups Automatically</span>
                        <p>Automatically join public community groups in your area</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={settings.joinPublicGroups}
                          onChange={(e) => handleSettingChange('joinPublicGroups', e.target.checked)}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>

                    <div className="setting-item toggle-item">
                      <div className="toggle-label">
                        <span>Community Notifications</span>
                        <p>Receive notifications for community updates</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={settings.communityNotifications}
                          onChange={(e) => handleSettingChange('communityNotifications', e.target.checked)}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Missing Persons Settings */}
              {activeTab === 'missing' && (
                <div className="tab-content">
                  <h2>Missing Persons Alerts</h2>
                  
                  <div className="setting-group animate-in">
                    <h3>Alert Preferences</h3>
                    
                    <div className="setting-item toggle-item">
                      <div className="toggle-label">
                        <span>Enable Missing Persons Alerts</span>
                        <p>Receive alerts for missing persons in your area</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={settings.missingAlerts}
                          onChange={(e) => handleSettingChange('missingAlerts', e.target.checked)}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>

                    <div className="setting-item">
                      <label>Alert Radius (kilometers)</label>
                      <select 
                        value={settings.alertRadius}
                        onChange={(e) => handleSettingChange('alertRadius', parseInt(e.target.value))}
                        className="setting-select"
                      >
                        <option value={10}>10 km</option>
                        <option value={25}>25 km</option>
                        <option value={50}>50 km</option>
                        <option value={100}>100 km</option>
                        <option value={250}>250 km</option>
                      </select>
                    </div>

                    <div className="setting-item toggle-item">
                      <div className="toggle-label">
                        <span>Urgent Alerts Only</span>
                        <p>Only receive alerts for urgent missing persons cases</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={settings.urgentAlertsOnly}
                          onChange={(e) => handleSettingChange('urgentAlertsOnly', e.target.checked)}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Barter Settings */}
              {activeTab === 'barter' && (
                <div className="tab-content">
                  <h2>Barter Settings</h2>
                  
                  <div className="setting-group animate-in">
                    <h3>Barter Preferences</h3>
                    
                    <div className="setting-item toggle-item">
                      <div className="toggle-label">
                        <span>Show Barter Offers</span>
                        <p>Display barter opportunities in your area</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={settings.showBarterOffers}
                          onChange={(e) => handleSettingChange('showBarterOffers', e.target.checked)}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>

                    <div className="setting-item">
                      <label>Barter Search Radius (kilometers)</label>
                      <select 
                        value={settings.barterRadius}
                        onChange={(e) => handleSettingChange('barterRadius', parseInt(e.target.value))}
                        className="setting-select"
                      >
                        <option value={5}>5 km</option>
                        <option value={10}>10 km</option>
                        <option value={25}>25 km</option>
                        <option value={50}>50 km</option>
                      </select>
                    </div>

                    <div className="setting-item toggle-item">
                      <div className="toggle-label">
                        <span>Auto-expire Old Offers</span>
                        <p>Automatically hide barter offers older than 30 days</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={settings.autoExpireOffers}
                          onChange={(e) => handleSettingChange('autoExpireOffers', e.target.checked)}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>

                    <div className="setting-item toggle-item">
                      <div className="toggle-label">
                        <span>Barter Notifications</span>
                        <p>Notify me about new barter opportunities</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={settings.barterNotifications}
                          onChange={(e) => handleSettingChange('barterNotifications', e.target.checked)}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Privacy Settings */}
              {activeTab === 'privacy' && (
                <div className="tab-content">
                  <h2>Privacy & Account</h2>
                  
                  <div className="setting-group animate-in">
                    <h3>Privacy Settings</h3>
                    
                    <div className="setting-item">
                      <label>Profile Visibility</label>
                      <select 
                        value={settings.profileVisibility}
                        onChange={(e) => handleSettingChange('profileVisibility', e.target.value)}
                        className="setting-select"
                      >
                        <option value="public">Public - Anyone can see</option>
                        <option value="community">Community - Members only</option>
                        <option value="private">Private - Only you</option>
                      </select>
                    </div>

                    <div className="setting-item toggle-item">
                      <div className="toggle-label">
                        <span>Location Sharing</span>
                        <p>Allow location access for map features and local alerts</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={settings.locationSharing}
                          onChange={(e) => handleSettingChange('locationSharing', e.target.checked)}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                  </div>

                  <div className="setting-group animate-in">
                    <h3>Notification Preferences</h3>
                    
                    <div className="setting-item toggle-item">
                      <div className="toggle-label">
                        <span>Email Notifications</span>
                        <p>Receive important updates via email</p>
                      </div>
                      <label className="toggle-switch">
                        <input
                          type="checkbox"
                          checked={settings.emailNotifications}
                          onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
                        />
                        <span className="toggle-slider"></span>
                      </label>
                    </div>
                  </div>

                  <div className="setting-group animate-in">
                    <h3>Language</h3>
                    
                    <div className="setting-item">
                      <label>Language</label>
                      <select 
                        value={settings.language}
                        onChange={(e) => handleSettingChange('language', e.target.value)}
                        className="setting-select"
                      >
                        <option value="en">English</option>
                        <option value="es">Spanish</option>
                        <option value="fr">French</option>
                        <option value="hi">Hindi</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Account Settings */}
              {activeTab === 'account' && (
                <div className="tab-content">
                  <h2>Account Settings</h2>
                  
                  <div className="setting-group animate-in">
                    <h3>Profile Information</h3>
                    
                    <div className="account-profile">
                      <div className="profile-avatar">
                        <FaUserCircle />
                      </div>
                      <div className="profile-info">
                        <h4>{settings.username}</h4>
                        <p>Community Member</p>
                      </div>
                    </div>

                    <div className="setting-item">
                      <label>Username</label>
                      <div className="input-with-icon">
                        <FaUser />
                        <input 
                          type="text" 
                          value={settings.username}
                          onChange={(e) => handleSettingChange('username', e.target.value)}
                          className="setting-input"
                        />
                      </div>
                    </div>

                    <div className="setting-item">
                      <label>Email Address</label>
                      <div className="input-with-icon">
                        <FaEnvelope />
                        <input 
                          type="email" 
                          value={settings.email}
                          onChange={(e) => handleSettingChange('email', e.target.value)}
                          className="setting-input"
                        />
                        <span className="verification-badge verified">
                          Verified
                        </span>
                      </div>
                    </div>

                    <div className="setting-item">
                      <label>Phone Number</label>
                      <div className="input-with-icon">
                        <FaPhone />
                        <input 
                          type="tel" 
                          value={settings.phone}
                          onChange={(e) => handleSettingChange('phone', e.target.value)}
                          className="setting-input"
                        />
                        <span className="verification-badge unverified">
                          Verify
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="setting-group animate-in">
                    <h3>Security</h3>
                    
                    <div className="setting-item">
                      <button className="btn-security">
                        <FaLock />
                        Change Password
                      </button>
                    </div>

                    <div className="setting-item">
                      <button className="btn-security">
                        <FaShieldAlt />
                        Two-Factor Authentication
                        <span className="security-status">Not enabled</span>
                      </button>
                    </div>
                  </div>

                  <div className="setting-group animate-in danger-zone">
                    <h3>Danger Zone</h3>
                    
                    <div className="setting-item">
                      <button className="btn-danger">
                        <FaSignOutAlt />
                        Sign Out All Devices
                      </button>
                    </div>

                    <div className="setting-item">
                      <button className="btn-danger destructive">
                        <FaTrash />
                        Delete Account
                        <span>This action cannot be undone</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Settings;