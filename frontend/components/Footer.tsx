import Link from "next/link";
import { Container } from "./ui/Container";
import { H3, P, Small } from "./ui/Typography";
import { Input } from "./ui/Input";
import { Button } from "./ui/Button";
import { Instagram, Facebook, Twitter } from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground pt-16 pb-8">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-primary-foreground">Hasu Creations</h3>
            <P className="text-secondary-foreground/80 mt-0">
              Handcrafted corsets and dresses, made with love and precision for the modern romantic.
            </P>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <H3 className="text-primary-foreground text-lg">Shop</H3>
            <ul className="space-y-2">
              <li><Link href="/products?category=corsets" className="text-secondary-foreground/80 hover:text-primary-foreground transition-colors">Corsets</Link></li>
              <li><Link href="/products?category=dresses" className="text-secondary-foreground/80 hover:text-primary-foreground transition-colors">Dresses</Link></li>
              <li><Link href="/products?category=accessories" className="text-secondary-foreground/80 hover:text-primary-foreground transition-colors">Accessories</Link></li>
              <li><Link href="/products?new=true" className="text-secondary-foreground/80 hover:text-primary-foreground transition-colors">New Arrivals</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <H3 className="text-primary-foreground text-lg">Support</H3>
            <ul className="space-y-2">
              <li><Link href="/contact" className="text-secondary-foreground/80 hover:text-primary-foreground transition-colors">Contact Us</Link></li>
              <li><Link href="/about" className="text-secondary-foreground/80 hover:text-primary-foreground transition-colors">About Us</Link></li>
              <li><Link href="/faq" className="text-secondary-foreground/80 hover:text-primary-foreground transition-colors">FAQ</Link></li>
              <li><Link href="/shipping" className="text-secondary-foreground/80 hover:text-primary-foreground transition-colors">Shipping & Returns</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <H3 className="text-primary-foreground text-lg">Stay Connected</H3>
            <P className="text-secondary-foreground/80 mt-0">
              Subscribe to our newsletter for exclusive offers and updates.
            </P>
            <div className="flex gap-2">
              <Input placeholder="Your email" className="bg-secondary-foreground/10 border-secondary-foreground/20 text-secondary-foreground placeholder:text-secondary-foreground/50" />
              <Button variant="default">Subscribe</Button>
            </div>
            <div className="flex gap-4 pt-4">
              <Link href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer">
                <Instagram className="w-5 h-5 text-secondary-foreground/80 hover:text-primary-foreground cursor-pointer transition-colors" />
              </Link>
              <Link href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer">
                <Facebook className="w-5 h-5 text-secondary-foreground/80 hover:text-primary-foreground cursor-pointer transition-colors" />
              </Link>
              <Link href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer">
                <Twitter className="w-5 h-5 text-secondary-foreground/80 hover:text-primary-foreground cursor-pointer transition-colors" />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 pt-8 text-center">
          <Small className="text-secondary-foreground/60">
            &copy; {new Date().getFullYear()} Hasu Creations. All rights reserved.
          </Small>
        </div>
      </Container>
    </footer>
  );
}
