import React, { useState, useEffect } from 'react';
import { useToast } from '../../context/ToastContext';
import api from '../../utils/api';
import LoadingSpinner from '../../components/LoadingSpinner';

const UserDashboard = () => {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalStores, setTotalStores] = useState(0);

  // Modal State
  const [activeStore, setActiveStore] = useState(null);
  const [selectedRating, setSelectedRating] = useState(0);
  const [submittingRating, setSubmittingRating] = useState(false);

  const { showToast } = useToast();

  const fetchStores = async () => {
    setLoading(true);
    try {
      const response = await api.get('/stores', {
        params: {
          search,
          sortBy,
          sortOrder,
          page,
          limit: 6
        }
      });
      if (response.data.success) {
        setStores(response.data.stores);
        setTotalPages(response.data.pagination.totalPages);
        setTotalStores(response.data.pagination.total);
      }
    } catch (error) {
      console.error(error);
      showToast('Failed to fetch stores list', 'danger');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Reset page to 1 when search or sorting changes
    setPage(1);
  }, [search, sortBy, sortOrder]);

  useEffect(() => {
    fetchStores();
  }, [page, search, sortBy, sortOrder]);

  const openRatingModal = (store) => {
    setActiveStore(store);
    setSelectedRating(store.currentUserRating || 5);
  };

  const closeRatingModal = () => {
    setActiveStore(null);
    setSelectedRating(0);
  };

  const handleRatingSubmit = async () => {
    if (selectedRating < 1 || selectedRating > 5) {
      showToast('Please select a rating between 1 and 5 stars', 'warning');
      return;
    }

    setSubmittingRating(true);
    try {
      const hasRatedBefore = activeStore.currentUserRating !== null;
      let response;

      if (hasRatedBefore) {
        // Update rating API
        response = await api.put('/ratings/update-rating', {
          storeId: activeStore.id,
          rating: selectedRating
        });
      } else {
        // Submit rating API
        response = await api.post('/ratings/add-rating', {
          storeId: activeStore.id,
          rating: selectedRating
        });
      }

      if (response.data.success) {
        showToast(response.data.message || 'Rating submitted successfully!', 'success');
        closeRatingModal();
        fetchStores(); // Reload store lists to update ratings UI
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to submit rating';
      showToast(msg, 'danger');
    } finally {
      setSubmittingRating(false);
    }
  };

  // Helper to render star elements
  const renderStars = (ratingFloat, readOnly = true, onClickHandler = null) => {
    const stars = [];
    const fullStars = Math.floor(ratingFloat);
    const hasHalf = ratingFloat % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(
          <i 
            key={i} 
            className={`bi bi-star-fill text-warning ${readOnly ? 'readonly' : ''}`}
            onClick={() => onClickHandler && onClickHandler(i)}
            style={{ cursor: readOnly ? 'default' : 'pointer' }}
          ></i>
        );
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(
          <i 
            key={i} 
            className={`bi bi-star-half text-warning ${readOnly ? 'readonly' : ''}`}
            onClick={() => onClickHandler && onClickHandler(i)}
            style={{ cursor: readOnly ? 'default' : 'pointer' }}
          ></i>
        );
      } else {
        stars.push(
          <i 
            key={i} 
            className={`bi bi-star text-muted ${readOnly ? 'readonly' : ''}`}
            onClick={() => onClickHandler && onClickHandler(i)}
            style={{ cursor: readOnly ? 'default' : 'pointer' }}
          ></i>
        );
      }
    }
    return <div className="star-rating d-inline-block">{stars}</div>;
  };

  return (
    <div className="fade-in">
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div>
          <h2 className="fw-bold mb-1"><span className="gradient-text">Browse & Rate Stores</span></h2>
          <p className="text-muted mb-0">Search, discover, and submit ratings for stores registered on RateMaster.</p>
        </div>
        <div className="badge bg-secondary py-2 px-3 fs-6 rounded-pill border border-dark">
          Total Stores: {totalStores}
        </div>
      </div>

      {/* Filters & Search Toolbar */}
      <div className="glass-card mb-4 p-3">
        <div className="row g-3">
          <div className="col-md-5">
            <div className="input-group">
              <span className="input-group-text bg-secondary border-0 text-muted">
                <i className="bi bi-search"></i>
              </span>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Search by store name or address..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="col-md-3">
            <div className="input-group">
              <span className="input-group-text bg-secondary border-0 text-muted">Sort By</span>
              <select 
                className="form-select" 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name">Name</option>
                <option value="email">Email</option>
                <option value="address">Address</option>
              </select>
            </div>
          </div>
          <div className="col-md-4">
            <div className="btn-group w-100" role="group">
              <button 
                type="button" 
                className={`btn btn-outline-info py-2 ${sortOrder === 'asc' ? 'active' : ''}`}
                onClick={() => setSortOrder('asc')}
              >
                <i className="bi bi-sort-alpha-down me-1"></i> Ascending
              </button>
              <button 
                type="button" 
                className={`btn btn-outline-info py-2 ${sortOrder === 'desc' ? 'active' : ''}`}
                onClick={() => setSortOrder('desc')}
              >
                <i className="bi bi-sort-alpha-up-alt me-1"></i> Descending
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stores List Grid */}
      {loading ? (
        <LoadingSpinner />
      ) : stores.length === 0 ? (
        <div className="glass-card text-center py-5">
          <i className="bi bi-shop fs-1 text-muted mb-3 d-block"></i>
          <h4 className="fw-semibold">No Stores Found</h4>
          <p className="text-muted">Try modifying your search filter to discover other stores.</p>
        </div>
      ) : (
        <>
          <div className="row g-4">
            {stores.map((store) => (
              <div key={store.id} className="col-md-6 col-lg-4">
                <div className="glass-card h-100 d-flex flex-column justify-content-between p-4">
                  <div>
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <h4 className="fw-bold mb-0 text-truncate" style={{ maxWidth: '80%' }}>{store.name}</h4>
                      <div className="rounded-circle bg-secondary p-2 d-flex align-items-center justify-content-center">
                        <i className="bi bi-shop text-info fs-5"></i>
                      </div>
                    </div>
                    
                    <p className="text-muted small mb-2 d-flex align-items-center gap-2">
                      <i className="bi bi-envelope-at text-secondary"></i>
                      <span className="text-truncate">{store.email}</span>
                    </p>
                    <p className="text-muted small mb-4 d-flex align-items-center gap-2">
                      <i className="bi bi-geo-alt text-secondary"></i>
                      <span className="text-truncate">{store.address}</span>
                    </p>

                    <div className="p-3 mb-4 rounded-3" style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)' }}>
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="text-muted small fw-medium">Overall Rating</span>
                        <div className="d-flex align-items-center gap-2">
                          {renderStars(store.overallRating)}
                          <span className="fw-bold text-warning">{store.overallRating.toFixed(1)}</span>
                        </div>
                      </div>
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="text-muted small fw-medium">Your Rating</span>
                        <div className="d-flex align-items-center gap-2">
                          {store.currentUserRating !== null ? (
                            <>
                              {renderStars(store.currentUserRating)}
                              <span className="fw-bold text-info">{store.currentUserRating}</span>
                            </>
                          ) : (
                            <span className="badge bg-secondary text-muted rounded-pill py-1 px-2">Not Rated</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => openRatingModal(store)}
                    className={`btn w-100 py-2.5 fw-semibold d-flex align-items-center justify-content-center gap-2 ${store.currentUserRating !== null ? 'btn-outline-primary' : 'btn-primary'}`}
                  >
                    <i className={`bi ${store.currentUserRating !== null ? 'bi-pencil-square' : 'bi-star'}`}></i>
                    <span>{store.currentUserRating !== null ? 'Edit My Rating' : 'Submit Rating'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div className="d-flex justify-content-center mt-5">
              <nav aria-label="Store navigation">
                <ul className="pagination shadow-lg rounded">
                  <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                    <button 
                      className="page-link py-2.5 px-3" 
                      onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                    >
                      <i className="bi bi-chevron-left me-1"></i> Prev
                    </button>
                  </li>
                  {[...Array(totalPages)].map((_, i) => (
                    <li key={i} className={`page-item ${page === i + 1 ? 'active' : ''}`}>
                      <button 
                        className="page-link py-2.5 px-3.5" 
                        onClick={() => setPage(i + 1)}
                      >
                        {i + 1}
                      </button>
                    </li>
                  ))}
                  <li className={`page-item ${page === totalPages ? 'disabled' : ''}`}>
                    <button 
                      className="page-link py-2.5 px-3" 
                      onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                    >
                      Next <i className="bi bi-chevron-right ms-1"></i>
                    </button>
                  </li>
                </ul>
              </nav>
            </div>
          )}
        </>
      )}

      {/* Ratings Overlay Modal */}
      {activeStore && (
        <div 
          className="modal-overlay d-flex align-items-center justify-content-center position-fixed top-0 start-0 w-100 h-100"
          style={{ 
            backgroundColor: 'rgba(15, 23, 42, 0.85)', 
            backdropFilter: 'blur(8px)',
            zIndex: 1050 
          }}
        >
          <div className="glass-card fade-in p-4 mx-3" style={{ maxWidth: '480px', width: '100%' }}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h3 className="fw-bold mb-0">Rate Store</h3>
              <button className="btn-close btn-close-white" onClick={closeRatingModal}></button>
            </div>
            <p className="text-muted">
              Select a score from 1 to 5 stars for <strong className="text-white">{activeStore.name}</strong>.
            </p>

            <div className="text-center py-4 my-3 rounded" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)' }}>
              <span className="text-muted d-block small mb-2 text-uppercase fw-semibold tracking-wider">Select Star Rating</span>
              <div className="fs-1 py-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <i 
                    key={star} 
                    className={`bi star-rating ${star <= selectedRating ? 'bi-star-fill text-warning' : 'bi-star text-muted'} mx-1`}
                    onClick={() => setSelectedRating(star)}
                    style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                  ></i>
                ))}
              </div>
              <span className="fw-bold text-warning fs-5">
                {selectedRating === 5 && 'Excellent (5/5)'}
                {selectedRating === 4 && 'Good (4/5)'}
                {selectedRating === 3 && 'Average (3/5)'}
                {selectedRating === 2 && 'Poor (2/5)'}
                {selectedRating === 1 && 'Terrible (1/5)'}
              </span>
            </div>

            <div className="d-flex gap-2">
              <button 
                className="btn btn-outline-primary w-50 py-2.5" 
                onClick={closeRatingModal}
                disabled={submittingRating}
              >
                Cancel
              </button>
              <button 
                className="btn btn-primary w-50 py-2.5 d-flex align-items-center justify-content-center gap-2" 
                onClick={handleRatingSubmit}
                disabled={submittingRating}
              >
                {submittingRating ? (
                  <>
                    <span className="spinner-border spinner-border-sm" role="status"></span>
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <span>Submit</span>
                    <i className="bi bi-send-fill fs-7"></i>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
