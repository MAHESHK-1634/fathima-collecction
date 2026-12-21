import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import HomePage from '../pages/Home/HomePage';
import ProductsPage from '../pages/Products/ProductsPage';
import SearchPage from '../pages/Search/SearchPage';
import ProductDetailsPage from '../pages/ProductDetails/ProductDetailsPage';
import WishlistPage from '../pages/Wishlist/WishlistPage';
import CartPage from '../pages/Cart/CartPage';
import CheckoutPage from '../pages/Checkout/CheckoutPage';
import OrderSuccessPage from '../pages/Checkout/OrderSuccessPage';
import {
  LoginPage,
  RegisterPage,
  ForgotPasswordPage,
} from '../pages/Auth/AuthPages';
import AccountDashboardPage from '../pages/Account/AccountDashboardPage';
import ProfilePage from '../pages/Account/ProfilePage';
import AddressesPage from '../pages/Account/AddressesPage';
import OrdersPage from '../pages/Orders/OrdersPage';
import OrderDetailsPage from '../pages/Orders/OrderDetailsPage';
import ReturnsPage from '../pages/Returns/ReturnsPage';
import NotificationsPage from '../pages/Account/NotificationsPage';
import MyReviewsPage from '../pages/Account/MyReviewsPage';
import AboutPage from '../pages/Support/AboutPage';
import ContactPage from '../pages/Support/ContactPage';
import FaqPage from '../pages/Support/FaqPage';
import SizeGuidePage from '../pages/Support/SizeGuidePage';
import {
  ShippingPolicyPage,
  ReturnPolicyPage,
  TermsPage,
  PrivacyPolicyPage,
} from '../pages/Support/PolicyPages';
import NotFoundPage from '../pages/NotFound/NotFoundPage';

// Admin Modules
import ProtectedAdminRoute from '../components/admin/ProtectedAdminRoute';
import {
  AdminLoginPage,
  AdminForgotPasswordPage,
  AdminResetPasswordPage,
} from '../pages/Admin/Auth/AdminAuthPages';
import AdminDashboardPage from '../pages/Admin/Dashboard/AdminDashboardPage';
import AdminProductsPage from '../pages/Admin/Catalog/AdminProductsPage';
import AdminProductFormPage from '../pages/Admin/Catalog/AdminProductFormPage';
import AdminCategoriesPage from '../pages/Admin/Catalog/AdminCategoriesPage';
import AdminInventoryPage from '../pages/Admin/Catalog/AdminInventoryPage';
import AdminSkuPage from '../pages/Admin/Catalog/AdminSkuPage';
import AdminOrdersPage from '../pages/Admin/Sales/AdminOrdersPage';
import AdminOrderDetailsPage from '../pages/Admin/Sales/AdminOrderDetailsPage';
import AdminDeliveryPage from '../pages/Admin/Sales/AdminDeliveryPage';
import AdminReturnsPage from '../pages/Admin/Sales/AdminReturnsPage';
import AdminCustomersPage from '../pages/Admin/Sales/AdminCustomersPage';
import AdminCustomerDetailsPage from '../pages/Admin/Sales/AdminCustomerDetailsPage';
import AdminCouponsPage from '../pages/Admin/Marketing/AdminCouponsPage';
import AdminContentPage from '../pages/Admin/Marketing/AdminContentPage';
import AdminReviewsPage from '../pages/Admin/Marketing/AdminReviewsPage';
import AdminPaymentsPage from '../pages/Admin/Finance/AdminPaymentsPage';
import AdminShippingPage from '../pages/Admin/Finance/AdminShippingPage';
import AdminReportsPage from '../pages/Admin/Analytics/AdminReportsPage';
import AdminStaffPage from '../pages/Admin/Management/AdminStaffPage';
import AdminRolesPage from '../pages/Admin/Management/AdminRolesPage';
import {
  AdminActivityLogsPage,
  AdminNotificationsPage,
} from '../pages/Admin/Management/AdminManagementPages';
import AdminSettingsPage from '../pages/Admin/Settings/AdminSettingsPage';
import {
  AdminNotFoundPage,
  AdminUnauthorizedPage,
} from '../pages/Admin/Errors/AdminErrorPages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function AppRoutes() {
  const { pathname } = useLocation();
  const isAdminRoute = pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
      <>
        <ScrollToTop />
        <Routes>
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin/forgot-password" element={<AdminForgotPasswordPage />} />
          <Route path="/admin/reset-password" element={<AdminResetPasswordPage />} />
          <Route path="/admin/unauthorized" element={<AdminUnauthorizedPage />} />

          {/* Main */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedAdminRoute moduleKey="dashboard">
                <AdminDashboardPage />
              </ProtectedAdminRoute>
            }
          />

          {/* Catalog */}
          <Route
            path="/admin/products"
            element={
              <ProtectedAdminRoute moduleKey="products">
                <AdminProductsPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/products/add"
            element={
              <ProtectedAdminRoute moduleKey="products">
                <AdminProductFormPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/products/:id"
            element={
              <ProtectedAdminRoute moduleKey="products">
                <AdminProductFormPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/products/:id/edit"
            element={
              <ProtectedAdminRoute moduleKey="products">
                <AdminProductFormPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/categories"
            element={
              <ProtectedAdminRoute moduleKey="categories">
                <AdminCategoriesPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/categories/add"
            element={
              <ProtectedAdminRoute moduleKey="categories">
                <AdminCategoriesPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/inventory"
            element={
              <ProtectedAdminRoute moduleKey="inventory">
                <AdminInventoryPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/sku"
            element={
              <ProtectedAdminRoute moduleKey="sku">
                <AdminSkuPage />
              </ProtectedAdminRoute>
            }
          />

          {/* Sales */}
          <Route
            path="/admin/orders"
            element={
              <ProtectedAdminRoute moduleKey="orders">
                <AdminOrdersPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/orders/:id"
            element={
              <ProtectedAdminRoute moduleKey="orders">
                <AdminOrderDetailsPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/delivery"
            element={
              <ProtectedAdminRoute moduleKey="delivery">
                <AdminDeliveryPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/returns"
            element={
              <ProtectedAdminRoute moduleKey="returns">
                <AdminReturnsPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/customers"
            element={
              <ProtectedAdminRoute moduleKey="customers">
                <AdminCustomersPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/customers/:id"
            element={
              <ProtectedAdminRoute moduleKey="customers">
                <AdminCustomerDetailsPage />
              </ProtectedAdminRoute>
            }
          />

          {/* Marketing */}
          <Route
            path="/admin/coupons"
            element={
              <ProtectedAdminRoute moduleKey="coupons">
                <AdminCouponsPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/coupons/add"
            element={
              <ProtectedAdminRoute moduleKey="coupons">
                <AdminCouponsPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/coupons/:id/edit"
            element={
              <ProtectedAdminRoute moduleKey="coupons">
                <AdminCouponsPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/promotions"
            element={
              <ProtectedAdminRoute moduleKey="coupons">
                <AdminCouponsPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/content"
            element={
              <ProtectedAdminRoute moduleKey="content">
                <AdminContentPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/reviews"
            element={
              <ProtectedAdminRoute moduleKey="reviews">
                <AdminReviewsPage />
              </ProtectedAdminRoute>
            }
          />

          {/* Finance */}
          <Route
            path="/admin/payments"
            element={
              <ProtectedAdminRoute moduleKey="payments">
                <AdminPaymentsPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/cod"
            element={
              <ProtectedAdminRoute moduleKey="cod">
                <AdminPaymentsPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/invoices"
            element={
              <ProtectedAdminRoute moduleKey="invoices">
                <AdminPaymentsPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/shipping"
            element={
              <ProtectedAdminRoute moduleKey="shipping">
                <AdminShippingPage />
              </ProtectedAdminRoute>
            }
          />

          {/* Analytics & Reports */}
          <Route
            path="/admin/reports/*"
            element={
              <ProtectedAdminRoute moduleKey="reports">
                <AdminReportsPage />
              </ProtectedAdminRoute>
            }
          />

          {/* Management */}
          <Route
            path="/admin/staff"
            element={
              <ProtectedAdminRoute moduleKey="staff">
                <AdminStaffPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/roles"
            element={
              <ProtectedAdminRoute moduleKey="roles">
                <AdminRolesPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/notifications"
            element={
              <ProtectedAdminRoute moduleKey="notifications">
                <AdminNotificationsPage />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/activity-logs"
            element={
              <ProtectedAdminRoute moduleKey="staff">
                <AdminActivityLogsPage />
              </ProtectedAdminRoute>
            }
          />

          {/* Configuration */}
          <Route
            path="/admin/settings"
            element={
              <ProtectedAdminRoute moduleKey="settings">
                <AdminSettingsPage />
              </ProtectedAdminRoute>
            }
          />

          <Route
            path="/admin/*"
            element={
              <ProtectedAdminRoute moduleKey="dashboard">
                <AdminNotFoundPage />
              </ProtectedAdminRoute>
            }
          />
        </Routes>
      </>
    );
  }

  return (
    <>
      <ScrollToTop />
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />

          {/* Customer Phase 2 – Product Discovery */}
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/category/:slug" element={<ProductsPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/product/:slug" element={<ProductDetailsPage />} />

          {/* Customer Phase 3 – Shopping Experience */}
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/checkout/success" element={<OrderSuccessPage />} />

          {/* Customer Phase 4 – Customer Account */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/account" element={<AccountDashboardPage />} />
          <Route path="/account/profile" element={<ProfilePage />} />
          <Route path="/account/addresses" element={<AddressesPage />} />
          <Route path="/account/orders" element={<OrdersPage />} />
          <Route path="/account/orders/:id" element={<OrderDetailsPage />} />
          <Route path="/account/returns" element={<ReturnsPage />} />
          <Route path="/account/reviews" element={<MyReviewsPage />} />
          <Route path="/account/notifications" element={<NotificationsPage />} />

          {/* Customer Phase 5 – Support & Information */}
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/size-guide" element={<SizeGuidePage />} />
          <Route path="/shipping-policy" element={<ShippingPolicyPage />} />
          <Route path="/return-policy" element={<ReturnPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </MainLayout>
    </>
  );
}
