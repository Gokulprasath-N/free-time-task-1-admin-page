import React, { useState } from 'react';
import './App.css';
import { Sidebar } from './components/Sidebar';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'pending' | 'converted'>('pending');
  const [warehouseFilter, setWarehouseFilter] = useState('All');
  const [departmentFilter, setDepartmentFilter] = useState('All');

  const [items, setItems] = useState([
    {
      id: 'PR-2026-C024',
      title: 'Raw Material Purchase',
      priority: 'High Priority',
      priorityColor: '#eab308', // Yellow flag
      priorityBg: '#fef9c3',
      iconBg: '#fffbeb',
      iconColor: '#eab308',
      department: 'Food Technologist',
      warehouse: 'Zenvayal Salem',
      requiredDate: '22 May 2026',
      checked: false,
    },
    {
      id: 'PR-2026-C023',
      title: 'System Oriented Purchase',
      priority: 'Medium Priority',
      priorityColor: '#3b82f6', // Blue flag
      priorityBg: '#dbeafe',
      iconBg: '#eff6ff',
      iconColor: '#3b82f6',
      department: 'Software Team',
      warehouse: 'Zenvayal Erode',
      requiredDate: '20 May 2026',
      checked: false,
    }
  ]);

  const toggleCheck = (id: string) => {
    setItems(items.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="main-content">
        
        {/* Top Header Bar */}
        <header className="top-header">
          <div className="top-header-left">
            <button className="menu-toggle-btn" aria-label="Toggle Menu">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            <div className="search-bar-container">
              <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                placeholder="Search here....."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
          </div>

          <div className="top-header-right">
            {/* Theme Toggle Indicator */}
            <button className="header-icon-btn" aria-label="Theme Mode">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#ea580c' }}>
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            </button>

            {/* Grid menu icon */}
            <button className="header-icon-btn" aria-label="Quick Actions">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
            </button>

            {/* Notifications icon */}
            <button className="header-icon-btn notification-badge-btn" aria-label="Notifications">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <span className="dot-notification" />
            </button>

            {/* User profile dropdown */}
            <div className="user-profile-widget">
              <div className="avatar-circle">
                <span className="avatar-initials">P</span>
              </div>
              <span className="profile-name">Pradeep</span>
              <svg className="caret-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>

            {/* Settings Icon */}
            <button className="header-icon-btn" aria-label="Settings">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
              </svg>
            </button>
          </div>
        </header>

        {/* Content Container */}
        <div className="content-body">
          
          {/* Page Title Header */}
          <div className="page-header">
            <h1 className="page-title">Procure Queues</h1>
            <p className="page-subtitle">Review approved request items and convert them into purchase orders</p>
          </div>

          {/* Main Card View */}
          <div className="dashboard-card">
            
            {/* Card Controls Header (Tabs + Selectors) */}
            <div className="card-header-controls">
              
              {/* Tabs */}
              <div className="card-tabs">
                <button
                  className={`tab-btn ${activeTab === 'pending' ? 'active' : ''}`}
                  onClick={() => setActiveTab('pending')}
                >
                  Pending Item List
                  <span className="tab-badge text-orange">02</span>
                </button>
                <button
                  className={`tab-btn ${activeTab === 'converted' ? 'active' : ''}`}
                  onClick={() => setActiveTab('converted')}
                >
                  Converted Item List
                  <span className="tab-badge text-grey">19</span>
                </button>
              </div>

              {/* Selectors / Filters */}
              <div className="card-filters">
                <div className="filter-group">
                  <label className="filter-label">Warehouse: </label>
                  <select
                    value={warehouseFilter}
                    onChange={(e) => setWarehouseFilter(e.target.value)}
                    className="filter-select"
                  >
                    <option value="All">All</option>
                    <option value="Salem">Zenvayal Salem</option>
                    <option value="Erode">Zenvayal Erode</option>
                  </select>
                </div>

                <div className="filter-group">
                  <label className="filter-label">Department: </label>
                  <select
                    value={departmentFilter}
                    onChange={(e) => setDepartmentFilter(e.target.value)}
                    className="filter-select"
                  >
                    <option value="All">All</option>
                    <option value="Food">Food Technologist</option>
                    <option value="Software">Software Team</option>
                  </select>
                </div>
              </div>

            </div>

            {/* List / Table Area */}
            <div className="items-list-container">
              {activeTab === 'pending' ? (
                <div className="items-list">
                  {items.map(item => (
                    <div key={item.id} className={`item-row ${item.checked ? 'row-selected' : ''}`}>
                      
                      {/* Checkbox */}
                      <div className="row-col col-check">
                        <label className="checkbox-container">
                          <input
                            type="checkbox"
                            checked={item.checked}
                            onChange={() => toggleCheck(item.id)}
                          />
                          <span className="checkmark-box" />
                        </label>
                      </div>

                      {/* Icon & Title Info */}
                      <div className="row-col col-info">
                        <div className="item-icon-wrapper" style={{ backgroundColor: item.iconBg, color: item.iconColor }}>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <polyline points="14 2 14 8 20 8" />
                            <line x1="16" y1="13" x2="8" y2="13" />
                            <line x1="16" y1="17" x2="8" y2="17" />
                          </svg>
                        </div>
                        <div className="item-details">
                          <div className="item-title-row">
                            <span className="item-title">{item.title}</span>
                            <span className="priority-tag" style={{ color: item.priorityColor, backgroundColor: item.priorityBg }}>
                              <svg className="flag-icon" width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                                <line x1="4" y1="22" x2="4" y2="15" stroke="currentColor" strokeWidth="2" />
                              </svg>
                              {item.priority}
                            </span>
                          </div>
                          <span className="item-id">{item.id}</span>
                        </div>
                      </div>

                      {/* Department */}
                      <div className="row-col col-department">
                        <span className="meta-label">Department</span>
                        <span className="meta-value">{item.department}</span>
                      </div>

                      {/* Warehouse */}
                      <div className="row-col col-warehouse">
                        <span className="meta-label">Warehouse</span>
                        <span className="meta-value">{item.warehouse}</span>
                      </div>

                      {/* Required Date */}
                      <div className="row-col col-date">
                        <span className="meta-label">Required Date</span>
                        <span className="meta-value">{item.requiredDate}</span>
                      </div>

                      {/* Action Dropdown Menu */}
                      <div className="row-col col-actions">
                        <button className="row-actions-btn" aria-label="Row Actions">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="6 9 12 15 18 9" />
                          </svg>
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <p>No converted items found.</p>
                </div>
              )}
            </div>

            {/* Card Footer Controls */}
            <div className="card-footer">
              <span className="footer-stats">Showing 10 of 30 results</span>
              <button className="show-more-btn">Show More</button>
            </div>

          </div>

        </div>

        {/* Global Footer */}
        <footer className="global-footer">
          <p className="footer-credits">
            © <span className="brand-accent">Trezo</span> is Proudly Owned by <a href="https://envytheme.com" target="_blank" rel="noopener noreferrer" className="credits-link">EnvyTheme</a>
          </p>
        </footer>

      </main>
    </div>
  );
}

export default App;
