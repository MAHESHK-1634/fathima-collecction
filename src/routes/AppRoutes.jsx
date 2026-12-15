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

// Admin Phase 1 imports
import ProtectedAdminRoute from '../components/admin/ProtectedAdminRoute';
import {
  AdminLoginPage,
  AdminForgotPasswordPage,
  AdminResetPasswordPage,
} from '../pages/Admin/Auth/AdminAuthPages';
import AdminDashboardPage from '../pages/Admin/Dashboard/AdminDashboardPage';
import {
  AdminNotFoundPage,
  AdminPhasePendingPage,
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

          {/* Admin Phase 1 – Dashboard */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedAdminRoute moduleKey="dashboard">
                <AdminDashboardPage />
              </ProtectedAdminRoute>
            }
          />

          {/* Admin Phase 2 – Product & Inventory */}
          <Route
            path="/admin/products"
            element={
              <ProtectedAdminRoute moduleKey="products">
                <AdminPhasePendingPage title="Product Management" phase="Admin Phase 2" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/products/add"
            element={
              <ProtectedAdminRoute moduleKey="products">
                <AdminPhasePendingPage title="Add New Product" phase="Admin Phase 2" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/products/:id"
            element={
              <ProtectedAdminRoute moduleKey="products">
                <AdminPhasePendingPage title="Product Details" phase="Admin Phase 2" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/products/:id/edit"
            element={
              <ProtectedAdminRoute moduleKey="products">
                <AdminPhasePendingPage title="Edit Product" phase="Admin Phase 2" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/categories"
            element={
              <ProtectedAdminRoute moduleKey="categories">
                <AdminPhasePendingPage title="Category Management" phase="Admin Phase 2" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/categories/add"
            element={
              <ProtectedAdminRoute moduleKey="categories">
                <AdminPhasePendingPage title="Add Category" phase="Admin Phase 2" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/inventory"
            element={
              <ProtectedAdminRoute moduleKey="inventory">
                <AdminPhasePendingPage title="Inventory Management" phase="Admin Phase 2" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/sku"
            element={
              <ProtectedAdminRoute moduleKey="sku">
                <AdminPhasePendingPage title="SKU Management" phase="Admin Phase 2" />
              </ProtectedAdminRoute>
            }
          />

          {/* Admin Phase 3 – Sales & Orders */}
          <Route
            path="/admin/orders"
            element={
              <ProtectedAdminRoute moduleKey="orders">
                <AdminPhasePendingPage title="Order Management" phase="Admin Phase 3" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/orders/:id"
            element={
              <ProtectedAdminRoute moduleKey="orders">
                <AdminPhasePendingPage title="Order Details" phase="Admin Phase 3" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/delivery"
            element={
              <ProtectedAdminRoute moduleKey="delivery">
                <AdminPhasePendingPage title="Delivery Management" phase="Admin Phase 3" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/returns"
            element={
              <ProtectedAdminRoute moduleKey="returns">
                <AdminPhasePendingPage title="Return & Exchange Management" phase="Admin Phase 3" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/customers"
            element={
              <ProtectedAdminRoute moduleKey="customers">
                <AdminPhasePendingPage title="Customer Management" phase="Admin Phase 3" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/customers/:id"
            element={
              <ProtectedAdminRoute moduleKey="customers">
                <AdminPhasePendingPage title="Customer Details" phase="Admin Phase 3" />
              </ProtectedAdminRoute>
            }
          />

          {/* Admin Phase 4 – Marketing & Finance */}
          <Route
            path="/admin/coupons"
            element={
              <ProtectedAdminRoute moduleKey="coupons">
                <AdminPhasePendingPage title="Coupons & Promotions" phase="Admin Phase 4" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/promotions"
            element={
              <ProtectedAdminRoute moduleKey="coupons">
                <AdminPhasePendingPage title="Promotions" phase="Admin Phase 4" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/content"
            element={
              <ProtectedAdminRoute moduleKey="content">
                <AdminPhasePendingPage title="Homepage & Banner Management" phase="Admin Phase 4" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/reviews"
            element={
              <ProtectedAdminRoute moduleKey="reviews">
                <AdminPhasePendingPage title="Review Moderation" phase="Admin Phase 4" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/payments"
            element={
              <ProtectedAdminRoute moduleKey="payments">
                <AdminPhasePendingPage title="Payment Management" phase="Admin Phase 4" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/cod"
            element={
              <ProtectedAdminRoute moduleKey="cod">
                <AdminPhasePendingPage title="Cash on Delivery Management" phase="Admin Phase 4" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/shipping"
            element={
              <ProtectedAdminRoute moduleKey="shipping">
                <AdminPhasePendingPage title="Shipping Charge Settings" phase="Admin Phase 4" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/invoices"
            element={
              <ProtectedAdminRoute moduleKey="invoices">
                <AdminPhasePendingPage title="Invoices" phase="Admin Phase 4" />
              </ProtectedAdminRoute>
            }
          />

          {/* Admin Phase 5 – Reports, Management & Settings */}
          <Route
            path="/admin/reports/*"
            element={
              <ProtectedAdminRoute moduleKey="reports">
                <AdminPhasePendingPage title="Analytics & Business Reports" phase="Admin Phase 5" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/staff"
            element={
              <ProtectedAdminRoute moduleKey="staff">
                <AdminPhasePendingPage title="Staff Accounts" phase="Admin Phase 5" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/roles"
            element={
              <ProtectedAdminRoute moduleKey="roles">
                <AdminPhasePendingPage title="Roles & Permissions" phase="Admin Phase 5" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/notifications"
            element={
              <ProtectedAdminRoute moduleKey="notifications">
                <AdminPhasePendingPage title="Admin Notifications" phase="Admin Phase 5" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/activity-logs"
            element={
              <ProtectedAdminRoute moduleKey="staff">
                <AdminPhasePendingPage title="Activity Logs" phase="Admin Phase 5" />
              </ProtectedAdminRoute>
            }
          />
          <Route
            path="/admin/settings"
            element={
              <ProtectedAdminRoute moduleKey="settings">
                <AdminPhasePendingPage title="Website & Business Settings" phase="Admin Phase 5" />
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
