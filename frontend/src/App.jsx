import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import AdminSidebar from './components/AdminSidebar';
import AdminHeader from './components/AdminHeader';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import UsersManagement from './pages/admin/UsersManagement';
import StoreManagement from './pages/admin/StoreManagement';
import UserDetails from './pages/admin/UserDetails';

// User Pages
import UserDashboard from './pages/user/UserDashboard';

// Store Owner Pages
import OwnerDashboard from './pages/owner/OwnerDashboard';

function App() {
  return (
    <Router>
      <AuthProvider>
        <ToastProvider>
          <MainLayout />
        </ToastProvider>
      </AuthProvider>
    </Router>
  );
}

const MainLayout = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="d-flex min-vh-100 align-items-center justify-content-center" style={{ background: 'var(--bg-primary)' }}>
        <div className="spinner-border text-info" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  const isAdmin = user && user.role === 'ADMIN';

  if (isAdmin) {
    return (
      <div className="admin-layout d-flex min-vh-100" style={{ background: 'var(--bg-primary)' }}>
        <AdminSidebar />
        <div className="flex-grow-1 d-flex flex-column" style={{ minWidth: 0 }}>
          <AdminHeader />
          <div className="container-fluid p-4 overflow-auto">
            <AppRoutes />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="standard-layout min-vh-100" style={{ background: 'var(--bg-primary)' }}>
      <Navbar />
      <div className="container py-4">
        <AppRoutes />
      </div>
    </div>
  );
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Shared Protected Profile */}
      <Route path="/profile" element={
        <ProtectedRoute allowedRoles={['USER', 'STORE_OWNER', 'ADMIN']}>
          <Profile />
        </ProtectedRoute>
      } />

      {/* USER dashboard */}
      <Route path="/user/dashboard" element={
        <ProtectedRoute allowedRoles={['USER']}>
          <UserDashboard />
        </ProtectedRoute>
      } />

      {/* STORE OWNER dashboard */}
      <Route path="/owner/dashboard" element={
        <ProtectedRoute allowedRoles={['STORE_OWNER']}>
          <OwnerDashboard />
        </ProtectedRoute>
      } />

      {/* ADMIN dashboard & features */}
      <Route path="/admin/dashboard" element={
        <ProtectedRoute allowedRoles={['ADMIN']}>
          <AdminDashboard />
        </ProtectedRoute>
      } />
      <Route path="/admin/users" element={
        <ProtectedRoute allowedRoles={['ADMIN']}>
          <UsersManagement />
        </ProtectedRoute>
      } />
      <Route path="/admin/stores" element={
        <ProtectedRoute allowedRoles={['ADMIN']}>
          <StoreManagement />
        </ProtectedRoute>
      } />
      <Route path="/admin/users/:id" element={
        <ProtectedRoute allowedRoles={['ADMIN']}>
          <UserDetails />
        </ProtectedRoute>
      } />

      {/* Catch-all Redirect */}
      <Route path="*" element={<HomeRedirect />} />
    </Routes>
  );
};

// Redirect base path or 404s depending on role
const HomeRedirect = () => {
  const storedUser = localStorage.getItem('user');
  if (storedUser) {
    try {
      const user = JSON.parse(storedUser);
      if (user.role === 'ADMIN') {
        return <Navigate to="/admin/dashboard" replace />;
      } else if (user.role === 'STORE_OWNER') {
        return <Navigate to="/owner/dashboard" replace />;
      } else {
        return <Navigate to="/user/dashboard" replace />;
      }
    } catch (e) {
      return <Navigate to="/login" replace />;
    }
  }
  return <Navigate to="/login" replace />;
};

export default App;
