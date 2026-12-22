import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../../data/banners';

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeIndex];
  const totalLabel = String(HERO_SLIDES.length).padStart(2, '0');
  const currentLabel = String(activeIndex + 1).padStart(2, '0');

  const prevSlide = () =>
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section aria-label="Featured seasonal collections" className="relative">
      <div
        className={`relative overflow-hidden rounded-b-[28px] sm:rounded-b-[36px] bg-gradient-to-br ${current.bgGradient} transition-colors duration-700`}
      >
        {/* Full-bleed desktop editorial backdrop */}
        <div className="hidden lg:block absolute inset-0">
          <img
            key={current.id}
            src={current.image}
            alt={current.imageAlt}
            className="w-full h-full object-cover object-[75%_top] transition-opacity duration-700"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#4D2C12]/80 via-[#4D2C12]/35 to-transparent"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center lg:min-h-[580px] xl:min-h-[620px] pt-7 pb-8 lg:py-14 gap-7">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 text-[#FDF3EA] space-y-5 sm:space-y-6 lg:pr-8">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[1px] bg-[#F6DCC6]/80" />
                <span className="text-[11px] sm:text-xs font-medium tracking-[0.26em] uppercase text-[#F6DCC6]">
                  {current.eyebrow}
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[64px] font-normal leading-[1.06] tracking-tight text-white whitespace-pre-line drop-shadow-xs">
                {current.title}
              </h1>

              <p className="text-sm sm:text-base text-[#FDF3EA]/90 max-w-md leading-relaxed font-light">
                {current.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to={current.primaryCta.to}
                  className="inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-[#FDF3EA] hover:bg-white text-[#1C1C1C] text-xs sm:text-sm font-medium shadow-elevated transition-all hover:-translate-y-0.5 min-h-[46px]"
                >
                  <span>{current.primaryCta.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#D2622A]" />
                </Link>

                <Link
                  to={current.secondaryCta.to}
                  className="inline-flex items-center justify-center px-6 sm:px-7 py-3.5 rounded-full border border-white/50 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white text-xs sm:text-sm font-medium transition-all min-h-[46px]"
                >
                  {current.secondaryCta.label}
                </Link>
              </div>

              {/* Slide Indicator (01 ——— 03) */}
              <div className="flex items-center gap-4 pt-3 sm:pt-5">
                <span className="text-xs font-medium tracking-widest text-white">
                  {currentLabel}
                </span>

                <div className="flex items-center gap-2">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View slide ${idx + 1}: ${slide.eyebrow}`}
                      className={`h-[3px] rounded-full transition-all duration-300 ${
                        idx === activeIndex
                          ? 'w-12 bg-[#FDF3EA]'
                          : 'w-5 bg-white/30 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>

                <span className="text-xs font-medium tracking-widest text-white/70">
                  {totalLabel}
                </span>

                <div className="flex items-center gap-1.5 ml-2">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous hero slide"
                    className="w-8 h-8 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next hero slide"
                    className="w-8 h-8 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Mobile & Tablet Model Portrait Frame */}
            <div className="lg:hidden relative h-[320px] sm:h-[400px] rounded-[24px] overflow-hidden shadow-elevated border border-white/15">
              <img
                key={`${current.id}-mobile`}
                src={current.image}
                alt={current.imageAlt}
                className="w-full h-full object-cover object-[74%_top]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
