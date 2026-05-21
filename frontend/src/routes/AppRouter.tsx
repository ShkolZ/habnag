import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { AuthLayout } from '../layouts/AuthLayout';
import { DashboardLayout } from '../layouts/DashboardLayout';
import Landing   from '../pages/Landing';
import Login     from '../pages/Login';
import SignUp    from '../pages/SignUp';
import Dashboard from '../pages/Dashboard';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/" element={<Landing />} />

        {/* Auth (centered card layout) */}
        <Route element={<AuthLayout />}>
          <Route path="/login"  element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
        </Route>

        {/* Protected dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          {/* Future pages — placeholder redirects */}
          <Route path="add"     element={<Navigate to="/dashboard" replace />} />
          <Route path="history" element={<Navigate to="/dashboard" replace />} />
          <Route path="stats"   element={<Navigate to="/dashboard" replace />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
