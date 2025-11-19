"use client";

import { Container } from "@/components/ui/Container";
import { H1, P } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <Container>
        <div className="text-center mb-16">
          <H1 className="mb-4">Contattaci</H1>
          <P className="max-w-2xl mx-auto">
            Hai domande sui nostri prodotti o vuoi richiedere un ordine personalizzato? 
            Siamo qui per aiutarti.
          </P>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg mb-1">Email</h3>
                <p className="text-muted-foreground">info@hasucreations.com</p>
                <p className="text-muted-foreground">support@hasucreations.com</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg mb-1">Telefono</h3>
                <p className="text-muted-foreground">+39 0123 456789</p>
                <p className="text-sm text-muted-foreground mt-1">Lun-Ven, 9:00 - 18:00</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg mb-1">Atelier</h3>
                <p className="text-muted-foreground">Via dell'Artigianato, 10</p>
                <p className="text-muted-foreground">20100 Milano, Italia</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card border rounded-lg p-8 shadow-sm">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Nome</label>
                  <Input placeholder="Il tuo nome" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <Input type="email" placeholder="tua@email.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Oggetto</label>
                <Input placeholder="Richiesta informazioni" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Messaggio</label>
                <textarea 
                  className="flex min-h-[150px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="Scrivi qui il tuo messaggio..."
                />
              </div>
              <Button className="w-full" size="lg">
                Invia Messaggio
              </Button>
            </form>
          </div>
        </div>
      </Container>
    </div>
  );
}
