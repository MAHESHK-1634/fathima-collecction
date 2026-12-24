import ProductCard from './ProductCard';

export default function ProductGrid({ products = [] }) {
  return (
    <div className="-mx-3 sm:mx-0 bg-[#EFE2D5] sm:bg-transparent grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[1px] sm:gap-5 lg:gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
