import React, { useState, useEffect } from 'react';
import { useToast } from '../../context/ToastContext';
import api from '../../utils/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const OwnerDashboard = () => {
  const [storeData, setStoreData] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Sorting States for reviews list
  const [sortBy, setSortBy] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');

  const { showToast } = useToast();

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const response = await api.get('/owner/dashboard');
      if (response.data.success) {
        setStoreData(response.data);
      }
    } catch (error) {
      console.error(error);
      const message = error.response?.data?.message || 'Failed to fetch dashboard data.';
      showToast(message, 'danger');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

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

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<i key={i} className="bi bi-star-fill text-warning fs-5"></i>);
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(<i key={i} className="bi bi-star-half text-warning fs-5"></i>);
      } else {
        stars.push(<i key={i} className="bi bi-star text-muted fs-5"></i>);
      }
    }
    return <div className="d-inline-flex gap-1">{stars}</div>;
  };

  const getRatingBadgeClass = (score) => {
    if (score >= 4) return 'bg-success';
    if (score >= 3) return 'bg-warning text-dark';
    return 'bg-danger';
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!storeData) {
    return (
      <div className="glass-card text-center py-5 fade-in">
        <i className="bi bi-exclamation-triangle fs-1 text-warning mb-3 d-block"></i>
        <h3 className="fw-bold">No Store Associated</h3>
        <p className="text-muted">
          Your account is registered as a Store Owner, but no store is assigned to you yet. 
          Please contact the system Administrator.
        </p>
      </div>
    );
  }

  const { storeName, averageRating, ratings = [] } = storeData;
  const totalRatings = ratings.length;

  // Rating Distribution breakdown calculation
  const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  ratings.forEach((r) => {
    if (distribution[r.rating] !== undefined) {
      distribution[r.rating]++;
    }
  });

  const getSortedRatings = () => {
    const sorted = [...ratings];
    if (sortBy === 'name') {
      sorted.sort((a, b) => {
        const nameA = a.user?.name || '';
        const nameB = b.user?.name || '';
        return sortOrder === 'asc' ? nameA.localeCompare(nameB) : nameB.localeCompare(nameA);
      });
    } else if (sortBy === 'email') {
      sorted.sort((a, b) => {
        const emailA = a.user?.email || '';
        const emailB = b.user?.email || '';
        return sortOrder === 'asc' ? emailA.localeCompare(emailB) : emailB.localeCompare(emailA);
      });
    } else if (sortBy === 'rating') {
      sorted.sort((a, b) => {
        return sortOrder === 'asc' ? a.rating - b.rating : b.rating - a.rating;
      });
    } else if (sortBy === 'date') {
      sorted.sort((a, b) => {
        const dateA = new Date(a.createdAt);
        const dateB = new Date(b.createdAt);
        return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
      });
    }
    return sorted;
  };

  return (
    <div className="fade-in">
      {/* Dashboard Header */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h2 className="fw-bold mb-1">
            <span className="gradient-text">{storeName}</span> Dashboard
          </h2>
          <p className="text-muted mb-0">Overview of customer satisfaction and rating metrics.</p>
        </div>
        <button className="btn btn-outline-info py-2 px-3 d-flex align-items-center gap-2" onClick={fetchDashboardData}>
          <i className="bi bi-arrow-clockwise"></i>
          <span>Refresh Data</span>
        </button>
      </div>

      {/* Overview Stat Widgets */}
      <div className="row g-4 mb-5">
        <div className="col-md-6">
          <div className="glass-card h-100 d-flex align-items-center justify-content-between p-4">
            <div>
              <span className="text-muted d-block small mb-1 text-uppercase fw-bold">Average Store Rating</span>
              <h1 className="fw-bold mb-2 display-4 text-warning">{averageRating.toFixed(2)} <span className="fs-4 text-muted">/ 5</span></h1>
              <div className="d-flex align-items-center gap-2">
                {renderStars(averageRating)}
                <span className="text-muted small">({totalRatings} ratings)</span>
              </div>
            </div>
            <div className="rounded-4 gradient-bg p-4 shadow d-flex align-items-center justify-content-center">
              <i className="bi bi-star-fill text-white fs-1"></i>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="glass-card h-100 d-flex align-items-center justify-content-between p-4">
            <div>
              <span className="text-muted d-block small mb-1 text-uppercase fw-bold">Total Reviews Submitted</span>
              <h1 className="fw-bold mb-2 display-4 text-info">{totalRatings}</h1>
              <p className="text-muted mb-0 small">
                <i className="bi bi-clock-history me-1"></i>
                Active feedback lifecycle
              </p>
            </div>
            <div className="rounded-4 gradient-bg-pink p-4 shadow d-flex align-items-center justify-content-center">
              <i className="bi bi-people-fill text-white fs-1"></i>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Rating Breakdown Chart */}
        <div className="col-lg-4">
          <div className="glass-card h-100">
            <h4 className="fw-bold mb-4">Rating Breakdown</h4>
            <div className="d-flex flex-column gap-3">
              {[5, 4, 3, 2, 1].map((stars) => {
                const count = distribution[stars];
                const percentage = totalRatings > 0 ? (count / totalRatings) * 100 : 0;
                return (
                  <div key={stars} className="align-items-center row g-0">
                    <div className="col-2 text-warning fw-semibold small">
                      {stars} <i className="bi bi-star-fill small"></i>
                    </div>
                    <div className="col-8 px-2">
                      <div className="progress" style={{ height: '8px', background: 'var(--bg-tertiary)', borderRadius: '10px' }}>
                        <div 
                          className="progress-bar bg-warning rounded-pill" 
                          role="progressbar" 
                          style={{ width: `${percentage}%` }} 
                          aria-valuenow={percentage} 
                          aria-valuemin="0" 
                          aria-valuemax="100"
                        ></div>
                      </div>
                    </div>
                    <div className="col-2 text-end text-muted small fw-medium">
                      {count} ({Math.round(percentage)}%)
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Detailed User Ratings Table */}
        <div className="col-lg-8">
          <div className="glass-card h-100 p-0 overflow-hidden">
            <div className="p-4 border-bottom" style={{ borderColor: 'var(--glass-border) !important' }}>
              <h4 className="fw-bold mb-0">Customer Ratings & Reviews</h4>
            </div>

            {ratings.length === 0 ? (
              <div className="text-center py-5">
                <i className="bi bi-chat-left-text fs-2 text-muted mb-2 d-block"></i>
                <p className="text-muted">No ratings have been submitted for your store yet.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table custom-table mb-0">
                  <thead>
                    <tr>
                      <th onClick={() => handleSort('name')} style={{ cursor: 'pointer', userSelect: 'none' }}>User Name {renderSortIcon('name')}</th>
                      <th onClick={() => handleSort('email')} style={{ cursor: 'pointer', userSelect: 'none' }}>Email {renderSortIcon('email')}</th>
                      <th onClick={() => handleSort('rating')} style={{ cursor: 'pointer', userSelect: 'none' }}>Rating Score {renderSortIcon('rating')}</th>
                      <th onClick={() => handleSort('date')} style={{ cursor: 'pointer', userSelect: 'none' }}>Submission Date {renderSortIcon('date')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {getSortedRatings().map((item) => (
                      <tr key={item.id}>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <div className="avatar rounded-circle bg-secondary d-flex align-items-center justify-content-center fw-bold text-info" style={{ width: '32px', height: '32px', fontSize: '0.8rem' }}>
                              {item.user.name.charAt(0).toUpperCase()}
                            </div>
                            <span className="fw-semibold">{item.user.name}</span>
                          </div>
                        </td>
                        <td>{item.user.email}</td>
                        <td>
                          <span className={`badge ${getRatingBadgeClass(item.rating)} py-1.5 px-3 fs-7 rounded-pill`}>
                            {item.rating} / 5 <i className="bi bi-star-fill ms-1 small"></i>
                          </span>
                        </td>
                        <td className="text-muted small">
                          {new Date(item.createdAt).toLocaleDateString(undefined, {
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
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;
