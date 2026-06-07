import { Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider }  from './context/CartContext';
import { ToastProvider } from './context/ToastContext';

// Public
import HomePage from './pages/public/HomePage';

// Admin
import LoginPage     from './pages/admin/LoginPage';
import DashboardPage from './pages/admin/DashboardPage';
import MenusPage     from './pages/admin/MenusPage';
import OrdersPage    from './pages/admin/OrdersPage';

// Layout & Guard
import AdminLayout    from './components/layout/AdminLayout';
import ProtectedRoute from './router/ProtectedRoute';

export default function App() {
  return (
    <ToastProvider>
      <CartProvider>
        <Routes>
          {/* ── Public ── */}
          <Route path="/" element={<HomePage />} />

          {/* ── Admin: login (unprotected) ── */}
          <Route path="/admin" element={<LoginPage />} />

          {/* ── Admin: protected pages ── */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin/dashboard" element={<DashboardPage />} />
              <Route path="/admin/menus"     element={<MenusPage />}     />
              <Route path="/admin/orders"    element={<OrdersPage />}    />
            </Route>
          </Route>

          {/* ── Fallback ── */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </CartProvider>
    </ToastProvider>
  );
}
