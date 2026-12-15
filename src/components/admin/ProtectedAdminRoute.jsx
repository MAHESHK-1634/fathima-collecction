import { Navigate, useLocation } from 'react-router-dom';
import { useAdmin } from '../../context/AdminContext';
import { AdminUnauthorizedPage } from '../../pages/Admin/Errors/AdminErrorPages';

export default function ProtectedAdminRoute({ moduleKey = 'dashboard', children }) {
  const { isAdminAuthenticated, hasPermission } = useAdmin();
  const location = useLocation();

  if (!isAdminAuthenticated) {
    return <Navigate to="/admin/login" state={{ from: location.pathname }} replace />;
  }

  if (moduleKey && !hasPermission(moduleKey)) {
    return <AdminUnauthorizedPage />;
  }

  return children;
}
