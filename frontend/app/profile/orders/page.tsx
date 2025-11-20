"use client";

import React, { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { H1, H2 } from "@/components/ui/Typography";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import apiClient from "@/lib/api";

interface OrderItem {
  id: number;
  variant: number;
  quantity: number;
  unit_price: string;
  total_price: string;
}

interface Order {
  id: number;
  order_number: string;
  status: string;
  payment_status: string;
  total: string;
  created_at: string;
  items: OrderItem[];
}

export default function OrdersPage() {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const response = await apiClient.get<Order[]>('/orders/');
        setOrders(response.data);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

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
          <H1 className="mb-6">I Tuoi Ordini</H1>
          <p className="mb-8">Accedi per visualizzare i tuoi ordini.</p>
          <Link href="/login">
            <Button>Accedi</Button>
          </Link>
        </Container>
      </div>
    );
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending':
        return 'In Attesa';
      case 'processing':
        return 'In Elaborazione';
      case 'shipped':
        return 'Spedito';
      case 'delivered':
        return 'Consegnato';
      case 'cancelled':
        return 'Annullato';
      default:
        return status;
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 bg-background">
      <Container>
        <div className="mb-8">
          <Link href="/profile">
            <Button variant="ghost">← Torna al Profilo</Button>
          </Link>
        </div>

        <H1 className="mb-8">I Tuoi Ordini</H1>

        {orders.length === 0 ? (
          <div className="text-center py-12">
            <p className="mb-6">Non hai ancora effettuato ordini.</p>
            <Link href="/products">
              <Button variant="outline">Esplora i Prodotti</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="p-6 border border-border rounded-lg bg-card"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <H2 className="text-lg mb-1">Ordine #{order.order_number}</H2>
                    <p className="text-sm text-muted-foreground">
                      {new Date(order.created_at).toLocaleDateString('it-IT')}
                    </p>
                  </div>
                  <div className="mt-2 md:mt-0 flex gap-2">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeColor(
                        order.status
                      )}`}
                    >
                      {getStatusLabel(order.status)}
                    </span>
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <div className="flex justify-between items-center">
                    <p className="text-sm text-muted-foreground">
                      {order.items.length} {order.items.length === 1 ? 'articolo' : 'articoli'}
                    </p>
                    <p className="text-lg font-bold">€{order.total}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
