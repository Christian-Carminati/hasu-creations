"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { H1, H2, P } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { addressService, Address, CreateAddressData } from "@/lib/services/addresses";
import { orderService, Order } from "@/lib/services/orders";
import { User, MapPin, Package, Plus, Edit, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/Input";

export default function ProfilePage() {
  const router = useRouter();
  const { user, loading: authLoading, logout } = useAuth();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);

  const [addressForm, setAddressForm] = useState<CreateAddressData>({
    first_name: "",
    last_name: "",
    phone: "",
    street_address: "",
    city: "",
    state_province: "",
    postal_code: "",
    country: "Italia",
    address_type: "shipping",
    is_default: false,
  });

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      fetchUserData();
    }
  }, [user]);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      const [addressesData, ordersData] = await Promise.all([
        addressService.getAddresses(),
        orderService.getOrders(),
      ]);
      setAddresses(addressesData);
      setOrders(ordersData);
    } catch (err) {
      console.error("Errore nel caricamento dei dati:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingAddress) {
        await addressService.updateAddress(editingAddress.id, addressForm);
      } else {
        await addressService.createAddress(addressForm);
      }
      await fetchUserData();
      setShowAddressForm(false);
      setEditingAddress(null);
      resetAddressForm();
    } catch (err) {
      console.error("Errore nel salvare l'indirizzo:", err);
    }
  };

  const handleDeleteAddress = async (id: number) => {
    if (confirm("Sei sicuro di voler eliminare questo indirizzo?")) {
      try {
        await addressService.deleteAddress(id);
        await fetchUserData();
      } catch (err) {
        console.error("Errore nell'eliminazione:", err);
      }
    }
  };

  const handleEditAddress = (address: Address) => {
    setEditingAddress(address);
    setAddressForm({
      first_name: address.first_name,
      last_name: address.last_name,
      phone: address.phone,
      street_address: address.street_address,
      city: address.city,
      state_province: address.state_province,
      postal_code: address.postal_code,
      country: address.country,
      address_type: address.address_type,
      is_default: address.is_default,
    });
    setShowAddressForm(true);
  };

  const resetAddressForm = () => {
    setAddressForm({
      first_name: "",
      last_name: "",
      phone: "",
      street_address: "",
      city: "",
      state_province: "",
      postal_code: "",
      country: "Italia",
      address_type: "shipping",
      is_default: false,
    });
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background pt-24 pb-12 flex items-center justify-center">
        <P>Caricamento...</P>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between mb-8">
            <H1>Il Mio Profilo</H1>
            <Button variant="outline" onClick={logout}>
              Logout
            </Button>
          </div>

          {/* User Info */}
          <div className="bg-card p-6 rounded-lg border mb-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-serif font-bold">
                  {user.first_name} {user.last_name}
                </h2>
                <p className="text-muted-foreground">{user.email}</p>
              </div>
            </div>
          </div>

          {/* Addresses Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <H2 className="flex items-center gap-2">
                <MapPin className="w-6 h-6" />
                I Miei Indirizzi
              </H2>
              <Button onClick={() => { setShowAddressForm(!showAddressForm); setEditingAddress(null); resetAddressForm(); }}>
                <Plus className="w-4 h-4 mr-2" />
                Aggiungi Indirizzo
              </Button>
            </div>

            {/* Address Form */}
            {showAddressForm && (
              <form onSubmit={handleSubmitAddress} className="bg-card p-6 rounded-lg border mb-4">
                <h3 className="text-lg font-medium mb-4">
                  {editingAddress ? "Modifica Indirizzo" : "Nuovo Indirizzo"}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Nome"
                    value={addressForm.first_name}
                    onChange={(e) => setAddressForm({ ...addressForm, first_name: e.target.value })}
                    required
                  />
                  <Input
                    placeholder="Cognome"
                    value={addressForm.last_name}
                    onChange={(e) => setAddressForm({ ...addressForm, last_name: e.target.value })}
                    required
                  />
                  <Input
                    placeholder="Telefono"
                    value={addressForm.phone}
                    onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })}
                    required
                  />
                  <Input
                    placeholder="Indirizzo"
                    value={addressForm.street_address}
                    onChange={(e) => setAddressForm({ ...addressForm, street_address: e.target.value })}
                    required
                    className="md:col-span-2"
                  />
                  <Input
                    placeholder="Città"
                    value={addressForm.city}
                    onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                    required
                  />
                  <Input
                    placeholder="Provincia"
                    value={addressForm.state_province}
                    onChange={(e) => setAddressForm({ ...addressForm, state_province: e.target.value })}
                    required
                  />
                  <Input
                    placeholder="CAP"
                    value={addressForm.postal_code}
                    onChange={(e) => setAddressForm({ ...addressForm, postal_code: e.target.value })}
                    required
                  />
                  <Input
                    placeholder="Paese"
                    value={addressForm.country}
                    onChange={(e) => setAddressForm({ ...addressForm, country: e.target.value })}
                    required
                  />
                </div>
                <div className="flex gap-4 mt-4">
                  <Button type="submit">Salva</Button>
                  <Button type="button" variant="outline" onClick={() => { setShowAddressForm(false); setEditingAddress(null); resetAddressForm(); }}>
                    Annulla
                  </Button>
                </div>
              </form>
            )}

            {/* Addresses List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addresses.map((address) => (
                <div key={address.id} className="bg-card p-4 rounded-lg border">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-medium">
                        {address.first_name} {address.last_name}
                      </p>
                      <p className="text-sm text-muted-foreground">{address.phone}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleEditAddress(address)} className="text-primary hover:text-primary/80">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDeleteAddress(address.id)} className="text-destructive hover:text-destructive/80">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm">{address.street_address}</p>
                  <p className="text-sm">
                    {address.city}, {address.state_province} {address.postal_code}
                  </p>
                  <p className="text-sm">{address.country}</p>
                  {address.is_default && (
                    <span className="inline-block mt-2 text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                      Predefinito
                    </span>
                  )}
                </div>
              ))}
              {addresses.length === 0 && (
                <P className="text-muted-foreground col-span-2">Nessun indirizzo salvato.</P>
              )}
            </div>
          </div>

          {/* Orders Section */}
          <div>
            <H2 className="flex items-center gap-2 mb-4">
              <Package className="w-6 h-6" />
              I Miei Ordini
            </H2>
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="bg-card p-6 rounded-lg border">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="font-medium">Ordine #{order.order_number}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(order.created_at).toLocaleDateString("it-IT")}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold">€{order.total}</p>
                      <span className={`inline-block text-xs px-2 py-1 rounded ${
                        order.status === "delivered" ? "bg-green-100 text-green-800" :
                        order.status === "shipped" ? "bg-blue-100 text-blue-800" :
                        "bg-yellow-100 text-yellow-800"
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              {orders.length === 0 && (
                <P className="text-muted-foreground">Nessun ordine effettuato.</P>
              )}
            </div>
          </div>
        </motion.div>
      </Container>
    </div>
  );
}
