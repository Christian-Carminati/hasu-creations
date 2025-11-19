"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { H1, H2, P } from "@/components/ui/Typography";
import { Hand, Sprout, Sparkle } from "lucide-react";
import Pattern from "@/components/ui/Pattern";

export default function Home() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <main className="flex min-h-screen flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Pattern />
          <div className="absolute inset-0 bg-background/30" /> {/* Overlay to soften pattern */}
          <Image
            src="/hero-bg.png"
            alt="Hero Background"
            fill
            className="object-cover opacity-40 mix-blend-overlay"
            priority
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        
        <Container className="relative z-10 text-center text-white">
          <motion.div
            initial="initial"
            animate="animate"
            variants={fadeIn}
          >
            <H1 className="text-5xl md:text-7xl font-serif mb-6 text-white drop-shadow-lg">
              Elegance Handcrafted
            </H1>
            <P className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto text-white/90 drop-shadow-md">
              Discover our collection of bespoke corsets and dresses, designed to celebrate your unique beauty.
            </P>
            <div className="flex gap-4 justify-center">
              <Link href="/products">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white border-none">
                  Shop Collection
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg" className="bg-transparent text-white border-white hover:bg-white hover:text-black">
                  Our Story
                </Button>
              </Link>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Featured Categories */}
      <section className="py-24 bg-background">
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <H2 className="mb-4">Curated Categories</H2>
            <P>Explore our most loved collections</P>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Corsets", image: "/category-corsets.png", href: "/products?category=corsets" },
              { name: "Dresses", image: "/category-dresses.png", href: "/products?category=dresses" }, // Placeholder until generated
              { name: "Accessories", image: "/category-accessories.png", href: "/products?category=accessories" },
            ].map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group relative h-96 overflow-hidden rounded-lg cursor-pointer"
              >
                <Link href={category.href}>
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <h3 className="text-3xl font-serif font-bold text-white">{category.name}</h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Value Proposition */}
      <section className="py-24 bg-secondary text-secondary-foreground">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {[
              { title: "Handcrafted", description: "Every piece is made by hand with attention to detail.", icon: Hand },
              { title: "Sustainable", description: "We use eco-friendly materials and ethical practices.", icon: Sprout },
              { title: "Custom Fit", description: "Made to measure options for the perfect fit.", icon: Sparkle },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <item.icon className="w-12 h-12 mx-auto mb-6 text-primary" />
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-secondary-foreground/80">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
