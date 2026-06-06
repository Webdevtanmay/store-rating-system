import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';
import api from '../../utils/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const UsersManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filtering States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [role, setRole] = useState('');
  
  // Sorting States
  const [sortBy, setSortBy] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  
  // Pagination States
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);

  const { showToast } = useToast();

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await api.get('/admin/users', {
        params: {
          name,
          email,
          address,
          role,
          sortBy,
          sortOrder,
          page,
          limit: 10
        }
      });
      if (response.data.success) {
        setUsers(response.data.users);
        setTotalPages(response.data.pagination.totalPages);
        setTotalUsers(response.data.pagination.total);
      }
    } catch (error) {
      console.error(error);
      showToast('Failed to load users directory.', 'danger');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPage(1);
  }, [name, email, address, role, sortBy, sortOrder]);

  useEffect(() => {
    fetchUsers();
  }, [page, name, email, address, role, sortBy, sortOrder]);

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const renderSortIcon = (field) => {
    if (sortBy !== field) return <i className="bi bi-arrow-down-up ms-1 small text-muted"></i>;
    return sortOrder === 'asc' 
      ? <i className="bi bi-caret-up-fill ms-1 text-info"></i>
      : <i className="bi bi-caret-down-fill ms-1 text-info"></i>;
  };

  const clearFilters = () => {
    setName('');
    setEmail('');
    setAddress('');
    setRole('');
    setSortBy('');
    setSortOrder('asc');
  };

  const getRoleBadgeClass = (userRole) => {
    if (userRole === 'ADMIN') return 'bg-danger';
    if (userRole === 'STORE_OWNER') return 'bg-info text-dark';
    return 'bg-secondary';
  };

  return (
    <div className="fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h2 className="fw-bold mb-1">
            <span className="gradient-text">Users Directory</span>
          </h2>
          <p className="text-muted mb-0">Search, audit, and filter user profiles registered in the system.</p>
        </div>
        <div className="badge bg-secondary py-2 px-3 fs-6 rounded-pill border border-dark">
          Total Registered: {totalUsers}
        </div>
      </div>

      {/* Filter Options Panel */}
      <div className="glass-card mb-4 p-4">
        <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
          <i className="bi bi-funnel-fill text-info"></i>
          <span>Filter Criteria</span>
        </h5>
        <div className="row g-3">
          <div className="col-md-3">
            <label className="form-label small">Search by Name</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="e.g. John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <label className="form-label small">Search by Email</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="e.g. email@domain.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <label className="form-label small">Search by Address</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="e.g. New York"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>
          <div className="col-md-3">
            <label className="form-label small">Select System Role</label>
            <select 
              className="form-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="">All Roles</option>
              <option value="ADMIN">ADMIN</option>
              <option value="STORE_OWNER">STORE_OWNER</option>
              <option value="USER">USER</option>
            </select>
          </div>
        </div>
        {(name || email || address || role) && (
          <div className="d-flex justify-content-end mt-3">
            <button className="btn btn-outline-secondary btn-sm py-1.5 px-3 rounded-pill" onClick={clearFilters}>
              <i className="bi bi-x-circle me-1"></i> Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Users Table */}
      {loading ? (
        <LoadingSpinner />
      ) : users.length === 0 ? (
        <div className="glass-card text-center py-5">
          <i className="bi bi-people fs-1 text-muted mb-3 d-block"></i>
          <h4 className="fw-semibold">No Users Found</h4>
          <p className="text-muted">No users matched the search filters you defined.</p>
        </div>
      ) : (
        <>
          <div className="glass-card p-0 overflow-hidden mb-4">
            <div className="table-responsive">
              <table className="table custom-table mb-0">
                <thead>
                  <tr>
                    <th onClick={() => handleSort('name')} style={{ cursor: 'pointer', userSelect: 'none' }}>Name {renderSortIcon('name')}</th>
                    <th onClick={() => handleSort('email')} style={{ cursor: 'pointer', userSelect: 'none' }}>Email {renderSortIcon('email')}</th>
                    <th onClick={() => handleSort('role')} style={{ cursor: 'pointer', userSelect: 'none' }}>Role {renderSortIcon('role')}</th>
                    <th onClick={() => handleSort('address')} style={{ cursor: 'pointer', userSelect: 'none' }}>Address {renderSortIcon('address')}</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <div className="avatar rounded-circle bg-secondary d-flex align-items-center justify-content-center fw-bold text-info" style={{ width: '36px', height: '36px', fontSize: '0.85rem' }}>
                            {item.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <span className="fw-bold d-block">{item.name}</span>
                            <span className="text-muted small">ID: #{item.id}</span>
                          </div>
                        </div>
                      </td>
                      <td>{item.email}</td>
                      <td>
                        <span className={`badge ${getRoleBadgeClass(item.role)} py-1.5 px-3 fs-7 rounded-pill text-uppercase`}>
                          {item.role.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="text-truncate" style={{ maxWidth: '200px' }} title={item.address}>{item.address || '-'}</td>
                      <td className="text-end">
                        <Link to={`/admin/users/${item.id}`} className="btn btn-sm btn-outline-info rounded-pill py-1.5 px-3 fw-semibold">
                          <i className="bi bi-eye me-1"></i> View Details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="d-flex justify-content-center">
              <nav>
                <ul className="pagination shadow rounded">
                  <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                    <button className="page-link py-2 px-3" onClick={() => setPage(p => Math.max(p - 1, 1))}>
                      Prev
                    </button>
                  </li>
                  {[...Array(totalPages)].map((_, i) => (
                    <li key={i} className={`page-item ${page === i + 1 ? 'active' : ''}`}>
                      <button className="page-link py-2 px-3.5" onClick={() => setPage(i + 1)}>
                        {i + 1}
                      </button>
                    </li>
                  ))}
                  <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
                    <button className="page-link py-2 px-3" onClick={() => setPage(p => Math.min(p + 1, totalPages))}>
                      Next
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default UsersManagement;
