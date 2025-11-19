import Link from "next/link";
import Image from "next/image";
import { Product } from "@/lib/services/products";
import { Button } from "@/components/ui/Button";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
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
        </div>
      </Link>
      <div className="p-4">
        <h3 className="text-lg font-serif font-medium text-foreground">
          <Link href={`/products/${product.slug}`}>
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{product.description}</p>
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
