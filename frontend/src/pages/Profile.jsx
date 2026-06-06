import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../utils/api';

const Profile = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePasswordChange = async (e) => {
    e.preventDefault();

    if (!currentPassword || !newPassword || !confirmPassword) {
      showToast('All password fields are required', 'warning');
      return;
    }

    if (newPassword !== confirmPassword) {
      showToast('New passwords do not match', 'warning');
      return;
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,16}$/;
    if (!passwordRegex.test(newPassword)) {
      showToast('New password must be 8-16 characters with an uppercase letter and a special character', 'warning');
      return;
    }

    setLoading(true);
    try {
      const response = await api.put('/auth/change-password', {
        currentPassword,
        newPassword,
      });

      if (response.data.success) {
        showToast('Password changed successfully!', 'success');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to change password. Please check current password.';
      showToast(message, 'danger');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row g-4 fade-in">
      {/* Profile Details Column */}
      <div className="col-lg-6">
        <div className="glass-card h-100">
          <h3 className="fw-bold mb-4 d-flex align-items-center gap-2">
            <i className="bi bi-person-badge text-info"></i>
            <span>Account Details</span>
          </h3>

          <div className="mb-4 text-center py-4 rounded" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)' }}>
            <div className="d-inline-flex align-items-center justify-content-center rounded-circle gradient-bg p-3 mb-3 shadow">
              <i className="bi bi-person-circle fs-1 text-white"></i>
            </div>
            <h4 className="fw-bold mb-1">{user?.name}</h4>
            <span className="badge bg-info text-capitalize py-2 px-3 fs-7" style={{ borderRadius: '20px' }}>
              {user?.role?.toLowerCase()?.replace('_', ' ')}
            </span>
          </div>

          <div className="row g-3">
            <div className="col-12">
              <div className="p-3 rounded" style={{ background: 'var(--bg-secondary)' }}>
                <span className="text-muted d-block small fw-bold">Email Address</span>
                <span className="fs-5 fw-medium">{user?.email}</span>
              </div>
            </div>
            <div className="col-12">
              <div className="p-3 rounded" style={{ background: 'var(--bg-secondary)' }}>
                <span className="text-muted d-block small fw-bold">Address</span>
                <span className="fs-6 fw-medium">{user?.address || 'Not Provided'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Password Change Column */}
      <div className="col-lg-6">
        <div className="glass-card h-100">
          <h3 className="fw-bold mb-4 d-flex align-items-center gap-2">
            <i className="bi bi-key text-info"></i>
            <span>Change Password</span>
          </h3>

          <form onSubmit={handlePasswordChange}>
            <div className="mb-3">
              <label className="form-label">Current Password</label>
              <div className="input-group">
                <span className="input-group-text bg-secondary border-0 text-muted">
                  <i className="bi bi-shield-lock"></i>
                </span>
                <input 
                  type="password" 
                  className="form-control" 
                  placeholder="Enter current password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required 
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label">New Password</label>
              <div className="input-group">
                <span className="input-group-text bg-secondary border-0 text-muted">
                  <i className="bi bi-key-fill"></i>
                </span>
                <input 
                  type="password" 
                  className="form-control" 
                  placeholder="Enter new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required 
                />
              </div>
              <small className="form-text text-muted">
                Must be 8-16 characters, with at least one uppercase letter and one special character.
              </small>
            </div>

            <div className="mb-4">
              <label className="form-label">Confirm New Password</label>
              <div className="input-group">
                <span className="input-group-text bg-secondary border-0 text-muted">
                  <i className="bi bi-shield-check"></i>
                </span>
                <input 
                  type="password" 
                  className="form-control" 
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required 
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="btn btn-primary w-100 py-3 d-flex align-items-center justify-content-center gap-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                  <span>Updating Password...</span>
                </>
              ) : (
                <>
                  <span>Change Password</span>
                  <i className="bi bi-arrow-right-short fs-5"></i>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
