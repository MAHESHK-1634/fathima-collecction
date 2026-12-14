export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-[20px] border border-[#EFE2D5] overflow-hidden animate-pulse">
      <div className="aspect-[3/4] bg-[#F6DCC6]/60" />
      <div className="p-4 space-y-2.5">
        <div className="h-3 w-1/3 rounded-full bg-[#EFE2D5]" />
        <div className="h-4 w-4/5 rounded-full bg-[#EFE2D5]" />
        <div className="h-4 w-1/2 rounded-full bg-[#F6DCC6]" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
      {Array.from({ length: count }).map((_, idx) => (
        <ProductCardSkeleton key={idx} />
      ))}
    </div>
  );
}
