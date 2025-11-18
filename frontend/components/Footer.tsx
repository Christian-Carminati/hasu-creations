// frontend/components/Footer.tsx
import React from 'react';
import Link from 'next/link';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground p-8">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">Hasu Creations</h3>
          <p className="text-sm">
            Handmade • Sustainable • Unique
          </p>
          <p className="text-sm mt-2">
            &copy; {new Date().getFullYear()} Hasu Creations. Tutti i diritti riservati.
          </p>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">Link Utili</h3>
          <ul>
            <li className="mb-2">
              <Link href="/privacy" className="hover:text-primary transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li className="mb-2">
              <Link href="/terms" className="hover:text-primary transition-colors">
                Termini di Servizio
              </Link>
            </li>
            <li className="mb-2">
              <Link href="/faq" className="hover:text-primary transition-colors">
                FAQ
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4">Contatti</h3>
          <p className="text-sm">Email: info@hasucreations.com</p>
          <p className="text-sm">Telefono: +39 0123 456789</p>
          <div className="flex space-x-4 mt-4">
            {/* Social Media Icons Placeholder */}
            <a href="#" className="hover:text-primary transition-colors">Facebook</a>
            <a href="#" className="hover:text-primary transition-colors">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
