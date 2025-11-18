"use client";

import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import { ShoppingBag, UserPen, SquareUserRound } from 'lucide-react';
import { motion } from 'framer-motion';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-card/80 backdrop-blur-sm border-b border-border' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto flex justify-between items-center p-4 text-foreground ">
        <div className="hidden md:flex items-center space-x-6">
          <Link href="/products" className="hover:text-primary transition-colors">
            Prodotti
          </Link>
          <Link href="/about" className="hover:text-primary transition-colors">
            Chi Siamo
          </Link>
        </div>

        <Link href="/" className="text-3xl font-serif font-bold text-secondary absolute left-1/2 -translate-x-1/2">
          Hasu Creations
        </Link>

        <div className="flex items-center space-x-4">
          <Link href="/contact" className="hidden md:block hover:text-primary transition-colors">
            <UserPen size={20} />
          </Link>
          <Link href="/cart" className="hover:text-primary transition-colors">
            <ShoppingBag size={20} />
          </Link>
          <Link href="/login" className="hover:text-primary transition-colors">
            <SquareUserRound size={20} />
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
