import { Product } from '@/lib/services/products';

interface ProductSchemaProps {
  product: Product;
}

export default function ProductSchema({ product }: ProductSchemaProps) {
  const schema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.name,
    "image": product.images?.map(img => img.image) || [],
    "description": product.description,
    "brand": {
      "@type": "Brand",
      "name": "Hasu Creations"
    },
    "offers": {
      "@type": "Offer",
      "url": `https://hasu-creations.vercel.app/products/${product.slug}`,
      "priceCurrency": "EUR",
      "price": product.base_price,
      "availability": product.variants && product.variants.length > 0 
        ? "https://schema.org/InStock" 
        : "https://schema.org/OutOfStock",
    },
    ...(product.average_rating && product.review_count && {
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": product.average_rating,
        "reviewCount": product.review_count
      }
    })
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
