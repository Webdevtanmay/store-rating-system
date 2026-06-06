import React from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminHeader = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getBreadcrumb = () => {
    const path = location.pathname;
    if (path.startsWith('/admin/users/')) return 'User Profile Details';
    if (path === '/admin/users') return 'Users Directory';
    if (path === '/admin/stores') return 'Stores Panel';
    return 'Console Overview';
  };

  return (
    <header 
      className="navbar navbar-expand navbar-dark sticky-top p-3" 
      style={{ 
        background: 'var(--bg-secondary)', 
        borderBottom: '1px solid var(--glass-border)',
        height: '70px'
      }}
    >
      <div className="container-fluid d-flex justify-content-between align-items-center">
        {/* Breadcrumb Info */}
        <div className="d-flex align-items-center">
          <i className="bi bi-folder2-open text-info me-2 fs-5"></i>
          <span className="text-white fw-bold fs-5">{getBreadcrumb()}</span>
        </div>

        {/* Right Controls */}
        <div className="d-flex align-items-center gap-3">
          {/* Dashboard Quick Badge */}
          <span className="badge bg-danger rounded-pill px-2.5 py-1.5 fs-8 text-uppercase border border-dark">
            System Live
          </span>
          
          <div className="dropdown">
            <button 
              className="btn btn-outline-secondary dropdown-toggle d-flex align-items-center gap-2 py-1.5 px-3 fw-medium text-white-50 border-0" 
              type="button" 
              id="headerDropdown" 
              data-bs-toggle="dropdown" 
              aria-expanded="false"
            >
              <i className="bi bi-person-badge fs-5 text-info"></i>
              <span>Hi, Admin</span>
            </button>
            <ul className="dropdown-menu dropdown-menu-end dropdown-menu-dark p-2" aria-labelledby="headerDropdown" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: '12px' }}>
              <li>
                <Link className="dropdown-item py-2 px-3 d-flex align-items-center gap-2 rounded" to="/profile">
                  <i className="bi bi-person-gear text-info"></i>
                  <span>Profile Config</span>
                </Link>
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
      </div>
    </header>
  );
};

export default AdminHeader;
