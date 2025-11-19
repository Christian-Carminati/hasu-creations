"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { H1, H2, P } from "@/components/ui/Typography";
import { Hand, Heart, Sprout } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <Container>
        {/* Hero Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <H1 className="mb-6">La Nostra Storia</H1>
            <P className="text-lg mb-6">
              Hasu Creations nasce dalla passione per l'artigianato e l'amore per i dettagli. 
              Ogni capo è un'opera unica, pensata per esaltare la bellezza di chi lo indossa.
            </P>
            <P>
              Crediamo nella moda lenta, etica e sostenibile. Non seguiamo le tendenze passeggere, 
              ma creiamo pezzi senza tempo destinati a durare.
            </P>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-[500px] rounded-lg overflow-hidden"
          >
            <Image
              src="/placeholder.jpg" // Replace with actual image
              alt="Atelier Hasu Creations"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* Values */}
        <div className="mb-24">
          <div className="text-center mb-16">
            <H2>I Nostri Valori</H2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Hand className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">Artigianalità</h3>
              <p className="text-muted-foreground">
                Ogni cucitura, ogni dettaglio è realizzato a mano nel nostro atelier.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Sprout className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">Sostenibilità</h3>
              <p className="text-muted-foreground">
                Utilizziamo tessuti naturali e riduciamo al minimo gli sprechi.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">Passione</h3>
              <p className="text-muted-foreground">
                Mettiamo il cuore in tutto ciò che facciamo, per offrirti il meglio.
              </p>
            </motion.div>
          </div>
        </div>
      </Container>
    </div>
  );
}
