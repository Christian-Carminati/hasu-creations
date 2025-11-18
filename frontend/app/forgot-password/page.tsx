"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

const ForgotPasswordPage = () => {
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
            <h1 className="text-4xl font-serif font-bold text-secondary">Password Dimenticata?</h1>
            <p className="text-muted-foreground mt-2">Nessun problema. Inserisci la tua email e ti invieremo un link per reimpostarla.</p>
          </div>

          <form className="space-y-6">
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

            <div>
              <Button type="submit" className="w-full">
                Invia Link di Reset
              </Button>
            </div>
          </form>

          <div className="text-center mt-6">
            <Button variant="link" asChild>
              <Link href="/login" className="flex items-center justify-center">
                <ArrowLeft size={16} className="mr-2" />
                Torna al Login
              </Link>
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgotPasswordPage;
