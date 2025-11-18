"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { User, Mail, Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

const RegisterPage = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-12 px-4 pt-16">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <div className="bg-card p-8 rounded-2xl shadow-lg border border-border">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-serif font-bold text-secondary">Crea un Account</h1>
            <p className="text-muted-foreground mt-2">Entra a far parte del mondo Hasu Creations</p>
          </div>

          <form className="space-y-6">
            <div className="relative">
              <label htmlFor="name" className="sr-only">Nome</label>
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                type="text"
                id="name"
                className="pl-12 h-12"
                placeholder="Il tuo nome"
              />
            </div>
            <div className="relative">
              <label htmlFor="email" className="sr-only">Email</label>
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                type="email"
                id="email"
                className="pl-12 h-12"
                placeholder="latuaemail@esempio.com"
              />
            </div>
            <div className="relative">
              <label htmlFor="password" className="sr-only">Password</label>
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                type="password"
                id="password"
                className="pl-12 h-12"
                placeholder="Crea una password"
              />
            </div>
            <div className="relative">
              <label htmlFor="confirm-password" className="sr-only">Conferma Password</label>
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <Input
                type="password"
                id="confirm-password"
                className="pl-12 h-12"
                placeholder="Conferma la password"
              />
            </div>

            <div>
              <Button type="submit" className="w-full">
                Registrati
              </Button>
            </div>
          </form>

          <div className="text-center mt-6">
            <p className="text-sm text-muted-foreground">
              Hai già un account?{' '}
              <Button variant="link" asChild>
                <Link href="/login">Accedi ora</Link>
              </Button>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default RegisterPage;
