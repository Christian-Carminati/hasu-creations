"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { H1, H2, P } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Trash2, Plus, Minus, ArrowRight } from "lucide-react";

// Dummy cart data
const initialCartItems = [
  {
    id: 1,
    name: "Kimono Floreale",
    price: 120.00,
    quantity: 1,
    image: "/placeholder.jpg",
    variant: "Rosa / S"
  },
  {
    id: 2,
    name: "Sciarpa di Seta",
    price: 45.00,
    quantity: 2,
    image: "/placeholder.jpg",
    variant: "Unica"
  }
];

export default function CartPage() {
  const [cartItems, setCartItems] = useState(initialCartItems);

  const updateQuantity = (id: number, change: number) => {
    setCartItems(items => items.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(1, item.quantity + change);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }));
  };

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 100 ? 0 : 10;
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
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
            {cartItems.map((item) => (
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
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>
                
                <div className="flex-grow flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-serif font-medium text-lg">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">{item.variant}</p>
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
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1 rounded-md hover:bg-muted transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1 rounded-md hover:bg-muted transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="font-bold text-lg">€{(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 p-6 rounded-lg border bg-card space-y-6">
              <H2 className="text-xl">Riepilogo Ordine</H2>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotale</span>
                  <span>€{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Spedizione</span>
                  <span>{shipping === 0 ? "Gratuita" : `€${shipping.toFixed(2)}`}</span>
                </div>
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
