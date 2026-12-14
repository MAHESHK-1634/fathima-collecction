export const HERO_SLIDES = [
  {
    id: 'slide-1',
    eyebrow: 'NEW SEASON',
    title: 'Festive\nCollection',
    subtitle:
      'Modern ethnic wear for every celebration. Elegant designs, rich fabrics and timeless style.',
    primaryCta: { label: 'Shop the Collection', to: '/category/festive-wear' },
    secondaryCta: { label: 'Explore All', to: '/products' },
    image: '/images/hero-festive.jpg',
    imageAlt: 'Model in marigold embroidered festive lehenga co-ord set',
    bgGradient: 'from-[#6B4220] via-[#8F5C30] to-[#BD8347]',
  },
  {
    id: 'slide-2',
    eyebrow: 'ARTISANAL EDIT',
    title: 'Elegance Woven\nin Every Thread',
    subtitle:
      'Timeless Indian silhouettes crafted with handloom silk, intricate zari, and warm sophistication.',
    primaryCta: { label: 'Shop Ethnic Wear', to: '/category/ethnic-wear' },
    secondaryCta: { label: 'New Arrivals', to: '/products?filter=new' },
    image: '/images/hero-bridal-ethnic.jpg',
    imageAlt: 'Model in ivory silk embroidered kurta suit with terracotta Banarasi dupatta',
    bgGradient: 'from-[#4B2C14] via-[#6B401D] to-[#986032]',
  },
  {
    id: 'slide-3',
    eyebrow: 'HERITAGE DRAPES',
    title: 'Royal Silk\nSarees',
    subtitle:
      'Heirloom-inspired Banarasi and Kanjivaram drapes tailored for effortless wedding and festive grace.',
    primaryCta: { label: 'Shop Sarees', to: '/category/sarees' },
    secondaryCta: { label: 'View Best Sellers', to: '/products?sort=popular' },
    image: '/images/hero-silk-saree.jpg',
    imageAlt: 'Model draped in royal plum and antique gold Banarasi silk saree',
    bgGradient: 'from-[#5A3418] via-[#7A4A22] to-[#AC713A]',
  },
];

export const ANNOUNCEMENTS = [
  {
    id: 'ann-1',
    text: 'FESTIVE EDIT LIVE: Flat 15% OFF on Orders Above ₹2,999 — Use Code',
    code: 'FATHIMA15',
  },
  {
    id: 'ann-2',
    text: 'Complimentary Express Shipping Across India on Orders Above ₹999',
    code: null,
  },
  {
    id: 'ann-3',
    text: 'New Season Banarasi Sarees & Handcrafted Anarkalis Just Landed',
    code: 'NEW10',
  },
];

export const FLASH_OFFERS = [
  {
    id: 'offer-1',
    badge: 'LIMITED TIME',
    title: 'Festive Saree Edit',
    discount: 'Up to 35% Off',
    subtitle: 'Handwoven silk & organza drapes',
    code: 'DRAPE35',
    to: '/category/sarees',
    bg: 'bg-[#F6DCC6]',
  },
  {
    id: 'offer-2',
    badge: 'WEEKEND DROP',
    title: 'Breezy Co-ord Sets',
    discount: 'Extra ₹400 Off',
    subtitle: 'On orders above ₹2,499',
    code: 'COORD400',
    to: '/category/co-ords',
    bg: 'bg-[#FDF3EA]',
  },
  {
    id: 'offer-3',
    badge: 'FIRST ORDER',
    title: 'Welcome Privilege',
    discount: 'Flat 15% Off',
    subtitle: 'Valid on your first Fathima purchase',
    code: 'FATHIMA15',
    to: '/products',
    bg: 'bg-[#F6DCC6]',
  },
];

export const PROMO_BANNER = {
  eyebrow: 'LIMITED TIME ONLY',
  title: 'Up to 30% Off',
  subtitle: 'On selected timeless styles and new-season must-have arrivals.',
  ctaLabel: 'Shop the Sale',
  ctaTo: '/products?filter=sale',
  scriptLabel: 'Top Rated by Our Customers',
  socialProofText: 'Join 2,500+ happy shoppers who love our collections',
  extraCount: '+250',
  image: '/images/promo-lifestyle.jpg',
};
