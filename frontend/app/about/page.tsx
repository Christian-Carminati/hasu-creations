"use client";

import { motion } from "framer-motion";
import { Hand, Sprout, Sparkle } from "lucide-react";
import Image from "next/image";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <section className="relative h-[75vh] flex items-center justify-center text-center bg-cover bg-center" style={{ backgroundImage: "url('/banners/lotus_banner.jpg')" }}>
        <div className="absolute inset-0 bg-black/25"></div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 container mx-auto py-20 px-4 text-center"
        >
          <motion.h1
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-5xl font-serif font-bold text-white mb-6"
          >
            La Nostra Storia
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-lg text-white/90 max-w-3xl mx-auto"
          >
            Hasu (蓮) è la parola giapponese per fiore di loto, un simbolo di purezza, rinascita e bellezza. Hasu Creations nasce da questa ispirazione: creare abiti che non siano solo indumenti, ma espressioni di arte e individualità.
          </motion.p>
        </motion.div>
      </section>

      <div className="bg-muted py-20 px-4">
        <div className="container mx-auto grid md:grid-cols-3 gap-12 text-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col items-center p-6"
          >
            <Hand size={40} className="text-accent mb-4" />
            <h3 className="text-2xl font-serif font-bold text-secondary mb-3">Handmade</h3>
            <p className="text-muted-foreground">
              Ogni pezzo è realizzato a mano con la massima cura e attenzione ai dettagli. Crediamo nel valore dell artigianato e nell unicità che solo il tocco umano può dare.
            </p>
          </motion.div>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col items-center p-6"
          >
            <Sprout size={40} className="text-accent mb-4" />
            <h3 className="text-2xl font-serif font-bold text-secondary mb-3">Sustainable</h3>
            <p className="text-muted-foreground">
              Selezioniamo materiali ecologici e sostenibili, riducendo al minimo il nostro impatto ambientale. La moda può e deve essere responsabile.
            </p>
          </motion.div>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col items-center p-6"
          >
            <Sparkle size={40} className="text-accent mb-4" />
            <h3 className="text-2xl font-serif font-bold text-secondary mb-3">Unique</h3>
            <p className="text-muted-foreground">
              Le nostre collezioni sono prodotte in piccole quantità per garantire che ogni capo sia speciale come la persona che lo indossa. Vogliamo che tu ti senta unica.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
