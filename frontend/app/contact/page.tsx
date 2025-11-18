"use client";

import { motion } from "framer-motion";
import { User, Mail, MessageSquare, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-background text-foreground pt-16">
      <div className="container mx-auto py-20 px-4 text-center">
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-5xl font-serif font-bold text-secondary mb-6"
        >
          Contattaci
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12"
        >
          Hai domande o richieste particolari? Compila il modulo qui sotto e ti risponderemo il prima possibile.
        </motion.p>

        <motion.form
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="max-w-xl mx-auto bg-card p-8 rounded-lg shadow-lg border border-border text-left"
        >
          <div className="relative mb-6">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            <Input
              type="text"
              id="name"
              className="pl-12 h-12"
              placeholder="Il tuo nome"
            />
          </div>
          <div className="relative mb-6">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            <Input
              type="email"
              id="email"
              className="pl-12 h-12"
              placeholder="latuaemail@esempio.com"
            />
          </div>
          <div className="relative mb-6">
            <MessageSquare className="absolute left-3 top-5 text-muted-foreground" size={20} />
            <Textarea
              id="message"
              rows={6}
              className="pl-12 pt-3"
              placeholder="Scrivi qui il tuo messaggio..."
            />
          </div>
          <div className="text-center">
            <Button>
              <Send size={20} className="mr-2" />
              Invia Messaggio
            </Button>
          </div>
        </motion.form>
      </div>
    </div>
  );
};

export default ContactPage;
