"use client";

import React, { useState } from "react";
import { H2 } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import apiClient from "@/lib/api";
import { Input } from "@/components/ui/Input";
import { X } from "lucide-react";
import { toast } from "sonner";

interface AddressFormData {
  first_name: string;
  last_name: string;
  phone: string;
  street_address: string;
  city: string;
  state_province: string;
  postal_code: string;
  country: string;
  address_type: string;
  is_default: boolean;
}

interface AddAddressModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

function AddAddressModal({ onClose, onSuccess }: AddAddressModalProps) {
  const [formData, setFormData] = useState<AddressFormData>({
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
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await apiClient.post("/addresses/", formData);
      toast.success("Indirizzo salvato con successo!");
      onSuccess();
      onClose();
    } catch (error) {
      console.error("Error creating address:", error);
      toast.error("Errore durante la creazione dell'indirizzo");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-background border-b px-6 py-4 flex items-center justify-between">
          <H2 className="text-xl">Nuovo Indirizzo</H2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Nome</label>
              <Input
                required
                value={formData.first_name}
                onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Cognome</label>
              <Input
                required
                value={formData.last_name}
                onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Telefono</label>
            <Input
              required
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Indirizzo</label>
            <Input
              required
              value={formData.street_address}
              onChange={(e) => setFormData({ ...formData, street_address: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Città</label>
              <Input
                required
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Provincia</label>
              <Input
                required
                value={formData.state_province}
                onChange={(e) => setFormData({ ...formData, state_province: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">CAP</label>
              <Input
                required
                value={formData.postal_code}
                onChange={(e) => setFormData({ ...formData, postal_code: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Paese</label>
              <Input
                required
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="is_default"
              checked={formData.is_default}
              onChange={(e) => setFormData({ ...formData, is_default: e.target.checked })}
              className="w-4 h-4"
            />
            <label htmlFor="is_default" className="text-sm">Imposta come indirizzo predefinito</label>
          </div>

          <div className="flex gap-4 pt-4">
            <Button type="submit" disabled={submitting} className="flex-1">
              {submitting ? "Salvataggio..." : "Salva Indirizzo"}
            </Button>
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Annulla
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddAddressModal;
