"use client";

import React, { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { H1, H2 } from "@/components/ui/Typography";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import apiClient from "@/lib/api";
import { Trash2, Plus } from "lucide-react";
import AddAddressModal from "@/components/AddAddressModal";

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

export default function AddressesPage() {
  const { user, loading: authLoading } = useAuth();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  const fetchAddresses = async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    try {
      const response = await apiClient.get<Address[]>('/addresses/');
      setAddresses(response.data);
    } catch (error) {
      console.error("Error fetching addresses:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, [user]);

  const handleDelete = async (id: number) => {
    if (!confirm("Sei sicuro di voler eliminare questo indirizzo?")) {
      return;
    }

    try {
      await apiClient.delete(`/addresses/${id}/`);
      setAddresses(addresses.filter((addr) => addr.id !== id));
    } catch (error) {
      console.error("Error deleting address:", error);
    }
  };

  if (authLoading || loading) {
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
          <H1 className="mb-6">I Tuoi Indirizzi</H1>
          <p className="mb-8">Accedi per gestire i tuoi indirizzi.</p>
          <Link href="/login">
            <Button>Accedi</Button>
          </Link>
        </Container>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 bg-background">
      <Container>
        <div className="mb-8">
          <Link href="/profile">
            <Button variant="ghost">← Torna al Profilo</Button>
          </Link>
        </div>

        <div className="flex items-center justify-between mb-8">
          <H1>I Tuoi Indirizzi</H1>
          <Button className="gap-2" onClick={() => setShowAddModal(true)}>
            <Plus className="w-4 h-4" />
            Nuovo Indirizzo
          </Button>
        </div>

        {addresses.length === 0 ? (
          <div className="text-center py-12">
            <p className="mb-6">Non hai ancora salvato nessun indirizzo.</p>
            <Button variant="outline" className="gap-2" onClick={() => setShowAddModal(true)}>
              <Plus className="w-4 h-4" />
              Aggiungi Indirizzo
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {addresses.map((address) => (
              <div
                key={address.id}
                className="p-6 border border-border rounded-lg bg-card relative"
              >
                {address.is_default && (
                  <span className="absolute top-4 right-4 px-2 py-1 bg-primary text-primary-foreground text-xs rounded-full">
                    Predefinito
                  </span>
                )}
                <H2 className="text-lg mb-3">
                  {address.first_name} {address.last_name}
                </H2>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>{address.street_address}</p>
                  <p>
                    {address.city}, {address.state_province} {address.postal_code}
                  </p>
                  <p>{address.country}</p>
                  <p className="pt-2">{address.phone}</p>
                </div>
                <div className="mt-4 pt-4 border-t border-border flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    Modifica
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(address.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Container>
      
      {showAddModal && (
        <AddAddressModal
          onClose={() => setShowAddModal(false)}
          onSuccess={fetchAddresses}
        />
      )}
    </div>
  );
}
