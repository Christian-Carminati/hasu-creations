"use client";

import { useEffect, useState } from 'react';
import { Product } from '../../../app/types'; // Adjust path as needed
import Image from 'next/image';
import { useParams } from 'next/navigation';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProduct() {
      if (!slug) return;
      try {
        const response = await fetch(`http://localhost:8000/api/products/${slug}/`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data: Product = await response.json();
        setProduct(data);
      } catch (error) {
        // Gestione corretta del tipo error
        if (error instanceof Error) {
          setError(error.message);
        } else {
          setError('An unknown error occurred');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [slug]);

  if (loading) {
    return <div className="container mx-auto p-4 text-center">Loading product details...</div>;
  }

  if (error) {
    return <div className="container mx-auto p-4 text-red-500 text-center">Error: {error}</div>;
  }

  if (!product) {
    return <div className="container mx-auto p-4 text-center">Product not found.</div>;
  }

  return (
    <div className="container mx-auto p-8">
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-1/2">
          {product.images.length > 0 && (
            <div className="relative w-full h-96 rounded-lg overflow-hidden shadow-lg">
              <Image
                src={product.images[0].image_url}
                alt={product.name}
                layout="fill"
                objectFit="cover"
                className="rounded-lg"
              />
            </div>
          )}
          {/* Add more images here if available */}
        </div>
        <div className="lg:w-1/2">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{product.name}</h1>
          <p className="text-gray-600 text-lg mb-4">{product.category.name}</p>
          <p className="text-gray-800 text-xl leading-relaxed mb-6">{product.description}</p>
          <p className="text-3xl font-bold text-indigo-600 mb-6">${product.price}</p>

          {product.variants.length > 0 && (
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">Available Variants</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {product.variants.map((variant) => (
                  <div key={variant.id} className="border p-4 rounded-md shadow-sm">
                    <p><strong>Color:</strong> {variant.color}</p>
                    <p><strong>Size:</strong> {variant.size}</p>
                    <p><strong>Material:</strong> {variant.material}</p>
                    <p><strong>Stock:</strong> {variant.stock}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button className="bg-indigo-600 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-indigo-700 transition-colors duration-300">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
