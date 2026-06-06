import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg sticky-top navbar-dark py-3" style={{ background: 'var(--bg-secondary)', borderBottom: '1px solid var(--glass-border)' }}>
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center fw-bold fs-4 text-white" to="/">
          <i className="bi bi-star-fill text-info me-2"></i>
          <span className="gradient-text">RateMaster</span>
        </Link>
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav" 
          aria-controls="navbarNav" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {user && (
              <>
                {user.role === 'ADMIN' && (
                  <>
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/admin/dashboard">
                        <i className="bi bi-speedometer2 me-1"></i> Dashboard
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/admin/users">
                        <i className="bi bi-people me-1"></i> Users
                      </NavLink>
                    </li>
                    <li className="nav-item">
                      <NavLink className="nav-link" to="/admin/stores">
                        <i className="bi bi-shop me-1"></i> Stores
                      </NavLink>
                    </li>
                  </>
                )}
                {user.role === 'STORE_OWNER' && (
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/owner/dashboard">
                      <i className="bi bi-speedometer2 me-1"></i> Owner Dashboard
                    </NavLink>
                  </li>
                )}
                {user.role === 'USER' && (
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/user/dashboard">
                      <i className="bi bi-grid-3x3-gap me-1"></i> Stores list
                    </NavLink>
                  </li>
                )}
              </>
            )}
          </ul>

          <div className="d-flex align-items-center">
            {user ? (
              <div className="dropdown">
                <button 
                  className="btn btn-outline-info dropdown-toggle d-flex align-items-center gap-2 py-2 px-3 fw-medium" 
                  type="button" 
                  id="userDropdown" 
                  data-bs-toggle="dropdown" 
                  aria-expanded="false"
                  style={{ borderRadius: '10px' }}
                >
                  <i className="bi bi-person-circle fs-5"></i>
                  <span>Hi, {user.name.split(' ')[0]}</span>
                  <span className="badge bg-secondary text-capitalize" style={{ fontSize: '0.75rem' }}>{user.role.toLowerCase().replace('_', ' ')}</span>
                </button>
                <ul className="dropdown-menu dropdown-menu-end dropdown-menu-dark p-2" aria-labelledby="userDropdown" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: '12px' }}>
                  <li>
                    <Link className="dropdown-item py-2 px-3 d-flex align-items-center gap-2 rounded" to="/profile">
                      <i className="bi bi-person-gear"></i>
                      <span>My Profile</span>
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
            ) : (
              <div className="d-flex gap-2">
                <Link className="btn btn-outline-primary" to="/login">Login</Link>
                <Link className="btn btn-primary" to="/register">Register</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
