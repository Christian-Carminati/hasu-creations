"use client";

import React, { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { H1, P } from "@/components/ui/Typography";
import { wishlistService, WishlistItem } from "@/lib/services/wishlist";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Trash2, ShoppingBag } from "lucide-react";
import Image from "next/image";

export default function WishlistPage() {
  const { user, loading: authLoading } = useAuth();
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchWishlist = async () => {
    try {
      const data = await wishlistService.getWishlist();
      setItems(data);
    } catch (error) {
      console.error("Error fetching wishlist:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchWishlist();
    } else if (!authLoading) {
      setLoading(false);
    }
  }, [user, authLoading]);

  const handleRemove = async (id: number) => {
    try {
      await wishlistService.removeItem(id);
      setItems(items.filter((item) => item.id !== id));
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  const handleAddToCart = async (product: { slug: string }) => {
      // Note: This assumes the product has a default variant or we just add the first one.
      // Since we don't have variant selection here, we might redirect to product page
      // or handle it if we had variant info.
      // For now, let's redirect to product page.
      window.location.href = `/products/${product.slug}`;
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen pt-24 pb-12 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen pt-24 pb-12">
        <Container className="text-center">
          <H1 className="mb-6">La tua Wishlist</H1>
          <P className="mb-8">Accedi per visualizzare la tua lista dei desideri.</P>
          <Link href="/login">
            <Button>Accedi</Button>
          </Link>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 bg-background">
      <Container>
        <H1 className="mb-8">La tua Wishlist</H1>

        {items.length === 0 ? (
          <div className="text-center py-12">
            <P className="mb-6">Non hai ancora aggiunto articoli alla tua wishlist.</P>
            <Link href="/products">
              <Button variant="outline">Esplora i Prodotti</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-card rounded-lg overflow-hidden shadow-sm border border-border group"
              >
                {/* We need product details here. If backend doesn't send them, we need to update serializer */}
                {item.product_details ? (
                    <>
                        <div className="relative aspect-square overflow-hidden">
                        <Image
                            src={item.product_details.images[0]?.image_url || "/placeholder.jpg"}
                            alt={item.product_details.name}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                        </div>
                        <div className="p-6">
                        <Link href={`/products/${item.product_details.slug}`}>
                            <h3 className="text-xl font-serif font-bold mb-2 hover:text-primary transition-colors">
                            {item.product_details.name}
                            </h3>
                        </Link>
                        <p className="text-lg font-medium mb-4">
                            €{item.product_details.base_price}
                        </p>
                        <div className="flex gap-4">
                            <Button 
                                className="flex-1 gap-2"
                                onClick={() => item.product_details && handleAddToCart(item.product_details)}
                            >
                            <ShoppingBag className="w-4 h-4" />
                            Vedi Prodotto
                            </Button>
                            <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleRemove(item.id)}
                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                            >
                            <Trash2 className="w-4 h-4" />
                            </Button>
                        </div>
                        </div>
                    </>
                ) : (
                    <div className="p-6">
                        <P>Prodotto non disponibile (ID: {item.product})</P>
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleRemove(item.id)}
                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                        >
                            <Trash2 className="w-4 h-4" />
                        </Button>
                    </div>
                )}
              </div>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
