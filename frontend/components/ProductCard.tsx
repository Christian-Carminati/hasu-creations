import Image from 'next/image';
import Link from 'next/link';
import { Product } from '../app/types';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const imageUrl = product.images.length > 0 ? product.images[0].image_url : '/placeholder-image.png';

  return (
    <div className="group relative overflow-hidden rounded-lg shadow-md bg-card border border-border transition-shadow duration-300 hover:shadow-xl">
      <Link href={`/products/${product.slug}`}>
        <div className="relative w-full h-80 overflow-hidden">
          <Image
            src={imageUrl}
            alt={product.name}
            layout="fill"
            objectFit="cover"
            className="transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        <div className="p-4 text-center">
          <h2 className="text-xl font-serif text-secondary">{product.name}</h2>
          <p className="text-lg font-semibold text-primary mt-2">${parseFloat(product.price).toFixed(2)}</p>
        </div>
      </Link>
      <motion.div
        initial={{ y: '100%' }}
        whileHover={{ y: 0 }}
        transition={{ type: 'tween', duration: 0.3 }}
        className="absolute bottom-0 left-0 w-full"
      >
        <button className="w-full bg-accent text-accent-foreground py-3 flex items-center justify-center space-x-2">
          <ShoppingBag size={20} />
          <span>Aggiungi al Carrello</span>
        </button>
      </motion.div>
    </div>
  );
}
