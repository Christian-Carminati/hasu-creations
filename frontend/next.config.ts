import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8000',
      },
      // Aggiungi qui i domini per le tue immagini reali
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com', // Se usi Cloudinary
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co', // Se usi Supabase
      },
    ],
  },
};

export default nextConfig;
