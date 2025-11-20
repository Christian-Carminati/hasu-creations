"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { H1, H2, P } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { Trash2, Plus, Minus, ArrowRight, Tag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";


export default function CartPage() {
  const { items, updateItem, removeItem, loading } = useCart();
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [couponError, setCouponError] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);

  const calculateSubtotal = () => {
    return items.reduce((sum, item) => {
      const price = item.variant_details?.price || 0;
      return sum + price * item.quantity;
    }, 0);
  };

  const applyCoupon = async () => {
    if (!couponCode.trim()) {
      setCouponError("Inserisci un codice coupon");
      return;
    }

    setCouponLoading(true);
    setCouponError("");

    try {
      // Validate coupon via backend
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api'}/coupons/?code=${couponCode}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`,
        },
      });

      if (!response.ok) {
        throw new Error('Coupon non valido');
      }

      const coupons = await response.json();
      if (coupons.length === 0) {
        throw new Error('Coupon non trovato');
      }

      const coupon = coupons[0];
      
      // Calculate discount
      const subtotal = calculateSubtotal();
      let discount = 0;
      
      if (coupon.discount_type === 'percentage') {
        discount = (subtotal * coupon.discount_value) / 100;
      } else {
        discount = coupon.discount_value;
      }

      setAppliedCoupon({ code: couponCode, discount });
      setCouponCode("");
    } catch (error) {
      setCouponError(error instanceof Error ? error.message : "Errore durante l'applicazione del coupon");
    } finally {
      setCouponLoading(false);
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponError("");
  };

  const subtotal = calculateSubtotal();
  const shipping = subtotal > 100 ? 0 : 10;
  const discount = appliedCoupon?.discount || 0;
  const total = subtotal + shipping - discount;

  if (loading) {
    return (
      <div className="min-h-screen bg-background pt-24 pb-12 flex items-center justify-center">
        <Container className="text-center">
          <P>Caricamento carrello...</P>
        </Container>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background pt-24 pb-12 flex items-center justify-center">
        <Container className="text-center">
          <H2 className="mb-4">Il tuo carrello è vuoto</H2>
          <P className="mb-8">Sembra che tu non abbia ancora aggiunto nulla.</P>
          <Button asChild size="lg">
            <Link href="/products">Inizia lo Shopping</Link>
          </Button>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <Container>
        <H1 className="mb-8">Il Tuo Carrello</H1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => {
              const product = item.variant_details?.product;
              const variant = item.variant_details;
              
              if (!product || !variant) return null;

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex gap-4 p-4 rounded-lg border bg-card"
                >
                  <div className="relative w-24 h-24 flex-shrink-0 overflow-hidden rounded-md bg-muted">
                    <Image
                      src="/placeholder.jpg"
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  
                  <div className="flex-grow flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-serif font-medium text-lg">
                          <Link href={`/products/${product.slug}`} className="hover:text-primary transition-colors">
                            {product.name}
                          </Link>
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {variant.color} / {variant.size}
                        </p>
                      </div>
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="flex justify-between items-center mt-4">
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => updateItem(item.id, item.quantity - 1)}
                          className="p-1 rounded-md hover:bg-muted transition-colors"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => updateItem(item.id, item.quantity + 1)}
                          className="p-1 rounded-md hover:bg-muted transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="font-bold text-lg">€{(variant.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 p-6 rounded-lg border bg-card space-y-6">
              <H2 className="text-xl">Riepilogo Ordine</H2>
              
              {/* Coupon Section */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Codice Sconto</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="SCONTO10"
                    className="flex-1 px-3 py-2 border rounded-md text-sm bg-background"
                    disabled={!!appliedCoupon}
                  />
                  <Button
                    onClick={applyCoupon}
                    disabled={couponLoading || !!appliedCoupon}
                    size="sm"
                    variant="outline"
                  >
                    {couponLoading ? "..." : "Applica"}
                  </Button>
                </div>
                {couponError && (
                  <p className="text-xs text-destructive">{couponError}</p>
                )}
                {appliedCoupon && (
                  <div className="flex items-center justify-between p-2 bg-primary/10 rounded-md">
                    <div className="flex items-center gap-2 text-sm">
                      <Tag className="w-4 h-4 text-primary" />
                      <span className="font-medium">{appliedCoupon.code}</span>
                    </div>
                    <button
                      onClick={removeCoupon}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotale</span>
                  <span>€{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Spedizione</span>
                  <span>{shipping === 0 ? "Gratuita" : `€${shipping.toFixed(2)}`}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-primary">
                    <span>Sconto</span>
                    <span>-€{discount.toFixed(2)}</span>
                  </div>
                )}
              </div>

              <div className="border-t pt-4 flex justify-between font-bold text-lg">
                <span>Totale</span>
                <span>€{total.toFixed(2)}</span>
              </div>

              <Button className="w-full" size="lg" asChild>
                <Link href="/checkout">
                  Procedi al Checkout <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>

              <p className="text-xs text-center text-muted-foreground mt-4">
                Spedizione gratuita per ordini superiori a €100
              </p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
