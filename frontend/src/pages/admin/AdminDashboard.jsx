import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '../../context/ToastContext';
import api from '../../utils/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const fetchStats = async () => {
    setLoading(true);
    try {
      const response = await api.get('/admin/dashboard-stats');
      if (response.data.success) {
        setStats(response.data);
      }
    } catch (error) {
      console.error(error);
      showToast('Failed to load system dashboard statistics.', 'danger');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="fade-in">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h2 className="fw-bold mb-1">
            <span className="gradient-text">Admin Dashboard</span>
          </h2>
          <p className="text-muted mb-0">Monitor store listings, users, and rating activities system-wide.</p>
        </div>
        <button className="btn btn-outline-info py-2 px-3 d-flex align-items-center gap-2" onClick={fetchStats}>
          <i className="bi bi-arrow-clockwise"></i>
          <span>Refresh Stats</span>
        </button>
      </div>

      {/* Numerical Stats Widgets */}
      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="glass-card stat-card d-flex align-items-center justify-content-between p-4">
            <div>
              <span className="text-muted d-block small mb-1 text-uppercase fw-bold">Platform Users</span>
              <h1 className="fw-bold mb-1 display-5 text-white">{stats?.totalUsers || 0}</h1>
              <Link to="/admin/users" className="text-info text-decoration-none small fw-semibold">
                Manage Users <i className="bi bi-arrow-right-short"></i>
              </Link>
            </div>
            <div className="rounded-4 bg-primary p-3 d-flex align-items-center justify-content-center shadow" style={{ width: '64px', height: '64px' }}>
              <i className="bi bi-people-fill text-white fs-3"></i>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="glass-card stat-card d-flex align-items-center justify-content-between p-4">
            <div>
              <span className="text-muted d-block small mb-1 text-uppercase fw-bold">Active Stores</span>
              <h1 className="fw-bold mb-1 display-5 text-white">{stats?.totalStores || 0}</h1>
              <Link to="/admin/stores" className="text-info text-decoration-none small fw-semibold">
                Manage Stores <i className="bi bi-arrow-right-short"></i>
              </Link>
            </div>
            <div className="rounded-4 bg-success p-3 d-flex align-items-center justify-content-center shadow" style={{ width: '64px', height: '64px' }}>
              <i className="bi bi-shop-window text-white fs-3"></i>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="glass-card stat-card d-flex align-items-center justify-content-between p-4">
            <div>
              <span className="text-muted d-block small mb-1 text-uppercase fw-bold">Reviews Submitted</span>
              <h1 className="fw-bold mb-1 display-5 text-white">{stats?.totalRatings || 0}</h1>
              <span className="text-muted small">Rating lifecycle active</span>
            </div>
            <div className="rounded-4 bg-warning p-3 d-flex align-items-center justify-content-center shadow" style={{ width: '64px', height: '64px' }}>
              <i className="bi bi-star-fill text-dark fs-3"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Shortcuts & Control Section */}
      <h3 className="fw-bold mb-4">Control & Operations</h3>
      <div className="row g-4">
        <div className="col-md-6">
          <div className="glass-card h-100 p-4 d-flex flex-column justify-content-between">
            <div>
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="rounded-3 bg-secondary p-2 d-flex align-items-center justify-content-center">
                  <i className="bi bi-person-gear text-info fs-4"></i>
                </div>
                <h4 className="fw-bold mb-0">System Users Hub</h4>
              </div>
              <p className="text-muted">
                Search, inspect, and filter users by names, roles, addresses, and email details. 
                Investigate rating logs or audit stores owned by managers.
              </p>
            </div>
            <Link to="/admin/users" className="btn btn-primary w-100 py-2.5 mt-3 fw-semibold">
              <i className="bi bi-people me-1"></i> Open Users Hub
            </Link>
          </div>
        </div>

        <div className="col-md-6">
          <div className="glass-card h-100 p-4 d-flex flex-column justify-content-between">
            <div>
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="rounded-3 bg-secondary p-2 d-flex align-items-center justify-content-center">
                  <i className="bi bi-shop text-info fs-4"></i>
                </div>
                <h4 className="fw-bold mb-0">Stores & Owners Provisioning</h4>
              </div>
              <p className="text-muted">
                Register new store owners, provision new stores, register administrative or standard users, 
                and view the complete list of system stores.
              </p>
            </div>
            <Link to="/admin/stores" className="btn btn-outline-primary w-100 py-2.5 mt-3 fw-semibold">
              <i className="bi bi-shop me-1"></i> Open Stores Panel
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
