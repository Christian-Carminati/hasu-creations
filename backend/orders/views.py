from django.db import transaction
from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import Order, OrderItem, Address, Coupon, WishlistItem, Cart, CartItem
from .serializers import (
    OrderSerializer, OrderItemSerializer, AddressSerializer, 
    CouponSerializer, WishlistItemSerializer, CartSerializer, 
    CartItemSerializer, CreateOrderSerializer
)
from products.models import Variant
from decimal import Decimal
import uuid

class OrderViewSet(viewsets.ModelViewSet):
    queryset = Order.objects.all()
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        # Users see only their orders, admins see all
        if self.request.user.is_staff:
            return Order.objects.all()
        return Order.objects.filter(user=self.request.user)

    def create(self, request, *args, **kwargs):
        serializer = CreateOrderSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        shipping_address_id = serializer.validated_data['shipping_address_id']
        items_data = serializer.validated_data['items']
        payment_method = serializer.validated_data['payment_method']
        notes = serializer.validated_data.get('notes', '')

        try:
            shipping_address = Address.objects.get(id=shipping_address_id, user=request.user)
        except Address.DoesNotExist:
            return Response({"error": "Invalid shipping address"}, status=status.HTTP_400_BAD_REQUEST)

        with transaction.atomic():
            # Calculate totals and verify stock
            subtotal = 0
            order_items = []
            
            for item in items_data:
                variant_id = item['variant_id']
                quantity = item['quantity']
                
                try:
                    variant = Variant.objects.select_for_update().get(id=variant_id)
                except Variant.DoesNotExist:
                    return Response({"error": f"Variant {variant_id} not found"}, status=status.HTTP_400_BAD_REQUEST)
                
                if variant.stock_quantity < quantity:
                    return Response({"error": f"Insufficient stock for {variant}"}, status=status.HTTP_400_BAD_REQUEST)
                
                # Deduct stock
                variant.stock_quantity -= quantity
                variant.save()
                
                # Calculate price
                unit_price = variant.product.base_price + variant.price_adjustment
                total_price = unit_price * quantity
                subtotal += total_price
                
                order_items.append({
                    'variant': variant,
                    'quantity': quantity,
                    'unit_price': unit_price,
                    'total_price': total_price
                })

            # Simple logic for shipping and tax (can be improved)
            shipping_cost = Decimal('10.00') if subtotal < 100 else Decimal('0.00')
            tax = subtotal * Decimal('0.22') # 22% VAT example
            total = subtotal + shipping_cost + tax

            # Create Order
            order = Order.objects.create(
                order_number=str(uuid.uuid4()), # Simple UUID for now
                user=request.user,
                shipping_address=shipping_address,
                subtotal=subtotal,
                shipping_cost=shipping_cost,
                tax=tax,
                total=total,
                payment_method=payment_method,
                notes=notes
            )

            # Create OrderItems
            for item in order_items:
                OrderItem.objects.create(
                    order=order,
                    variant=item['variant'],
                    quantity=item['quantity'],
                    unit_price=item['unit_price'],
                    total_price=item['total_price']
                )

            # Serialize and return
            return Response(OrderSerializer(order).data, status=status.HTTP_201_CREATED)

class OrderItemViewSet(viewsets.ModelViewSet):
    queryset = OrderItem.objects.all()
    serializer_class = OrderItemSerializer

class AddressViewSet(viewsets.ModelViewSet):
    serializer_class = AddressSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Address.objects.filter(user=self.request.user)
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class CouponViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Coupon.objects.all()
    serializer_class = CouponSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        # Only show active coupons or allow lookup by code
        return Coupon.objects.filter(active=True)

class WishlistItemViewSet(viewsets.ModelViewSet):
    serializer_class = WishlistItemSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return WishlistItem.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class CartViewSet(viewsets.ModelViewSet):
    serializer_class = CartSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Cart.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class CartItemViewSet(viewsets.ModelViewSet):
    serializer_class = CartItemSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return CartItem.objects.filter(cart__user=self.request.user)