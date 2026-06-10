import React, { useState } from 'react';
import './Sidebar.css';

interface Badge {
  text: string;
  type: 'orange' | 'green' | 'pink';
}

interface MenuItem {
  id: string;
  label: string;
  iconName: string;
  badge?: Badge;
  hasSubmenu?: boolean;
  submenuItems?: { id: string; label: string }[];
}

interface MenuSection {
  title?: string;
  items: MenuItem[];
}

export const Sidebar: React.FC = () => {
  const [activeItem, setActiveItem] = useState<string>('procure-queues');
  const [activeSubItem, setActiveSubItem] = useState<string>('');
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({
    dashboard: false,
    'my-request': false,
    email: false,
    'file-manager': false,
    ecommerce: false,
    crm: false,
    'project-management': false,
  });

  const menuSections: MenuSection[] = [
    {
      items: [
        {
          id: 'dashboard',
          label: 'Dashboard',
          iconName: 'dashboard',
          badge: { text: '60', type: 'orange' },
          hasSubmenu: true,
          submenuItems: [
            { id: 'test1', label: 'test1' },
            { id: 'test2', label: 'test2' },
            { id: 'test3', label: 'test3' }
          ]
        },
        {
          id: 'my-request',
          label: 'My Request',
          iconName: 'my-request',
          hasSubmenu: true,
          submenuItems: [
            { id: 'req-all', label: 'All Requests' },
            { id: 'req-pending', label: 'Pending' },
            { id: 'req-approved', label: 'Approved' }
          ]
        },
        {
          id: 'approvals',
          label: 'Approvals',
          iconName: 'approvals',
        }
      ]
    },
    {
      title: 'PROCUREMENT',
      items: [
        {
          id: 'purchase-requests',
          label: 'Purchase Requests',
          iconName: 'purchase-requests',
        },
        {
          id: 'procure-queues',
          label: 'Procure Queues',
          iconName: 'procure-queues',
          badge: { text: '22', type: 'orange' },
        },
        {
          id: 'purchase-orders',
          label: 'Purchase Orders',
          iconName: 'purchase-orders',
        },
        {
          id: 'chat',
          label: 'Chat',
          iconName: 'chat',
        },
        {
          id: 'email',
          label: 'Email',
          iconName: 'email',
          badge: { text: '3', type: 'green' },
          hasSubmenu: true,
          submenuItems: [
            { id: 'test1', label: 'test1' },
            { id: 'test2', label: 'test2' },
            { id: 'test3', label: 'test3' }
          ]
        },
        {
          id: 'kanban-board',
          label: 'Kanban Board',
          iconName: 'kanban-board',
        },
        {
          id: 'file-manager',
          label: 'File Manager',
          iconName: 'file-manager',
          badge: { text: '3', type: 'pink' },
          hasSubmenu: true,
          submenuItems: [
            { id: 'test1', label: 'test1' },
            { id: 'test2', label: 'test2' },
            { id: 'test3', label: 'test3' }
          ]
        },
        {
          id: 'ecommerce',
          label: 'eCommerce',
          iconName: 'ecommerce',
          hasSubmenu: true,
          submenuItems: [
            { id: 'test1', label: 'test1' },
            { id: 'test2', label: 'test2' },
            { id: 'test3', label: 'test3' }
          ]
        },
        {
          id: 'crm',
          label: 'CRM',
          iconName: 'crm',
          hasSubmenu: true,
          submenuItems: [
            { id: 'test1', label: 'test1' },
            { id: 'test2', label: 'test2' },
            { id: 'test3', label: 'test3' }
          ]
        },
        {
          id: 'project-management',
          label: 'Project Management',
          iconName: 'project-management',
          hasSubmenu: true,
          submenuItems: [
            { id: 'test1', label: 'test1' },
            { id: 'test2', label: 'test2' },
            { id: 'test3', label: 'test3' }
          ]
        }
      ]
    }
  ];

  const toggleSubmenu = (itemId: string) => {
    setExpandedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const handleItemClick = (item: MenuItem) => {
    setActiveItem(item.id);
    if (item.hasSubmenu) {
      toggleSubmenu(item.id);
    } else {
      setActiveSubItem('');
    }
  };

  const renderIcon = (name: string) => {
    switch (name) {
      case 'dashboard':
        return (
          <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="9" rx="1" />
            <rect x="14" y="3" width="7" height="5" rx="1" />
            <rect x="14" y="12" width="7" height="9" rx="1" />
            <rect x="3" y="16" width="7" height="5" rx="1" />
          </svg>
        );
      case 'my-request':
        return (
          <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
          </svg>
        );
      case 'approvals':
        return (
          <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        );
      case 'purchase-requests':
        return (
          <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="12" y1="18" x2="8" y2="18" />
            <line x1="16" y1="14" x2="8" y2="14" />
          </svg>
        );
      case 'procure-queues':
        return (
          <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <line x1="9" y1="9" x2="17" y2="9" />
            <line x1="9" y1="13" x2="17" y2="13" />
            <line x1="9" y1="17" x2="17" y2="17" />
            <circle cx="6" cy="9" r="0.8" fill="currentColor" />
            <circle cx="6" cy="13" r="0.8" fill="currentColor" />
            <circle cx="6" cy="17" r="0.8" fill="currentColor" />
          </svg>
        );
      case 'purchase-orders':
        return (
          <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
        );
      case 'chat':
        return (
          <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        );
      case 'email':
        return (
          <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
        );
      case 'kanban-board':
        return (
          <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <line x1="9" y1="3" x2="9" y2="21" />
            <line x1="15" y1="3" x2="15" y2="21" />
          </svg>
        );
      case 'file-manager':
        return (
          <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
          </svg>
        );
      case 'ecommerce':
        return (
          <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
        );
      case 'crm':
        return (
          <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        );
      case 'project-management':
        return (
          <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
            <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
            <line x1="9" y1="12" x2="15" y2="12" />
            <line x1="9" y1="16" x2="15" y2="16" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <aside className="sidebar">
      {/* Sidebar Brand Header */}
      <div className="sidebar-brand">
        <div className="sidebar-logo">
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="2" y="2" width="10" height="10" rx="3.5" fill="currentColor" />
            <rect x="16" y="2" width="10" height="10" rx="3.5" fill="currentColor" />
            <rect x="2" y="16" width="10" height="10" rx="3.5" fill="currentColor" />
            <rect x="16" y="16" width="10" height="10" rx="3.5" fill="currentColor" />
          </svg>
        </div>
        <span className="sidebar-brand-name">Trezo</span>
      </div>

      {/* Sidebar Navigation */}
      <nav className="sidebar-nav">
        {menuSections.map((section, sectionIdx) => (
          <div key={sectionIdx} className="sidebar-section">
            {section.title && (
              <h5 className="sidebar-section-title">{section.title}</h5>
            )}
            <ul className="sidebar-menu-list">
              {section.items.map(item => {
                const isItemActive = activeItem === item.id;
                const isExpanded = expandedItems[item.id] || false;

                return (
                  <li key={item.id} className={`sidebar-menu-item-container ${isItemActive ? 'active' : ''}`}>
                    <div
                      className={`sidebar-menu-item ${isItemActive ? 'active' : ''}`}
                      onClick={() => handleItemClick(item)}
                    >
                      <div className="sidebar-menu-item-left">
                        {renderIcon(item.iconName)}
                        <span className="sidebar-menu-item-label">{item.label}</span>
                      </div>
                      
                      <div className="sidebar-menu-item-right">
                        {item.badge && (
                          <span className={`sidebar-badge badge-${item.badge.type}`}>
                            {item.badge.text}
                          </span>
                        )}
                        {item.hasSubmenu && (
                          <svg
                            className={`submenu-arrow ${isExpanded ? 'open' : ''}`}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="9 18 15 12 9 6" />
                          </svg>
                        )}
                      </div>
                    </div>

                    {/* Submenu rendering */}
                    {item.hasSubmenu && item.submenuItems && (
                      <ul className={`sidebar-submenu-list ${isExpanded ? 'open' : ''}`}>
                        {item.submenuItems.map(subItem => {
                          const isSubActive = activeSubItem === subItem.id;
                          return (
                            <li
                              key={subItem.id}
                              className={`sidebar-submenu-item ${isSubActive ? 'active' : ''}`}
                              onClick={() => {
                                setActiveItem(item.id);
                                setActiveSubItem(subItem.id);
                              }}
                            >
                              <span className="submenu-bullet" />
                              <span className="submenu-label">{subItem.label}</span>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
};
