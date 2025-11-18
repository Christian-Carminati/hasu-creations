"use client";

import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import { Product } from "../types";
import { Filter, ArrowUpDown } from "lucide-react";

// Dummy product data for demonstration, expanded for this page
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
  {
    id: 4,
    name: "Gonna in Velluto",
    slug: "gonna-velluto",
    description: "Elegante gonna in velluto color prugna.",
    price: "75.00",
    category: { id: 4, name: "Gonne", slug: "gonne", description: "" },
    images: [{ id: 4, image_url: "https://via.placeholder.com/300x200/4A2744/F2E9D8?text=Gonna+Velluto", alt_text: "Gonna in Velluto" }],
    variants: [],
    created_at: "2023-04-01T00:00:00Z",
    updated_at: "2023-04-01T00:00:00Z",
  },
  {
    id: 5,
    name: "Top in Raso di Seta",
    slug: "top-raso-seta",
    description: "Top smanicato in raso di seta color verde foglia.",
    price: "60.00",
    category: { id: 5, name: "Top", slug: "top", description: "" },
    images: [{ id: 5, image_url: "https://via.placeholder.com/300x200/88A36E/F2E9D8?text=Top+Raso", alt_text: "Top in Raso di Seta" }],
    variants: [],
    created_at: "2023-05-01T00:00:00Z",
    updated_at: "2023-05-01T00:00:00Z",
  },
  {
    id: 6,
    name: "Borsa in Ecopelle",
    slug: "borsa-ecopelle",
    description: "Borsa a tracolla realizzata in ecopelle di alta qualità.",
    price: "95.00",
    category: { id: 3, name: "Accessori", slug: "accessori", description: "" },
    images: [{ id: 6, image_url: "https://via.placeholder.com/300x200/1A1A1A/F2E9D8?text=Borsa", alt_text: "Borsa in Ecopelle" }],
    variants: [],
    created_at: "2023-06-01T00:00:00Z",
    updated_at: "2023-06-01T00:00:00Z",
  },
];

const ProductsPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground pt-16">
      <div className="container mx-auto py-20 px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-serif font-bold text-secondary mb-4">La Nostra Collezione</h1>
          <p className="text-lg text-muted-foreground">Scopri tutti i capi unici realizzati a mano per te.</p>
        </motion.div>

        {/* Filters and Sorting Placeholder */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 bg-card p-4 rounded-lg border border-border gap-4">
          <div className="flex items-center space-x-4">
            <Filter size={20} className="text-muted-foreground" />
            <span className="text-muted-foreground font-medium">Filtra per: </span>
            <select className="bg-background border border-input rounded-md p-2">
              <option>Categoria</option>
            </select>
            <select className="bg-background border border-input rounded-md p-2">
              <option>Colore</option>
            </select>
          </div>
          <div className="flex items-center space-x-4">
            <ArrowUpDown size={20} className="text-muted-foreground" />
            <span className="text-muted-foreground font-medium">Ordina per: </span>
            <select className="bg-background border border-input rounded-md p-2">
              <option>Novità</option>
              <option>Prezzo crescente</option>
              <option>Prezzo decrescente</option>
            </select>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
        >
          {dummyProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default ProductsPage;