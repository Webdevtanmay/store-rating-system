import React, { useState, useEffect } from 'react';
import { useToast } from '../../context/ToastContext';
import api from '../../utils/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const StoreManagement = () => {
  const [stores, setStores] = useState([]);
  const [owners, setOwners] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Add User Form State
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [userPassword, setUserPassword] = useState('');
  const [userAddress, setUserAddress] = useState('');
  const [userRole, setUserRole] = useState('USER');
  const [submittingUser, setSubmittingUser] = useState(false);

  // Add Store Form State
  const [storeName, setStoreName] = useState('');
  const [storeEmail, setStoreEmail] = useState('');
  const [storeAddress, setStoreAddress] = useState('');
  const [storeOwnerId, setStoreOwnerId] = useState('');
  const [submittingStore, setSubmittingStore] = useState(false);

  const { showToast } = useToast();

  // Store Filtering, Sorting, Pagination states
  const [searchName, setSearchName] = useState('');
  const [searchEmail, setSearchEmail] = useState('');
  const [searchAddress, setSearchAddress] = useState('');
  const [storeSortBy, setStoreSortBy] = useState('');
  const [storeSortOrder, setStoreSortOrder] = useState('asc');
  const [storePage, setStorePage] = useState(1);
  const [storeTotalPages, setStoreTotalPages] = useState(1);
  const [storeTotalCount, setStoreTotalCount] = useState(0);

  const fetchStores = async () => {
    setLoading(true);
    try {
      const storeRes = await api.get('/admin/stores', {
        params: {
          name: searchName,
          email: searchEmail,
          address: searchAddress,
          sortBy: storeSortBy,
          sortOrder: storeSortOrder,
          page: storePage,
          limit: 5
        }
      });
      if (storeRes.data.success) {
        setStores(storeRes.data.stores);
        setStoreTotalPages(storeRes.data.pagination.totalPages);
        setStoreTotalCount(storeRes.data.pagination.total);
      }
    } catch (error) {
      console.error(error);
      showToast('Failed to fetch stores.', 'danger');
    } finally {
      setLoading(false);
    }
  };

  const fetchOwners = async () => {
    try {
      const ownersRes = await api.get('/admin/users', {
        params: { role: 'STORE_OWNER', limit: 100 }
      });
      if (ownersRes.data.success) {
        setOwners(ownersRes.data.users);
      }
    } catch (error) {
      console.error(error);
      showToast('Failed to fetch store owners.', 'danger');
    }
  };

  useEffect(() => {
    fetchOwners();
  }, []);

  useEffect(() => {
    setStorePage(1);
  }, [searchName, searchEmail, searchAddress, storeSortBy, storeSortOrder]);

  useEffect(() => {
    fetchStores();
  }, [storePage, searchName, searchEmail, searchAddress, storeSortBy, storeSortOrder]);

  const handleStoreSort = (field) => {
    if (storeSortBy === field) {
      setStoreSortOrder(storeSortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setStoreSortBy(field);
      setStoreSortOrder('asc');
    }
  };

  const renderStoreSortIcon = (field) => {
    if (storeSortBy !== field) return <i className="bi bi-arrow-down-up ms-1 small text-muted"></i>;
    return storeSortOrder === 'asc' 
      ? <i className="bi bi-caret-up-fill ms-1 text-info"></i>
      : <i className="bi bi-caret-down-fill ms-1 text-info"></i>;
  };

  const clearStoreFilters = () => {
    setSearchName('');
    setSearchEmail('');
    setSearchAddress('');
    setStoreSortBy('');
    setStoreSortOrder('asc');
  };

  const handleAddUser = async (e) => {
    e.preventDefault();

    if (!userName || !userEmail || !userPassword || !userAddress || !userRole) {
      showToast('Please fill in all user fields', 'warning');
      return;
    }

    if (userName.length < 20 || userName.length > 60) {
      showToast('Name must be between 20 and 60 characters', 'warning');
      return;
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,16}$/;
    if (!passwordRegex.test(userPassword)) {
      showToast('Password must be 8-16 chars with an uppercase letter and a special character', 'warning');
      return;
    }

    setSubmittingUser(true);
    try {
      const response = await api.post('/admin/add-user', {
        name: userName,
        email: userEmail,
        password: userPassword,
        address: userAddress,
        role: userRole
      });

      if (response.data.success) {
        showToast(`User registered successfully as ${userRole}!`, 'success');
        setUserName('');
        setUserEmail('');
        setUserPassword('');
        setUserAddress('');
        setUserRole('USER');
        
        // Refresh owners list in case a new owner was added
        fetchOwners();
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to add user.';
      showToast(msg, 'danger');
    } finally {
      setSubmittingUser(false);
    }
  };

  const handleAddStore = async (e) => {
    e.preventDefault();

    if (!storeName || !storeEmail || !storeAddress || !storeOwnerId) {
      showToast('Please fill in all store fields', 'warning');
      return;
    }

    setSubmittingStore(true);
    try {
      const response = await api.post('/admin/add-store', {
        name: storeName,
        email: storeEmail,
        address: storeAddress,
        ownerId: parseInt(storeOwnerId)
      });

      if (response.data.success) {
        showToast('Store created and assigned successfully!', 'success');
        setStoreName('');
        setStoreEmail('');
        setStoreAddress('');
        setStoreOwnerId('');
        
        // Refresh stores list
        fetchStores();
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to add store.';
      showToast(msg, 'danger');
    } finally {
      setSubmittingStore(false);
    }
  };

  return (
    <div className="fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">
            <span className="gradient-text">Store & Users Provisioning</span>
          </h2>
          <p className="text-muted mb-0">Register system users, create stores, and configure store owners.</p>
        </div>
      </div>

      <div className="row g-4 mb-5">
        {/* Register User / Store Owner Form */}
        <div className="col-lg-6">
          <div className="glass-card h-100">
            <h4 className="fw-bold mb-4 d-flex align-items-center gap-2">
              <i className="bi bi-person-plus text-info"></i>
              <span>Register System User</span>
            </h4>
            <form onSubmit={handleAddUser}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Full Name</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="e.g. Timothy Vance"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    required 
                  />
                  <small className="form-text text-muted">20-60 characters</small>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Email Address</label>
                  <input 
                    type="email" 
                    className="form-control" 
                    placeholder="name@example.com"
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    required 
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Temporary Password</label>
                  <input 
                    type="password" 
                    className="form-control" 
                    placeholder="••••••••"
                    value={userPassword}
                    onChange={(e) => setUserPassword(e.target.value)}
                    required 
                  />
                  <small className="form-text text-muted">8-16 chars, Uppercase, Special char</small>
                </div>
                <div className="col-md-6">
                  <label className="form-label">Assign System Role</label>
                  <select 
                    className="form-select"
                    value={userRole}
                    onChange={(e) => setUserRole(e.target.value)}
                  >
                    <option value="USER">USER (Standard Rater)</option>
                    <option value="STORE_OWNER">STORE_OWNER (Manager)</option>
                    <option value="ADMIN">ADMIN (System Administrator)</option>
                  </select>
                </div>
                <div className="col-12">
                  <label className="form-label">Physical Address</label>
                  <textarea 
                    className="form-control" 
                    rows="2"
                    placeholder="123 Admin Lane, Cyber City"
                    value={userAddress}
                    onChange={(e) => setUserAddress(e.target.value)}
                    required 
                  ></textarea>
                </div>
              </div>
              <button 
                type="submit" 
                className="btn btn-primary w-100 py-2.5 mt-4 d-flex align-items-center justify-content-center gap-2"
                disabled={submittingUser}
              >
                {submittingUser ? (
                  <span className="spinner-border spinner-border-sm" role="status"></span>
                ) : (
                  <>
                    <i className="bi bi-person-check-fill"></i>
                    <span>Register User</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Add Store Form */}
        <div className="col-lg-6">
          <div className="glass-card h-100">
            <h4 className="fw-bold mb-4 d-flex align-items-center gap-2">
              <i className="bi bi-shop text-info"></i>
              <span>Create Store Listing</span>
            </h4>
            <form onSubmit={handleAddStore}>
              <div className="mb-3">
                <label className="form-label">Store Name</label>
                <input 
                  type="text" 
                  className="form-control" 
                  placeholder="e.g. Cyberdine Coffee & Bites"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  required 
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Store Contact Email</label>
                <input 
                  type="email" 
                  className="form-control" 
                  placeholder="contact@cyberdinecoffee.com"
                  value={storeEmail}
                  onChange={(e) => setStoreEmail(e.target.value)}
                  required 
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Assign Store Owner</label>
                <select 
                  className="form-select"
                  value={storeOwnerId}
                  onChange={(e) => setStoreOwnerId(e.target.value)}
                  required
                >
                  <option value="">-- Select Store Owner --</option>
                  {owners.map((owner) => (
                    <option key={owner.id} value={owner.id}>
                      {owner.name} ({owner.email}) - ID #{owner.id}
                    </option>
                  ))}
                </select>
                <small className="form-text text-muted">
                  Only users with the role <strong>STORE_OWNER</strong> will appear in this dropdown list.
                </small>
              </div>
              <div className="mb-3">
                <label className="form-label">Store Address</label>
                <textarea 
                  className="form-control" 
                  rows="2"
                  placeholder="Suite 404, Silicon Boulevard, Tech District"
                  value={storeAddress}
                  onChange={(e) => setStoreAddress(e.target.value)}
                  required 
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="btn btn-primary w-100 py-2.5 mt-2 d-flex align-items-center justify-content-center gap-2"
                disabled={submittingStore}
              >
                {submittingStore ? (
                  <span className="spinner-border spinner-border-sm" role="status"></span>
                ) : (
                  <>
                    <i className="bi bi-shop-window"></i>
                    <span>Create Store</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Stores List */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold mb-0">Active System Stores</h3>
        <div className="badge bg-secondary py-2 px-3 fs-7 rounded-pill border border-dark">
          Total Stores: {storeTotalCount}
        </div>
      </div>

      {/* Filter and search for Stores */}
      <div className="glass-card mb-4 p-4">
        <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
          <i className="bi bi-funnel-fill text-info"></i>
          <span>Search & Filter Stores</span>
        </h5>
        <div className="row g-3">
          <div className="col-md-4">
            <label className="form-label small">Store Name</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Search by store name..."
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label small">Store Email</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Search by store email..."
              value={searchEmail}
              onChange={(e) => setSearchEmail(e.target.value)}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label small">Store Address</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Search by store address..."
              value={searchAddress}
              onChange={(e) => setSearchAddress(e.target.value)}
            />
          </div>
        </div>
        {(searchName || searchEmail || searchAddress || storeSortBy) && (
          <div className="d-flex justify-content-end mt-3">
            <button className="btn btn-outline-secondary btn-sm py-1.5 px-3 rounded-pill" onClick={clearStoreFilters}>
              <i className="bi bi-x-circle me-1"></i> Clear Filters
            </button>
          </div>
        )}
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : stores.length === 0 ? (
        <div className="glass-card text-center py-5">
          <i className="bi bi-shop fs-1 text-muted mb-3 d-block"></i>
          <h4 className="fw-semibold">No Stores Found</h4>
          <p className="text-muted">No stores matched the filters you defined.</p>
        </div>
      ) : (
        <>
          <div className="glass-card p-0 overflow-hidden mb-4">
            <div className="table-responsive">
              <table className="table custom-table mb-0">
                <thead>
                  <tr>
                    <th onClick={() => handleStoreSort('name')} style={{ cursor: 'pointer', userSelect: 'none' }}>Store Name {renderStoreSortIcon('name')}</th>
                    <th onClick={() => handleStoreSort('email')} style={{ cursor: 'pointer', userSelect: 'none' }}>Store Email {renderStoreSortIcon('email')}</th>
                    <th>Owner Details</th>
                    <th onClick={() => handleStoreSort('address')} style={{ cursor: 'pointer', userSelect: 'none' }}>Address {renderStoreSortIcon('address')}</th>
                    <th onClick={() => handleStoreSort('rating')} style={{ cursor: 'pointer', userSelect: 'none' }}>Overall Rating {renderStoreSortIcon('rating')}</th>
                  </tr>
                </thead>
                <tbody>
                  {stores.map((store) => (
                    <tr key={store.id}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <div className="avatar rounded-circle bg-secondary d-flex align-items-center justify-content-center text-info" style={{ width: '36px', height: '36px' }}>
                            <i className="bi bi-shop"></i>
                          </div>
                          <div>
                            <span className="fw-bold d-block">{store.name}</span>
                            <span className="text-muted small">Store ID: #{store.id}</span>
                          </div>
                        </div>
                      </td>
                      <td>{store.email}</td>
                      <td>
                        <div>
                          <span className="fw-semibold d-block">{store.owner?.name}</span>
                          <span className="text-muted small">{store.owner?.email} (ID #{store.owner?.id})</span>
                        </div>
                      </td>
                      <td>{store.address}</td>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <div className="d-inline-flex">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <i key={s} className={`bi ${s <= Math.round(store.overallRating) ? 'bi-star-fill text-warning' : 'bi-star text-muted'} me-0.5 small`}></i>
                            ))}
                          </div>
                          <span className="fw-bold text-warning small">{store.overallRating || '0.0'}</span>
                          <span className="text-muted small">({store.totalRatings || 0})</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Store list pagination */}
          {storeTotalPages > 1 && (
            <div className="d-flex justify-content-center mt-4">
              <nav>
                <ul className="pagination shadow rounded">
                  <li className={`page-item ${storePage === 1 ? 'disabled' : ''}`}>
                    <button className="page-link py-2 px-3" onClick={() => setStorePage(p => Math.max(p - 1, 1))}>
                      Prev
                    </button>
                  </li>
                  {[...Array(storeTotalPages)].map((_, i) => (
                    <li key={i} className={`page-item ${storePage === i + 1 ? 'active' : ''}`}>
                      <button className="page-link py-2 px-3.5" onClick={() => setStorePage(i + 1)}>
                        {i + 1}
                      </button>
                    </li>
                  ))}
                  <li className={`page-item ${storePage === storeTotalPages ? 'disabled' : ''}`}>
                    <button className="page-link py-2 px-3" onClick={() => setStorePage(p => Math.min(p + 1, storeTotalPages))}>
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

export default StoreManagement;
