"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/app/types"
import { Button } from "@/components/ui/Button";
import { Hand, Sprout, Sparkle } from "lucide-react";
import Pattern from "@/components/ui/Pattern";

// Dummy product data for demonstration
const dummyProducts: Product[] = [
  {
    id: 1,
    name: "Kimono Floreale",
    slug: "kimono-floreale",
    description: "Un elegante kimono fatto a mano con motivi floreali.",
    price: "120.00",
    category: { id: 1, name: "Kimono", slug: "kimono", description: "" },
    images: [{ id: 1, image_url: "https://via.placeholder.com/300x200/F6DCE9/4A2744?text=Kimono+Floreale", alt_text: "Kimono Floreale" }],
    variants: [],
    created_at: "2023-01-01T00:00:00Z",
    updated_at: "2023-01-01T00:00:00Z",
  },
  {
    id: 2,
    name: "Abito in Lino Naturale",
    slug: "abito-lino-naturale",
    description: "Abito leggero e traspirante, ideale per l'estate.",
    price: "85.00",
    category: { id: 2, name: "Abiti", slug: "abiti", description: "" },
    images: [{ id: 2, image_url: "https://via.placeholder.com/300x200/F2E9D8/4A2744?text=Abito+Lino", alt_text: "Abito in Lino Naturale" }],
    variants: [],
    created_at: "2023-02-01T00:00:00Z",
    updated_at: "2023-02-01T00:00:00Z",
  },
  {
    id: 3,
    name: "Sciarpa di Seta Dipinta",
    slug: "sciarpa-seta-dipinta",
    description: "Sciarpa unica dipinta a mano con colori vivaci.",
    price: "45.00",
    category: { id: 3, name: "Accessori", slug: "accessori", description: "" },
    images: [{ id: 3, image_url: "https://via.placeholder.com/300x200/E85C8B/F6DCE9?text=Sciarpa+Seta", alt_text: "Sciarpa di Seta Dipinta" }],
    variants: [],
    created_at: "2023-03-01T00:00:00Z",
    updated_at: "2023-03-01T00:00:00Z",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section
        className="relative h-[75vh] flex items-center justify-center text-center overflow-hidden"
      >
        <div className="absolute inset-0 z-0 opacity-25">
          <Pattern />
        </div>
        <div className="absolute inset-0 bg-color-background/50 z-10"></div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-20 p-8"
        >
          <h1 className="text-5xl md:text-7xl font-serif font-[700] text-color-foreground drop-shadow-lg">
            Eleganza Artigianale
          </h1>
          <p className="mt-4 text-xl md:text-2xl font-[700] text-color-foreground/90 drop-shadow-md">
            Capi unici, realizzati a mano con passione.
          </p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-8"
          >
            <Button asChild>
              <Link href="/products">Scopri la Collezione</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* Values Section */}
      <section className="bg-muted py-20 px-4">
        <div className="container mx-auto grid md:grid-cols-3 gap-12 text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col items-center"
          >
            <Hand size={40} className="text-accent mb-4" />
            <h3 className="text-2xl font-serif text-secondary mb-3">Handmade</h3>
            <p className="text-muted-foreground">
              Ogni pezzo è realizzato a mano con la massima cura e attenzione ai dettagli.
            </p>
          </motion.div>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col items-center"
          >
            <Sprout size={40} className="text-accent mb-4" />
            <h3 className="text-2xl font-serif text-secondary mb-3">Sustainable</h3>
            <p className="text-muted-foreground">
              Selezioniamo materiali ecologici e sostenibili per ridurre il nostro impatto.
            </p>
          </motion.div>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col items-center"
          >
            <Sparkle size={40} className="text-accent mb-4" />
            <h3 className="text-2xl font-serif text-secondary mb-3">Unique</h3>
            <p className="text-muted-foreground">
              Le nostre collezioni sono prodotte in piccole quantità per garantire l&apos;esclusività.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="container mx-auto py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-4xl font-serif font-bold text-secondary mb-4">Prodotti in Evidenza</h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            Una selezione dei nostri capi più amati, scelti per rappresentare l&apos;essenza di Hasu Creations.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {dummyProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-16">
          <Button variant="accent" asChild>
            <Link href="/products">Vedi tutta la collezione</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
