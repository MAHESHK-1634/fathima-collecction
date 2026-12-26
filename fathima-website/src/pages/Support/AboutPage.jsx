import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sparkles,
  Heart,
  ShieldCheck,
  Play,
  Instagram,
  Film,
  Scissors,
  Layers,
  Ruler,
  PackageCheck,
  MessageCircle,
} from 'lucide-react';
import { BRAND_CONFIG } from '../../styles/designTokens';
import Breadcrumbs from '../../components/common/Breadcrumbs';
import Modal from '../../components/common/Modal';
import InstagramGallery from '../../components/home/InstagramGallery';
import BrandLogo from '../../components/common/BrandLogo';

const LOOKBOOK_REELS = [
  {
    id: 'reel-1',
    title: 'Haldi & Festive Lehenga Styling',
    duration: '0:28',
    tag: 'Festive Reel',
    caption: 'Pair our Marigold Embroidered Festive Set with temple jhumkas and soft curls.',
    image: '/images/prod-yellow-festive.jpg',
    secondaryImage: '/images/hero-festive.jpg',
    productName: 'Marigold Embroidered Festive Set',
    productLink: '/product/marigold-embroidered-festive-set',
  },
  {
    id: 'reel-2',
    title: 'How to Drape Banarasi Silk Effortlessly',
    duration: '0:35',
    tag: 'Drape Guide',
    caption: 'Pinning pleats cleanly for all-evening comfort in our Royal Plum Banarasi Saree.',
    image: '/images/prod-purple-saree.jpg',
    secondaryImage: '/images/hero-silk-saree.jpg',
    productName: 'Royal Plum Banarasi Silk Saree',
    productLink: '/product/royal-plum-banarasi-silk-saree',
  },
  {
    id: 'reel-3',
    title: 'Day-to-Dinner Co-ord Transitions',
    duration: '0:22',
    tag: 'Styling Story',
    caption: 'Layer the sheer floral cape for brunch and switch to statement earrings by evening.',
    image: '/images/prod-floral-coord.jpg',
    secondaryImage: '/images/prod-rose-organza-saree.jpg',
    productName: 'Blush Floral Cape Co-ord Set',
    productLink: '/product/blush-floral-cape-co-ord-set',
  },
  {
    id: 'reel-4',
    title: 'Inside the Olive Anarkali Twirl',
    duration: '0:30',
    tag: 'Atelier Look',
    caption: '16-kali Chanderi silhouette lined in breathable cotton voile for effortless movement.',
    image: '/images/prod-olive-anarkali.jpg',
    secondaryImage: '/images/prod-terracotta-anarkali.jpg',
    productName: 'Olive Zari Embroidered Anarkali',
    productLink: '/product/olive-zari-embroidered-anarkali',
  },
];

const CRAFT_PILLARS = [
  {
    step: '01',
    icon: Layers,
    title: 'Curated Fabrics',
    detail:
      'From Katan silk and Chanderi blends to cotton-mulmul linings, every fabric is selected for Indian weather and graceful drape.',
  },
  {
    step: '02',
    icon: Scissors,
    title: 'Artisanal Detailing',
    detail:
      'Fine zari motifs, gotta patti borders, and delicate schiffli eyelet work finished with neat interior seams.',
  },
  {
    step: '03',
    icon: Ruler,
    title: 'Inclusive Sizing (XS–XXL)',
    detail:
      'Thoughtfully graded Indian fits with transparent bust, waist, hip, and garment length measurements.',
  },
  {
    step: '04',
    icon: PackageCheck,
    title: 'Thoughtful Care & Delivery',
    detail:
      'Carefully folded garment dispatch across India with a 7-day sample return and size exchange promise.',
  },
];

export default function AboutPage() {
  const [activeReel, setActiveReel] = useState(null);
  const [reelFrame, setReelFrame] = useState(0);

  const whatsappUrl = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hello Fathima Ladis Collection, I would love to learn more about your collections and styling.'
  )}`;

  return (
    <div className="py-3.5 sm:py-10 space-y-7 sm:space-y-14">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-7 sm:space-y-14">
        <Breadcrumbs items={[{ label: 'About Us' }]} />

        {/* 1. Hero Story Card */}
        <section className="bg-white rounded-[28px] border border-[#EFE2D5] overflow-hidden shadow-soft grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 p-5 sm:p-12 flex flex-col justify-center space-y-5">
            <BrandLogo variant="full" theme="light" imgClassName="h-24 sm:h-28 w-auto" className="self-start" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2622A]">
              Our Brand Story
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
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-sm font-medium min-h-[46px]"
              >
                <span>Shop the Collection</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-[#EFE2D5] bg-[#FDF3EA] hover:bg-[#F6DCC6] text-[#1C1C1C] text-sm font-medium min-h-[46px]"
              >
                Talk to Our Stylists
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

        {/* 2. Philosophy Pillars */}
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

        {/* 3. Instagram Lookbook Reels / Video Stories */}
        <section aria-label="Lookbook video stories" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2622A] mb-1.5">
                <Film className="w-3.5 h-3.5" /> Lookbook Reels & Styling Videos
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#1C1C1C]">
                In Motion: Festive & Everyday Styling
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#7A4A22] max-w-sm">
              Tap any reel preview to watch styling highlights and shop the featured outfit.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {LOOKBOOK_REELS.map((reel) => (
              <button
                key={reel.id}
                type="button"
                onClick={() => {
                  setActiveReel(reel);
                  setReelFrame(0);
                }}
                className="group flex flex-col rounded-[20px] overflow-hidden bg-white border border-[#EFE2D5] text-left shadow-card hover:shadow-elevated transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D2622A]"
              >
                {/* Clean Video Poster Thumbnail */}
                <div className="relative aspect-[4/5] w-full bg-[#4D2C12] overflow-hidden">
                  <img
                    src={reel.image}
                    alt={reel.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/50 via-transparent to-[#1C1C1C]/20"
                  />

                  {/* Top Compact Single-Line Meta */}
                  <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between gap-1.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#1C1C1C]/70 backdrop-blur-sm text-white text-[9.5px] sm:text-[10px] font-semibold tracking-wider uppercase whitespace-nowrap">
                      {reel.tag}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-black/55 backdrop-blur-sm text-white text-[9.5px] sm:text-[10px] font-medium tabular-nums shrink-0">
                      {reel.duration}
                    </span>
                  </div>

                  {/* Corner Play Pill (Unobstructed Model View) */}
                  <span className="absolute bottom-2.5 right-2.5 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/95 group-hover:bg-[#D2622A] text-[#1C1C1C] group-hover:text-white flex items-center justify-center shadow-md transition-all group-hover:scale-105">
                    <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current ml-0.5" />
                  </span>
                </div>

                {/* Crisp Editorial Caption Below Image */}
                <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between gap-2 bg-white">
                  <div className="space-y-1">
                    <h3 className="font-serif text-[13.5px] sm:text-base font-medium text-[#1C1C1C] leading-snug group-hover:text-[#D2622A] transition-colors">
                      {reel.title}
                    </h3>
                    <p className="hidden sm:block text-xs text-[#7A4A22]/85 line-clamp-2 leading-relaxed">
                      {reel.caption}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#D2622A]">
                    <span>Watch Reel</span>
                    <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 4. Craft & Fabric Story Split */}
        <section className="bg-[#F6DCC6]/55 rounded-[28px] border border-[#EFE2D5] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 h-72 sm:h-96 lg:h-full">
            <img
              src="/images/promo-lifestyle.jpg"
              alt="Handwoven fabrics and warm editorial styling"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 space-y-6">
            <div>
              <span className="font-script text-2xl text-[#D2622A] block">
                From Loom to Wardrobe
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#1C1C1C] mt-1">
                How We Curate Every Collection
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CRAFT_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="bg-white rounded-2xl border border-[#EFE2D5] p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="w-4 h-4 text-[#D2622A]" />
                      <span className="text-xs font-serif font-semibold text-[#7A4A22]/60">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-[#1C1C1C]">{item.title}</h3>
                    <p className="text-xs text-[#7A4A22] leading-relaxed">{item.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* 5. Reused Styled on Instagram Gallery */}
      <InstagramGallery />

      {/* 6. Community & WhatsApp Styling Concierge CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <section className="rounded-[28px] bg-[#4D2C12] text-[#FDF3EA] p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-elevated">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F4C762]">
              <Instagram className="w-3.5 h-3.5" /> Follow @fathimaladis • Personal Concierge
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-white">
              Looking for Custom Sizing or Wedding Outfit Recommendations?
            </h2>
            <p className="text-xs sm:text-sm text-[#FDF3EA]/80 leading-relaxed">
              Connect with our stylists on WhatsApp or explore our curated sarees, festive sets,
              and Anarkalis tailored for your upcoming celebration.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-white text-xs sm:text-sm font-semibold min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <Link
              to="/products?filter=new"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FDF3EA] hover:bg-white text-[#1C1C1C] text-xs sm:text-sm font-medium min-h-[44px]"
            >
              <span>Browse New Arrivals</span>
              <ArrowRight className="w-4 h-4 text-[#D2622A]" />
            </Link>
          </div>
        </section>
      </div>

      {/* Lookbook Reel Preview Modal */}
      <Modal
        isOpen={Boolean(activeReel)}
        onClose={() => setActiveReel(null)}
        title={activeReel?.title || 'Lookbook Story'}
        maxWidth="max-w-lg"
      >
        {activeReel && (
          <div className="space-y-4">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#4D2C12]">
              <img
                src={reelFrame === 0 ? activeReel.image : activeReel.secondaryImage}
                alt={activeReel.title}
                className="w-full h-full object-cover object-top animate-lookbook-pan"
              />
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/60 text-white text-[11px] font-medium">
                @fathimaladis • {activeReel.duration} Lookbook Preview
              </div>
              <div className="absolute bottom-3 inset-x-3 flex gap-2">
                {[activeReel.image, activeReel.secondaryImage].map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setReelFrame(idx)}
                    className={`flex-1 h-1.5 rounded-full transition-colors ${
                      reelFrame === idx ? 'bg-white' : 'bg-white/40'
                    }`}
                    aria-label={`View lookbook angle ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

            <p className="text-sm text-[#7A4A22] leading-relaxed">{activeReel.caption}</p>

            <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#EFE2D5]">
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-[#D2622A] font-semibold">
                  Featured Outfit
                </p>
                <p className="text-sm font-medium text-[#1C1C1C] truncate">
                  {activeReel.productName}
                </p>
              </div>
              <Link
                to={activeReel.productLink}
                onClick={() => setActiveReel(null)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#D2622A] hover:bg-[#B64F1D] text-white text-xs font-semibold shrink-0"
              >
                <span>Shop Look</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
