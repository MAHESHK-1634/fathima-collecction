import { Truck, ShieldCheck, CreditCard, Headphones } from 'lucide-react';

const BENEFITS = [
  {
    icon: Truck,
    title: 'Free Shipping',
    subtitle: 'On all orders above ₹999',
  },
  {
    icon: ShieldCheck,
    title: 'Easy Returns',
    subtitle: '7-day return & exchange policy',
  },
  {
    icon: CreditCard,
    title: 'Secure Payments',
    subtitle: 'COD & 100% encrypted checkout',
  },
  {
    icon: Headphones,
    title: 'Customer Support',
    subtitle: 'Mon - Sat, 10 AM to 7 PM',
  },
];

export default function TrustBar() {
  return (
    <section aria-label="Shopping benefits" className="py-4 sm:py-8 border-b border-[#EFE2D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-4 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-center justify-center sm:justify-start gap-3.5">
                <div
                  title={`${item.title} — ${item.subtitle}`}
                  aria-label={item.title}
                  className="w-11 h-11 rounded-2xl bg-white border border-[#EFE2D5] flex items-center justify-center shrink-0 text-[#7A4A22] shadow-xs"
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="hidden sm:block">
                  <h3 className="text-xs sm:text-sm font-semibold text-[#1C1C1C]">
                    {item.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#7A4A22]/80 mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
