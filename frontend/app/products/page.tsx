"use client";

import { useEffect, useState } from 'react';
import { Product } from '../types';
import ProductCard from '@/components/ProductCard'; // Adjust path as needed

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
  async function fetchProducts() {
    try {
      const response = await fetch('http://localhost:8000/api/products/');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: Product[] = await response.json();
      setProducts(data);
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

  fetchProducts();
}, []); // Aggiungi dependency array per eseguire solo al mount

  if (loading) {
    return <div className="container mx-auto p-4 text-center">Loading products...</div>;
  }

  if (error) {
    return <div className="container mx-auto p-4 text-red-500 text-center">Error: {error}</div>;
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-extrabold text-center mb-10 text-gray-800">Our Exquisite Collection</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          console.log(product),
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
