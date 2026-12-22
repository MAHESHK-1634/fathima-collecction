import { Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="py-16 sm:py-24 px-4">
      <div className="max-w-lg mx-auto bg-white rounded-[28px] border border-[#EFE2D5] shadow-soft p-8 sm:p-12 text-center space-y-5">
        <span className="font-serif text-6xl text-[#D2622A] block leading-none">404</span>
        <h1 className="font-serif text-3xl text-[#1C1C1C]">Page Not Found</h1>
        <p className="text-sm text-[#7A4A22] leading-relaxed">
          The page or collection you’re looking for may have been moved or is no longer available.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-medium min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <Link
            to="/search"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FDF3EA] border border-[#EFE2D5] text-[#1C1C1C] text-sm font-medium min-h-[44px]"
          >
            <Search className="w-4 h-4" /> Search Styles
          </Link>
        </div>
      </div>
    </section>
  );
}
