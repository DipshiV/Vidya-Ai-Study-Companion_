import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import authService from '../services/authService';

const DashboardLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const username = authService.getUsername();
  const role = authService.getRole();

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const getRoleColor = () => {
    switch (role) {
      case 'STUDENT':
        return 'text-info';
      case 'TEACHER':
        return 'text-warning';
      case 'ADMIN':
        return 'text-danger';
      default:
        return 'text-light';
    }
  };

  const getRoleIcon = () => {
    switch (role) {
      case 'STUDENT':
        return 'fas fa-user-graduate';
      case 'TEACHER':
        return 'fas fa-chalkboard-teacher';
      case 'ADMIN':
        return 'fas fa-user-shield';
      default:
        return 'fas fa-user';
    }
  };

  const getSidebarItems = () => {
    switch (role) {
      case 'STUDENT':
        return [
          {
            title: 'Study Materials',
            icon: 'fas fa-book',
            path: '/student/dashboard',
            active: location.pathname === '/student/dashboard'
          },
          {
            title: 'My Summaries',
            icon: 'fas fa-file-alt',
            path: '/student/summaries',
            active: location.pathname === '/student/summaries'
          },
         
          {
            title: 'Give Feedback',
            icon: 'fas fa-comment',
            path: '/student/feedback',
            active: location.pathname === '/student/feedback'
          },
          {
            title: 'Change Password',
            icon: 'fas fa-key',
            path: '/student/password',
            active: location.pathname === '/student/password'
          }
        ];
      case 'TEACHER':
        return [
          {
            title: 'My Materials',
            icon: 'fas fa-book',
            path: '/teacher/dashboard',
            active: location.pathname === '/teacher/dashboard'
          },
          {
            title: 'Upload Material',
            icon: 'fas fa-upload',
            path: '/teacher/upload',
            active: location.pathname === '/teacher/upload'
          },
          {
            title: 'Student Feedback',
            icon: 'fas fa-comments',
            path: '/teacher/feedback',
            active: location.pathname === '/teacher/feedback'
          },
          {
            title: 'Change Password',
            icon: 'fas fa-key',
            path: '/teacher/password',
            active: location.pathname === '/teacher/password'
          }
        ];
      case 'ADMIN':
        return [
          {
            title: 'User Management',
            icon: 'fas fa-users',
            path: '/admin/dashboard',
            active: location.pathname === '/admin/dashboard'
          },
          {
            title: 'Add Teacher',
            icon: 'fas fa-plus',
            path: '/admin/add-teacher',
            active: location.pathname === '/admin/add-teacher'
          },
          {
            title: 'System Feedback',
            icon: 'fas fa-comments',
            path: '/admin/feedback',
            active: location.pathname === '/admin/feedback'
          },
          {
            title: 'Change Password',
            icon: 'fas fa-key',
            path: '/admin/change-password',
            active: location.pathname === '/admin/change-password'
          },
          {
            title: 'System Info',
            icon: 'fas fa-cogs',
            path: '/admin/system',
            active: location.pathname === '/admin/system'
          }
        ];
      default:
        return [];
    }
  };

  const getExternalLinks = () => {
    // Only show Contact Us and About Us for students and teachers
    if (role === 'STUDENT' || role === 'TEACHER') {
      return [
        {
          title: 'Contact Us',
          icon: 'fas fa-envelope',
          path: '/contact',
          external: true
        },
        {
          title: 'About Us',
          icon: 'fas fa-info-circle',
          path: '/about',
          external: true
        }
      ];
    }
    return [];
  };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <div className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          <div className="user-info">
            <div className="user-avatar">
              <i className={`${getRoleIcon()} ${getRoleColor()}`}></i>
            </div>
            {!sidebarCollapsed && (
              <div className="user-details">
                <h6 className="username">{username}</h6>
                <span className={`role-badge ${getRoleColor()}`}>{role}</span>
              </div>
            )}
          </div>
          <button
            className="sidebar-toggle"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            <i className={`fas fa-${sidebarCollapsed ? 'bars' : 'times'}`}></i>
          </button>
        </div>

        <nav className="sidebar-nav">
          <ul className="nav-list">
            {getSidebarItems().map((item, index) => (
              <li key={index} className="nav-item">
                <Link
                  to={item.path}
                  className={`nav-link ${item.active ? 'active' : ''}`}
                >
                  <i className={item.icon}></i>
                  {!sidebarCollapsed && <span>{item.title}</span>}
                </Link>
              </li>
            ))}
          </ul>

          {/* External Links */}
          {getExternalLinks().length > 0 && (
            <>
              <div className="nav-divider"></div>
              <ul className="nav-list">
                {getExternalLinks().map((item, index) => (
                  <li key={index} className="nav-item">
                    <a
                      href={item.path}
                      className="nav-link external-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className={item.icon}></i>
                      {!sidebarCollapsed && <span>{item.title}</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt"></i>
            {!sidebarCollapsed && <span>Logout</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="content-wrapper">
          {children}
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout; 