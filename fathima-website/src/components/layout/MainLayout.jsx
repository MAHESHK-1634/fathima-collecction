import { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import MobileBottomNavigation from '../navigation/MobileBottomNavigation';
import SearchOverlay from '../navigation/SearchOverlay';
import FloatingActions from '../common/WhatsAppButton';
import FloatingBuyButton from '../common/FloatingBuyButton';
import CartDrawer from '../cart/CartDrawer';
import ToastContainer from '../feedback/Toast';
import OfflineNotice from '../feedback/OfflineNotice';

export default function MainLayout({ children }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#FDF3EA] text-[#1C1C1C]">
      <OfflineNotice />
      <Header onOpenSearch={() => setSearchOpen(true)} />

      <main className="flex-1">{children}</main>

      <Footer />

      <FloatingBuyButton onOpenCart={() => setCartDrawerOpen(true)} />
      <FloatingActions />
      <MobileBottomNavigation onOpenSearch={() => setSearchOpen(true)} />
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <CartDrawer isOpen={cartDrawerOpen} onClose={() => setCartDrawerOpen(false)} />
      <ToastContainer />
    </div>
  );
}
