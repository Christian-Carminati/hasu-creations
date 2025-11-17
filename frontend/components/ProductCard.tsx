// frontend/components/ProductCard.tsx
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '../app/types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const imageUrl = product.images.length > 0 ? product.images[0].image_url : '/placeholder-image.png'; // Use a placeholder if no image

  return (
    <Link href={`/products/${product.slug}`} className="border rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 ease-in-out overflow-hidden">
      <div className="relative w-full h-48">
        <Image
          src={imageUrl}
          alt={product.name}
          layout="fill"
          objectFit="cover"
          className="rounded-t-lg"
        />
      </div>
      <div className="p-4">
        <h2 className="text-xl font-semibold text-gray-800">{product.name}</h2>
        <p className="text-gray-600 text-sm mt-1">{product.category.name}</p>
        <p className="text-lg font-bold text-gray-900 mt-2">${product.price}</p>
      </div>
    </Link>
  );
}
