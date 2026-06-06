import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';
import api from '../../utils/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const UserDetails = () => {
  const { id } = useParams();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const fetchUserDetails = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/admin/users/${id}`);
      if (response.data.success) {
        setUserData(response.data.user);
      }
    } catch (error) {
      console.error(error);
      const msg = error.response?.data?.message || 'Failed to load user profile details.';
      showToast(msg, 'danger');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserDetails();
  }, [id]);

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <i 
          key={i} 
          className={`bi ${i <= rating ? 'bi-star-fill text-warning' : 'bi-star text-muted'} me-0.5`}
        ></i>
      );
    }
    return <div className="d-inline-flex">{stars}</div>;
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!userData) {
    return (
      <div className="glass-card text-center py-5 fade-in">
        <i className="bi bi-person-x fs-1 text-danger mb-3 d-block"></i>
        <h3 className="fw-bold">User Not Found</h3>
        <p className="text-muted">The requested user profile ID could not be loaded.</p>
        <Link to="/admin/users" className="btn btn-primary mt-3">
          <i className="bi bi-arrow-left me-1"></i> Back to Directory
        </Link>
      </div>
    );
  }

  const { name, email, role, address, createdAt, ratings = [], stores = [] } = userData;

  return (
    <div className="fade-in">
      {/* Back link */}
      <div className="mb-4">
        <Link to="/admin/users" className="text-info text-decoration-none fw-semibold d-inline-flex align-items-center gap-1">
          <i className="bi bi-arrow-left"></i>
          <span>Back to Users Directory</span>
        </Link>
      </div>

      <div className="row g-4">
        {/* User Card info */}
        <div className="col-lg-4">
          <div className="glass-card h-100 text-center py-5">
            <div className="d-inline-flex align-items-center justify-content-center rounded-circle gradient-bg p-3 mb-3 shadow">
              <i className="bi bi-person-circle fs-1 text-white"></i>
            </div>
            <h3 className="fw-bold mb-1">{name}</h3>
            <span className="badge bg-info text-capitalize py-2 px-3 fs-7 mb-4 rounded-pill">
              {role.toLowerCase().replace('_', ' ')}
            </span>

            <hr style={{ borderColor: 'var(--glass-border)' }} />

            <div className="text-start mt-4 px-3">
              <div className="mb-3">
                <span className="text-muted d-block small fw-bold">User ID</span>
                <span className="fw-semibold text-white">#{id}</span>
              </div>
              <div className="mb-3">
                <span className="text-muted d-block small fw-bold">Email Address</span>
                <span className="fw-semibold text-white">{email}</span>
              </div>
              <div className="mb-3">
                <span className="text-muted d-block small fw-bold">Physical Address</span>
                <span className="fw-semibold text-white">{address || 'Not Provided'}</span>
              </div>
              <div className="mb-3">
                <span className="text-muted d-block small fw-bold">Registration Date</span>
                <span className="fw-semibold text-white">
                  {new Date(createdAt).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* User Activity log (Ratings / Stores) */}
        <div className="col-lg-8">
          {role === 'USER' && (
            <div className="glass-card h-100 p-0 overflow-hidden">
              <div className="p-4 border-bottom" style={{ borderColor: 'var(--glass-border) !important' }}>
                <h4 className="fw-bold mb-0">Ratings Activity Log ({ratings.length})</h4>
              </div>

              {ratings.length === 0 ? (
                <div className="text-center py-5">
                  <i className="bi bi-star-half fs-2 text-muted mb-2 d-block"></i>
                  <p className="text-muted">This user has not submitted any store ratings yet.</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table custom-table mb-0">
                    <thead>
                      <tr>
                        <th>Store Name</th>
                        <th>Rating Score</th>
                        <th>Submission Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ratings.map((rate) => (
                        <tr key={rate.id}>
                          <td className="fw-bold">{rate.store?.name}</td>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              {renderStars(rate.rating)}
                              <span className="fw-bold text-warning">{rate.rating}</span>
                            </div>
                          </td>
                          <td className="text-muted small">
                            {new Date(rate.createdAt).toLocaleDateString(undefined, {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {role === 'STORE_OWNER' && (
            <div className="glass-card h-100 p-0 overflow-hidden">
              <div className="p-4 border-bottom" style={{ borderColor: 'var(--glass-border) !important' }}>
                <h4 className="fw-bold mb-0">Owned Stores ({stores.length})</h4>
              </div>

              {stores.length === 0 ? (
                <div className="text-center py-5">
                  <i className="bi bi-shop fs-2 text-muted mb-2 d-block"></i>
                  <p className="text-muted">No stores are currently assigned to this owner.</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table custom-table mb-0">
                    <thead>
                      <tr>
                        <th>Store Name</th>
                        <th>Contact Email</th>
                        <th>Address</th>
                        <th>Average Rating</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stores.map((store) => (
                        <tr key={store.id}>
                          <td className="fw-bold">{store.name}</td>
                          <td>{store.email}</td>
                          <td className="small">{store.address}</td>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              {renderStars(Math.round(store.averageRating || 0))}
                              <span className="fw-bold text-warning small">{store.averageRating || '0.0'}</span>
                              <span className="text-muted small">({store.totalRatings || 0} reviews)</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {role === 'ADMIN' && (
            <div className="glass-card h-100 d-flex align-items-center justify-content-center py-5">
              <div className="text-center">
                <i className="bi bi-shield-check fs-1 text-info mb-3 d-block"></i>
                <h4 className="fw-semibold">System Administrator</h4>
                <p className="text-muted max-w-md mx-auto">
                  Administrator profiles govern store provisioning, user registrations, and system configurations. 
                  They do not rate stores directly or manage individual stores.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
