import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ArrowRight } from 'lucide-react';

const NAV_ITEMS = [
  {
    label: 'Home',
    to: '/',
    hasDropdown: false,
  },
  {
    label: 'Collections',
    to: '/products',
    hasDropdown: true,
    highlight: 'Shop By Category',
    image: '/images/prod-purple-saree.jpg',
    subLinks: [
      { label: 'All Collections', to: '/products' },
      { label: 'Silk & Organza Sarees', to: '/category/sarees' },
      { label: 'Festive Wear & Lehengas', to: '/category/festive-wear' },
      { label: 'Dresses & Anarkalis', to: '/category/dresses' },
      { label: 'Co-ord Sets', to: '/category/co-ords' },
      { label: 'Tops & Kurtis', to: '/category/tops' },
      { label: 'Ethnic Suit Sets', to: '/category/ethnic-wear' },
    ],
  },
  {
    label: 'New & Sale',
    to: '/products?filter=new',
    hasDropdown: true,
    isAccent: true,
    highlight: 'Season Highlights',
    image: '/images/prod-yellow-festive.jpg',
    subLinks: [
      { label: 'New Arrivals', to: '/products?filter=new' },
      { label: 'Trending Now', to: '/products?filter=trending' },
      { label: 'Best Sellers', to: '/products?sort=popular' },
      { label: 'Festive Sale (Up to 35% Off)', to: '/products?filter=sale' },
      { label: 'Styles Under ₹2,999', to: '/products?maxPrice=2999' },
    ],
  },
  {
    label: 'About',
    to: '/about',
    hasDropdown: false,
  },
  {
    label: 'Contact',
    to: '/contact',
    hasDropdown: false,
  },
];

export default function NavigationMenu({ isOverHero = false }) {
  const [activeMenu, setActiveMenu] = useState(null);
  const location = useLocation();

  return (
    <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
      {NAV_ITEMS.map((item) => {
        const isOpen = item.hasDropdown && activeMenu === item.label;
        const isCurrent =
          item.to === '/'
            ? location.pathname === '/'
            : !item.hasDropdown && location.pathname.startsWith(item.to);

        return (
          <div
            key={item.label}
            className="relative py-2"
            onMouseEnter={() => item.hasDropdown && setActiveMenu(item.label)}
            onMouseLeave={() => item.hasDropdown && setActiveMenu(null)}
          >
            <Link
              to={item.to}
              onFocus={() => item.hasDropdown && setActiveMenu(item.label)}
              className={`inline-flex items-center gap-1.5 text-[14px] font-medium tracking-wide transition-colors pb-0.5 ${
                item.isAccent
                  ? isOverHero
                    ? 'text-[#F4C762] hover:text-white'
                    : 'text-[#D2622A] hover:text-[#B64F1D]'
                  : isOverHero
                  ? `text-[#FDF3EA]/95 hover:text-white ${
                      isCurrent ? 'border-b border-[#F4C762] text-white' : ''
                    }`
                  : `text-[#1C1C1C] hover:text-[#D2622A] ${
                      isCurrent ? 'border-b border-[#D2622A] text-[#D2622A]' : ''
                    }`
              }`}
            >
              <span>{item.label}</span>
              {item.hasDropdown && (
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              )}
            </Link>

            {isOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[450px] z-50">
                <div className="bg-[#FDF3EA] rounded-[22px] border border-[#EFE2D5] shadow-elevated p-4 grid grid-cols-12 gap-4 animate-fade-slide-up">
                  <div className="col-span-7 flex flex-col justify-between py-1">
                    <div>
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#D2622A] mb-2">
                        {item.highlight}
                      </p>
                      <ul className="space-y-1">
                        {item.subLinks.map((sub) => (
                          <li key={sub.label}>
                            <Link
                              to={sub.to}
                              onClick={() => setActiveMenu(null)}
                              className="block py-1.5 px-2.5 -mx-2.5 rounded-xl text-[13px] text-[#1C1C1C] hover:bg-white hover:text-[#D2622A] font-medium transition-colors"
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to={item.to}
                      onClick={() => setActiveMenu(null)}
                      className="inline-flex items-center gap-1.5 mt-3 text-xs font-semibold text-[#7A4A22] hover:text-[#D2622A]"
                    >
                      Explore {item.label} <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <Link
                    to={item.to}
                    onClick={() => setActiveMenu(null)}
                    className="col-span-5 relative rounded-2xl overflow-hidden aspect-[3/4] group bg-[#F6DCC6]"
                  >
                    <img
                      src={item.image}
                      alt={item.label}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1C1C1C]/75 to-transparent p-3">
                      <span className="text-xs font-serif text-white">{item.label}</span>
                    </div>
                  </Link>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}
