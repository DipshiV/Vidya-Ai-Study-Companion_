import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import authService from '../services/authService';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthenticated = authService.isAuthenticated();
  const username = authService.getUsername();
  const role = authService.getRole();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const getDashboardLink = () => {
    switch (role) {
      case 'STUDENT': return '/student/dashboard';
      case 'TEACHER': return '/teacher/dashboard';
      case 'ADMIN': return '/admin/dashboard';
      default: return '/login';
    }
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

  // Hide navbar on login, register, and dashboard pages
  const hideNavbar = () => {
    const dashboardPaths = ['/login', '/register', '/student/dashboard', '/teacher/dashboard', '/admin/dashboard', '/student/generate-summary', '/teacher/upload-material'];
    return dashboardPaths.some(path => location.pathname.startsWith(path));
  };

  if (hideNavbar()) {
    return null;
  }

  return (
    <nav className={`navbar navbar-expand-lg fixed-top ${isScrolled ? 'navbar-scrolled' : 'navbar-transparent'}`}>
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <div className="brand-icon me-2">
            <i className="fas fa-graduation-cap"></i>
          </div>
          <span className="brand-text">Vidya AI</span>
        </Link>
        
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className={`nav-link ${location.pathname === '/' ? 'active' : ''}`} to="/">
                <i className="fas fa-home me-1"></i> Home
              </Link>
            </li>
            {isAuthenticated && role === 'STUDENT' && (
              <>
                <li className="nav-item">
                  <Link className={`nav-link ${location.pathname === '/student/dashboard' ? 'active' : ''}`} to="/student/dashboard">
                    <i className="fas fa-tachometer-alt me-1"></i> Dashboard
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className={`nav-link ${location.pathname === '/student/generate-summary' ? 'active' : ''}`} to="/student/generate-summary">
                    <i className="fas fa-magic me-1"></i> Generate Summary
                  </Link>
                </li>
              </>
            )}
            {isAuthenticated && role === 'TEACHER' && (
              <>
                <li className="nav-item">
                  <Link className={`nav-link ${location.pathname === '/teacher/dashboard' ? 'active' : ''}`} to="/teacher/dashboard">
                    <i className="fas fa-tachometer-alt me-1"></i> Dashboard
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className={`nav-link ${location.pathname === '/teacher/upload-material' ? 'active' : ''}`} to="/teacher/upload-material">
                    <i className="fas fa-upload me-1"></i> Upload Material
                  </Link>
                </li>
              </>
            )}
            {isAuthenticated && role === 'ADMIN' && (
              <>
                <li className="nav-item">
                  <Link className={`nav-link ${location.pathname === '/admin/dashboard' ? 'active' : ''}`} to="/admin/dashboard">
                    <i className="fas fa-tachometer-alt me-1"></i> Dashboard
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/admin/dashboard">
                    <i className="fas fa-tags me-1"></i> Manage Tags
                  </Link>
                </li>
              </>
            )}
          </ul>
          
          <ul className="navbar-nav">
            {isAuthenticated ? (
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle d-flex align-items-center" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  <div className="user-avatar me-2">
                    <i className={`${getRoleIcon()} ${getRoleColor()}`}></i>
                  </div>
                  <div className="user-info">
                    <span className="username">{username}</span>
                    <small className={`role-badge ${getRoleColor()}`}>{role}</small>
                  </div>
                </a>
                <ul className="dropdown-menu dropdown-menu-end">
                  <li><Link className="dropdown-item" to={getDashboardLink()}><i className="fas fa-tachometer-alt me-2"></i> Dashboard</Link></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><button className="dropdown-item text-danger" onClick={handleLogout}><i className="fas fa-sign-out-alt me-2"></i> Logout</button></li>
                </ul>
              </li>
            ) : (
              <li className="nav-item">
                <Link className="nav-link btn btn-primary btn-sm" to="/login">
                  <i className="fas fa-sign-in-alt me-1"></i> Login
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 