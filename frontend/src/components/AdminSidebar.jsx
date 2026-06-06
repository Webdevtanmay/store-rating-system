import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminSidebar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div 
      className="d-flex flex-column flex-shrink-0 p-3 text-white" 
      style={{ 
        width: '260px', 
        background: 'var(--bg-secondary)', 
        borderRight: '1px solid var(--glass-border)',
        minHeight: '100vh'
      }}
    >
      {/* Brand logo */}
      <NavLink to="/admin/dashboard" className="d-flex align-items-center mb-4 me-md-auto text-white text-decoration-none gap-2 px-2">
        <i className="bi bi-shield-lock-fill text-info fs-3"></i>
        <span className="fs-4 fw-bold gradient-text">Console</span>
      </NavLink>
      
      <hr className="my-2" style={{ backgroundColor: 'var(--glass-border)', height: '1px', border: 'none' }} />
      
      {/* Navigation Links */}
      <ul className="nav nav-pills flex-column mb-auto gap-1">
        <li className="nav-item">
          <NavLink 
            to="/admin/dashboard" 
            className={({ isActive }) => `nav-link py-2.5 px-3 rounded-3 d-flex align-items-center gap-3 ${isActive ? 'active gradient-bg text-white' : 'text-muted'}`}
            style={{ transition: 'var(--transition-smooth)' }}
          >
            <i className="bi bi-speedometer2 fs-5"></i>
            <span>Dashboard</span>
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/admin/users" 
            className={({ isActive }) => `nav-link py-2.5 px-3 rounded-3 d-flex align-items-center gap-3 ${isActive ? 'active gradient-bg text-white' : 'text-muted'}`}
            style={{ transition: 'var(--transition-smooth)' }}
          >
            <i className="bi bi-people fs-5"></i>
            <span>Users Hub</span>
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/admin/stores" 
            className={({ isActive }) => `nav-link py-2.5 px-3 rounded-3 d-flex align-items-center gap-3 ${isActive ? 'active gradient-bg text-white' : 'text-muted'}`}
            style={{ transition: 'var(--transition-smooth)' }}
          >
            <i className="bi bi-shop fs-5"></i>
            <span>Stores Panel</span>
          </NavLink>
        </li>
      </ul>
      
      <hr style={{ backgroundColor: 'var(--glass-border)', height: '1px', border: 'none' }} />

      {/* Footer Profile Dropdown */}
      <div className="dropdown">
        <button 
          className="btn btn-link text-white dropdown-toggle d-flex align-items-center gap-2 p-2 w-100 text-decoration-none" 
          id="sidebarUserDropdown" 
          data-bs-toggle="dropdown" 
          aria-expanded="false"
        >
          <div className="avatar rounded-circle bg-info text-dark d-flex align-items-center justify-content-center fw-bold shadow" style={{ width: '36px', height: '36px' }}>
            A
          </div>
          <div className="text-start flex-grow-1" style={{ minWidth: 0 }}>
            <span className="fw-bold d-block text-truncate small">{user?.name}</span>
            <span className="text-muted d-block small" style={{ fontSize: '0.75rem' }}>Administrator</span>
          </div>
        </button>
        <ul className="dropdown-menu dropdown-menu-dark dropdown-menu-end shadow p-2" aria-labelledby="sidebarUserDropdown" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: '12px', width: '220px' }}>
          <li>
            <NavLink className="dropdown-item py-2 px-3 d-flex align-items-center gap-2 rounded" to="/profile">
              <i className="bi bi-person-gear text-info"></i>
              <span>My Profile</span>
            </NavLink>
          </li>
          <li><hr className="dropdown-divider" style={{ backgroundColor: 'var(--glass-border)' }} /></li>
          <li>
            <button className="dropdown-item py-2 px-3 d-flex align-items-center gap-2 rounded text-danger fw-semibold" onClick={handleLogout}>
              <i className="bi bi-box-arrow-right"></i>
              <span>Logout</span>
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default AdminSidebar;
