import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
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

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />

          {/* Phase 2 – Product Discovery */}
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/category/:slug" element={<ProductsPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/product/:slug" element={<ProductDetailsPage />} />

          {/* Phase 3 – Shopping Experience */}
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/checkout/success" element={<OrderSuccessPage />} />

          {/* Phase 4 – Customer Account */}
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

          {/* Phase 5 – Support & Information */}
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
