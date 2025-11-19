export function ProductCardSkeleton() {
  return (
    <div className="group relative overflow-hidden rounded-lg bg-card shadow-sm animate-pulse">
      <div className="aspect-[3/4] relative overflow-hidden bg-muted"></div>
      <div className="p-4 space-y-3">
        <div className="h-6 bg-muted rounded w-3/4"></div>
        <div className="h-4 bg-muted rounded w-1/2"></div>
        <div className="flex items-center justify-between">
          <div className="h-6 bg-muted rounded w-20"></div>
          <div className="h-9 bg-muted rounded w-16"></div>
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
