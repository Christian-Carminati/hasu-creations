"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { H1, H2, P } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ArrowLeft, CheckCircle, Plus } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import apiClient from "@/lib/api";
import { toast } from "sonner";

interface Address {
  id: number;
  first_name: string;
  last_name: string;
  phone: string;
  street_address: string;
  city: string;
  state_province: string;
  postal_code: string;
  country: string;
  is_default: boolean;
  address_type: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { items: cartItems, clearCart } = useCart();
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Confirmation
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [orderNumber, setOrderNumber] = useState("");

  useEffect(() => {
    // Redirect if not logged in
    if (!user) {
      router.push("/login");
      return;
    }

    // Redirect if cart is empty
    if (cartItems.length === 0) {
      router.push("/cart");
      return;
    }

    // Load addresses
    const fetchAddresses = async () => {
      try {
        const response = await apiClient.get<Address[]>('/addresses/');
        setAddresses(response.data);
        // Auto-select default address
        const defaultAddr = response.data.find((a: Address) => a.is_default);
        if (defaultAddr) setSelectedAddressId(defaultAddr.id);
      } catch (err) {
        console.error("Error loading addresses:", err);
      }
    };

    fetchAddresses();
  }, [user, router, cartItems]);

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAddressId) {
      toast.error("Seleziona un indirizzo di spedizione");
      return;
    }
    setError("");
    setStep(2);
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAddressId) {
      toast.error("Indirizzo di spedizione mancante");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Create order via API
      const orderData = {
        shipping_address_id: selectedAddressId,
        items: cartItems.map(item => ({
          variant_id: item.variant,
          quantity: item.quantity,
        })),
        payment_method: "card",
        notes: "",
      };

      const response = await apiClient.post<{ order_number: string }>('/orders/', orderData);
      const order = response.data;
      
      // Clear cart
      await clearCart();
      
      // Save order number and go to confirmation
      setOrderNumber(order.order_number);
      setStep(3);
      toast.success("Ordine completato con successo!");
    } catch (err) {
      const error = err as { response?: { data?: { error?: string } } };
      const errorMessage = error.response?.data?.error || "Errore nella creazione dell'ordine";
      setError(errorMessage);
      toast.error(errorMessage);
      console.error("Order creation error:", err);
    } finally {
      setLoading(false);
    }
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((sum, item) => {
      const price = item.variant_details?.price || 0;
      return sum + price * item.quantity;
    }, 0);
  };

  if (step === 3) {
    return (
      <div className="min-h-screen bg-background pt-24 pb-12 flex items-center justify-center">
        <Container className="text-center max-w-lg">
          <div className="w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <H1 className="mb-4">Ordine Confermato!</H1>
          <P className="mb-2">
            Grazie per il tuo acquisto. Il tuo ordine è stato creato con successo.
          </P>
          <P className="text-sm text-muted-foreground mb-8">
            Numero ordine: <strong>{orderNumber}</strong>
          </P>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg" variant="outline">
              <Link href="/profile">Vedi Ordini</Link>
            </Button>
            <Button asChild size="lg">
              <Link href="/">Torna alla Home</Link>
            </Button>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <Container className="max-w-4xl">
        <Link href="/cart" className="inline-flex items-center text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Torna al carrello
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className={`flex items-center gap-2 ${step >= 1 ? "text-primary" : "text-muted-foreground"}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= 1 ? "border-primary bg-primary text-white" : "border-muted-foreground"}`}>1</div>
            <span className="font-medium">Spedizione</span>
          </div>
          <div className={`flex items-center gap-2 ${step >= 2 ? "text-primary" : "text-muted-foreground"}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= 2 ? "border-primary bg-primary text-white" : "border-muted-foreground"}`}>2</div>
            <span className="font-medium">Pagamento</span>
          </div>
          <div className={`flex items-center gap-2 ${step >= 3 ? "text-primary" : "text-muted-foreground"}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= 3 ? "border-primary bg-primary text-white" : "border-muted-foreground"}`}>3</div>
            <span className="font-medium">Conferma</span>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-destructive/10 border border-destructive rounded-lg text-destructive text-sm">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-card border rounded-lg p-8 shadow-sm">
              {step === 1 && (
                <form onSubmit={handleShippingSubmit} className="space-y-6">
                  <div className="flex items-center justify-between mb-6">
                    <H2 className="text-xl">Indirizzo di Spedizione</H2>
                    <Button type="button" variant="outline" size="sm" asChild>
                      <Link href="/profile">
                        <Plus className="w-4 h-4 mr-2" />
                        Aggiungi Nuovo
                      </Link>
                    </Button>
                  </div>

                  {addresses.length === 0 ? (
                    <div className="text-center py-8">
                      <P className="text-muted-foreground mb-4">Nessun indirizzo salvato</P>
                      <Button asChild>
                        <Link href="/profile">Aggiungi un indirizzo</Link>
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {addresses.map((address) => (
                        <label
                          key={address.id}
                          className={`block p-4 border rounded-lg cursor-pointer transition-all ${
                            selectedAddressId === address.id
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          }`}
                        >
                          <input
                            type="radio"
                            name="address"
                            value={address.id}
                            checked={selectedAddressId === address.id}
                            onChange={() => setSelectedAddressId(address.id)}
                            className="sr-only"
                          />
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-medium">
                                {address.first_name} {address.last_name}
                              </p>
                              <p className="text-sm text-muted-foreground">{address.street_address}</p>
                              <p className="text-sm text-muted-foreground">
                                {address.city}, {address.state_province} {address.postal_code}
                              </p>
                              <p className="text-sm text-muted-foreground">{address.phone}</p>
                            </div>
                            {address.is_default && (
                              <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                                Predefinito
                              </span>
                            )}
                          </div>
                        </label>
                      ))}
                    </div>
                  )}

                  <Button type="submit" className="w-full" size="lg" disabled={!selectedAddressId}>
                    Continua al Pagamento
                  </Button>
                </form>
              )}

              {step === 2 && (
                <form onSubmit={handlePaymentSubmit} className="space-y-6">
                  <H2 className="text-xl mb-6">Metodo di Pagamento</H2>
                  <div className="p-4 border rounded-md bg-muted/20 mb-6">
                    <p className="text-sm text-muted-foreground">
                      Questa è una demo. Nessun pagamento reale verrà processato.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Numero Carta</label>
                      <Input required placeholder="0000 0000 0000 0000" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Scadenza</label>
                        <Input required placeholder="MM/YY" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">CVC</label>
                        <Input required placeholder="123" />
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4 pt-4">
                    <Button type="button" variant="outline" onClick={() => setStep(1)} className="w-1/2">
                      Indietro
                    </Button>
                    <Button type="submit" className="w-1/2" size="lg" disabled={loading}>
                      {loading ? "Creazione ordine..." : "Completa Ordine"}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card border rounded-lg p-6 shadow-sm sticky top-24">
              <H2 className="text-lg mb-4">Riepilogo Ordine</H2>
              <div className="space-y-3 mb-4">
                {cartItems.map((item) => {
                  const product = item.variant_details?.product;
                  const variant = item.variant_details;
                  const price = variant?.price || 0;
                  
                  return (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span>
                        {product?.name} ({variant?.size} - {variant?.color}) x {item.quantity}
                      </span>
                      <span>€{(price * item.quantity).toFixed(2)}</span>
                    </div>
                  );
                })}
              </div>
              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotale</span>
                  <span>€{calculateSubtotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Spedizione</span>
                  <span>{calculateSubtotal() >= 100 ? "Gratis" : "€10.00"}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>IVA (22%)</span>
                  <span>€{(calculateSubtotal() * 0.22).toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t">
                  <span>Totale</span>
                  <span>
                    €
                    {(
                      calculateSubtotal() +
                      (calculateSubtotal() >= 100 ? 0 : 10) +
                      calculateSubtotal() * 0.22
                    ).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
