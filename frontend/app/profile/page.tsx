"use client";

import React from "react";
import { Container } from "@/components/ui/Container";
import { H1, H2 } from "@/components/ui/Typography";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { User, Package, MapPin, Heart, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-12 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen pt-24 pb-12">
        <Container className="text-center">
          <H1 className="mb-6">Il tuo Profilo</H1>
          <p className="mb-8">Accedi per visualizzare il tuo profilo.</p>
          <Link href="/login">
            <Button>Accedi</Button>
          </Link>
        </Container>
      </div>
    );
  }

  const menuItems = [
    {
      title: "I Miei Ordini",
      description: "Visualizza e traccia i tuoi ordini",
      icon: Package,
      href: "/profile/orders",
    },
    {
      title: "Indirizzi",
      description: "Gestisci i tuoi indirizzi di spedizione",
      icon: MapPin,
      href: "/profile/addresses",
    },
    {
      title: "Wishlist",
      description: "Vedi i tuoi prodotti preferiti",
      icon: Heart,
      href: "/wishlist",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 bg-background">
      <Container>
        <div className="mb-8 flex items-center justify-between">
          <div>
            <H1 className="mb-2">Benvenuto, {user.first_name}!</H1>
            <p className="text-muted-foreground">{user.email}</p>
          </div>
          <Button variant="outline" onClick={handleLogout} className="gap-2">
            <LogOut className="w-4 h-4" />
            Esci
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <div className="p-6 border border-border rounded-lg bg-card hover:shadow-md transition-shadow h-full">
                <item.icon className="w-10 h-10 text-primary mb-4" />
                <H2 className="text-xl mb-2">{item.title}</H2>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 p-6 border border-border rounded-lg bg-card">
          <H2 className="text-xl mb-4">Informazioni Account</H2>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-muted-foreground" />
              <span className="font-medium">Nome:</span> {user.first_name} {user.last_name}
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-muted-foreground" />
              <span className="font-medium">Email:</span> {user.email}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
