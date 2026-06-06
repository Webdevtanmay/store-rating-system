import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../utils/api';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);

  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  // Redirect if logged in
  useEffect(() => {
    if (user) {
      if (user.role === 'ADMIN') navigate('/admin/dashboard');
      else if (user.role === 'STORE_OWNER') navigate('/owner/dashboard');
      else navigate('/user/dashboard');
    }
  }, [user, navigate]);

  const validateForm = () => {
    if (!name || !email || !password || !address) {
      showToast('All fields are required', 'warning');
      return false;
    }

    if (name.length < 20 || name.length > 60) {
      showToast('Name must be between 20 and 60 characters', 'warning');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast('Please enter a valid email address', 'warning');
      return false;
    }

    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,16}$/;
    if (!passwordRegex.test(password)) {
      showToast('Password must be 8-16 chars with an uppercase letter and a special character', 'warning');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    try {
      const response = await api.post('/auth/register', {
        name,
        email,
        password,
        address,
      });

      if (response.data.success) {
        showToast('Registration successful! Please login.', 'success');
        navigate('/login');
      }
    } catch (error) {
      const message = error.response?.data?.message || 'Registration failed. Please try again.';
      showToast(message, 'danger');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center align-items-center min-vh-75 fade-in">
      <div className="col-md-6">
        <div className="glass-card my-4">
          <div className="text-center mb-4">
            <div className="d-inline-flex align-items-center justify-content-center rounded-circle gradient-bg-pink p-3 mb-3 shadow">
              <i className="bi bi-person-plus-fill fs-3 text-white"></i>
            </div>
            <h2 className="fw-bold">Create Account</h2>
            <p className="text-muted">Register to search and review stores</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Full Name</label>
              <div className="input-group">
                <span className="input-group-text bg-secondary border-0 text-muted">
                  <i className="bi bi-person"></i>
                </span>
                <input 
                  type="text" 
                  className="form-control" 
                  id="name" 
                  placeholder="e.g. Alexander Hamilton Vance"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required 
                />
              </div>
              <small className="form-text text-muted">Must be between 20 and 60 characters.</small>
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email Address</label>
              <div className="input-group">
                <span className="input-group-text bg-secondary border-0 text-muted">
                  <i className="bi bi-envelope"></i>
                </span>
                <input 
                  type="email" 
                  className="form-control" 
                  id="email" 
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">Password</label>
              <div className="input-group">
                <span className="input-group-text bg-secondary border-0 text-muted">
                  <i className="bi bi-lock"></i>
                </span>
                <input 
                  type="password" 
                  className="form-control" 
                  id="password" 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
              </div>
              <small className="form-text text-muted">
                8-16 characters, including at least one uppercase letter and one special character (e.g. !@#$).
              </small>
            </div>

            <div className="mb-4">
              <label htmlFor="address" className="form-label">Address</label>
              <div className="input-group">
                <span className="input-group-text bg-secondary border-0 text-muted">
                  <i className="bi bi-geo-alt"></i>
                </span>
                <textarea 
                  className="form-control" 
                  id="address" 
                  rows="2"
                  placeholder="123 Main St, Springfield"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required 
                ></textarea>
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
                  <span>Registering...</span>
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <i className="bi bi-check2-circle"></i>
                </>
              )}
            </button>
          </form>

          <div className="text-center mt-4">
            <p className="text-muted mb-0">
              Already have an account? <Link to="/login" className="text-info fw-semibold text-decoration-none">Sign In here</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
