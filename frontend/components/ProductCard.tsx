import Link from "next/link";
import Image from "next/image";
import { Product } from "@/lib/services/products";
import { Button } from "@/components/ui/Button";
import { Star, Heart } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  averageRating?: number;
  reviewCount?: number;
}

export default function ProductCard({ product, averageRating = 0, reviewCount = 0 }: ProductCardProps) {
  const { isInWishlist, addItem, removeItem } = useWishlist();
  const { user } = useAuth();
  
  // Use props or fallback to product fields
  const rating = averageRating || product.average_rating || 0;
  const count = reviewCount || product.review_count || 0;
  
  // Calculate filled stars
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  const isWishlisted = isInWishlist(product.id);

  // We need access to the items list to find the ID for removal
  const { items } = useWishlist();
  
  const handleWishlistClick = async (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (!user) {
          window.location.href = '/login';
          return;
      }

      if (isWishlisted) {
          const item = items.find(i => i.product === product.id);
          if (item) {
              await removeItem(item.id);
          }
      } else {
          await addItem(product.id);
      }
  };

  return (
    <div className="group relative overflow-hidden rounded-lg bg-card shadow-sm transition-all hover:shadow-md">
      <Link href={`/products/${product.slug}`}>
        <div className="aspect-[3/4] relative overflow-hidden bg-muted">
          <Image
            src="/placeholder.jpg"
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <button
            onClick={handleWishlistClick}
            className="absolute top-3 right-3 p-2 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background transition-colors shadow-sm z-10"
          >
            <Heart 
                className={cn(
                    "w-5 h-5 transition-colors", 
                    isWishlisted ? "fill-red-500 text-red-500" : "text-foreground"
                )} 
            />
          </button>
        </div>
      </Link>
      <div className="p-4">
        <h3 className="text-lg font-serif font-medium text-foreground">
          <Link href={`/products/${product.slug}`}>
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{product.description}</p>
        
        {/* Rating */}
        {/* Rating */}
        {count > 0 && (
          <div className="mt-2 flex items-center gap-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < fullStars
                      ? "fill-yellow-400 text-yellow-400"
                      : i === fullStars && hasHalfStar
                      ? "fill-yellow-400/50 text-yellow-400"
                      : "fill-none text-gray-300"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground ml-1">
              ({count})
            </span>
          </div>
        )}

        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-bold text-primary">€{product.base_price}</span>
          <Button variant="outline" size="sm" asChild>
            <Link href={`/products/${product.slug}`}>Dettagli</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
