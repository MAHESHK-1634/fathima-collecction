import { BRAND_CONFIG } from '../../styles/designTokens';

/**
 * Unified Fathima Collections brand logo renderer.
 * Supports:
 * - "lockup": Borderless filigree FC crest + hairline divider + serif wordmark (Header, Drawer, Admin Sidebar)
 * - "full": Complete FC + Fathima Collections emblem (Footer, Auth, About)
 * - "mark": Compact crest emblem (Auth, Invoice, Order Success)
 */
export default function BrandLogo({
  variant = 'lockup',
  theme = 'light', // 'light' | 'dark' | 'hero'
  subtitle,
  collapsed = false,
  className = '',
  imgClassName = '',
}) {
  const isDark = theme === 'dark' || theme === 'hero';

  if (variant === 'full') {
    return (
      <div
        className={`inline-flex items-center justify-center ${
          isDark
            ? 'bg-white rounded-2xl px-4 py-3 border border-[#E8A317]/35 shadow-sm'
            : ''
        } ${className}`}
      >
        <img
          src={BRAND_CONFIG.logo}
          alt={BRAND_CONFIG.name}
          className={`object-contain select-none ${imgClassName || 'h-24 w-auto'}`}
        />
      </div>
    );
  }

  if (variant === 'mark') {
    return (
      <span
        className={`inline-flex items-center justify-center shrink-0 ${
          isDark ? 'rounded-xl bg-white/95 border border-[#E8A317]/40 p-1 shadow-xs' : ''
        } ${className}`}
      >
        <img
          src={BRAND_CONFIG.logoMark}
          alt={BRAND_CONFIG.name}
          className={`object-contain select-none ${imgClassName || 'w-10 h-10'}`}
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 min-w-0 ${className}`}>
      <span
        className={`inline-flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shrink-0 ${
          isDark
            ? 'w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-[#FDF3EA] to-[#F6DCC6] border border-[#F4C762]/70 p-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.22)]'
            : 'h-11 sm:h-12 w-auto'
        }`}
      >
        <img
          src={BRAND_CONFIG.logoMark}
          alt={BRAND_CONFIG.name}
          className={`h-full w-auto object-contain select-none drop-shadow-[0_1px_1px_rgba(122,74,34,0.12)] ${imgClassName}`}
        />
      </span>

      {!collapsed && (
        <>
          <span
            aria-hidden="true"
            className={`hidden sm:block w-[1px] h-7 shrink-0 ${
              isDark ? 'bg-[#F4C762]/30' : 'bg-[#D2622A]/25'
            }`}
          />
          <span className="flex flex-col leading-none min-w-0">
            <span
              className={`font-serif text-[18px] sm:text-[21px] font-semibold tracking-[0.09em] truncate transition-colors ${
                isDark ? 'text-[#FDF3EA]' : 'text-[#1C1C1C]'
              }`}
            >
              FATHIMA
            </span>
            <span
              className={`text-[9px] sm:text-[10px] tracking-[0.26em] uppercase font-semibold mt-0.5 truncate transition-colors ${
                theme === 'dark' || theme === 'hero' ? 'text-[#F4C762]' : 'text-[#8B1E2F]'
              }`}
            >
              {subtitle || 'Collections'}
            </span>
          </span>
        </>
      )}
    </span>
  );
}
