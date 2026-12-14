import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Heart, ShieldCheck } from 'lucide-react';
import Breadcrumbs from '../../components/common/Breadcrumbs';

export default function AboutPage() {
  return (
    <div className="py-6 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Breadcrumbs items={[{ label: 'About Us' }]} />

        {/* Hero Story Card */}
        <section className="bg-white rounded-[28px] border border-[#EFE2D5] overflow-hidden shadow-soft grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 p-7 sm:p-12 flex flex-col justify-center space-y-5">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2622A]">
              Our Brand Story (Editable Sample Content)
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl text-[#1C1C1C] leading-tight">
              Fathima Ladis Collection
            </h1>
            <p className="text-sm sm:text-base text-[#7A4A22] leading-relaxed">
              Born from a passion for Indian craftsmanship and effortless modern dressing, Fathima
              Ladis Collection curates refined sarees, embroidered Anarkalis, festive sets, and
              breathable contemporary co-ords tailored for women across India.
            </p>
            <p className="text-sm text-[#7A4A22]/85 leading-relaxed">
              Every silhouette balances comfortable fabrics—like mulmul-lined georgette, Chanderi
              silk, and featherlight organza—with warm, celebration-ready artistry.
            </p>
            <div className="pt-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-medium min-h-[46px]"
              >
                <span>Shop the Collection</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 min-h-[340px] bg-[#4D2C12]">
            <img
              src="/images/hero-bridal-ethnic.jpg"
              alt="Fathima Ladis Collection Editorial Look"
              className="w-full h-full object-cover object-[76%_top]"
            />
          </div>
        </section>

        {/* Philosophy Pillars */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: Sparkles,
              title: 'Fashion Philosophy',
              text: 'Thoughtful Indian designs that transition gracefully from intimate daytime gatherings to grand festive evenings.',
            },
            {
              icon: ShieldCheck,
              title: 'Product Quality',
              text: 'Skin-friendly linings, neat hand-finished detailing, and rich woven borders curated for lasting comfort.',
            },
            {
              icon: Heart,
              title: 'Customer Commitment',
              text: 'Transparent sizing guidance, friendly WhatsApp styling assistance, and a smooth 7-day return & exchange experience.',
            },
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-white rounded-[22px] border border-[#EFE2D5] p-6 shadow-card space-y-3"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#FDF3EA] flex items-center justify-center text-[#D2622A]">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-xl text-[#1C1C1C]">{pillar.title}</h2>
                <p className="text-xs sm:text-sm text-[#7A4A22] leading-relaxed">{pillar.text}</p>
              </div>
            );
          })}
        </section>
      </div>
    </div>
  );
}
