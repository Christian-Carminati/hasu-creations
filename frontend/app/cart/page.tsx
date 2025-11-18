"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/app/types";
import { Button } from "@/components/ui/Button";
import { Trash2 } from "lucide-react";
import { ShoppingBag } from "lucide-react";
import { Hand, Sprout, Sparkle } from "lucide-react";

// Dummy cart data
const dummyCartItems: { product: Product, quantity: number }[] = [
  {
    product: {
      id: 1,
      name: "Kimono Floreale",
      slug: "kimono-floreale",
      description: "",
      price: "120.00",
      category: { id: 1, name: "Kimono", slug: "kimono", description: "" },
      images: [{ id: 1, image_url: "https://via.placeholder.com/150/F6DCE9/4A2744?text=Kimono", alt_text: "Kimono" }],
      variants: [],
      created_at: "",
      updated_at: ""
    },
    quantity: 1,
  },
  {
    product: {
      id: 2,
      name: "Abito in Lino Naturale",
      slug: "abito-lino-naturale",
      description: "",
      price: "85.00",
      category: { id: 2, name: "Abiti", slug: "abiti", description: "" },
      images: [{ id: 2, image_url: "https://via.placeholder.com/150/F2E9D8/4A2744?text=Abito", alt_text: "Abito" }],
      variants: [],
      created_at: "",
      updated_at: ""
    },
    quantity: 2,
  },
];

const CartPage = () => {
  const subtotal = dummyCartItems.reduce((acc, item) => acc + parseFloat(item.product.price) * item.quantity, 0);
  const shipping = 15.00;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-background text-foreground pt-16">
      <div className="container mx-auto py-20 px-4">
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-5xl font-serif font-bold text-secondary mb-12 text-center"
        >
          Il Tuo Carrello
        </motion.h1>

        {dummyCartItems.length > 0 ? (
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Cart Items */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="lg:col-span-2 space-y-6"
            >
              {dummyCartItems.map((item) => (
                <div key={item.product.id} className="flex items-center bg-card p-4 rounded-lg shadow-md border border-border">
                  <Image
                    src={item.product.images[0].image_url}
                    alt={item.product.name}
                    width={100}
                    height={100}
                    className="rounded-md object-cover"
                  />
                  <div className="flex-grow ml-6">
                    <h2 className="text-lg font-serif text-secondary">{item.product.name}</h2>
                    <p className="text-primary font-semibold mt-1">${parseFloat(item.product.price).toFixed(2)}</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <input
                      type="number"
                      value={item.quantity}
                      min="1"
                      className="w-16 text-center bg-background border border-input rounded-md py-1"
                      readOnly // For demonstration
                    />
                    <button className="text-muted-foreground hover:text-red-500 transition-colors">
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Order Summary */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="bg-card p-8 rounded-lg shadow-lg border border-border h-fit"
            >
              <h2 className="text-2xl font-serif font-bold text-secondary border-b border-border pb-4 mb-4">Riepilogo Ordine</h2>
              <div className="space-y-4 text-muted-foreground">
                <div className="flex justify-between">
                  <span>Subtotale</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Spedizione</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-foreground border-t border-border pt-4 mt-4">
                  <span>Totale</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <div className="mt-8">
                <Button asChild className="w-full">
                  <Link href="/checkout">Procedi al Checkout</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <ShoppingBag size={60} className="mx-auto text-muted-foreground" />
            <h2 className="mt-6 text-2xl font-serif text-secondary">Il tuo carrello è vuoto</h2>
            <p className="mt-2 text-muted-foreground">Sembra che tu non abbia ancora aggiunto nulla.</p>
            <div className="mt-8">
              <Button asChild>
                <Link href="/products">Torna allo shopping</Link>
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
