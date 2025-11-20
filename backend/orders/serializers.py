from rest_framework import serializers
from .models import Order, OrderItem, Address, Coupon, WishlistItem, Cart, CartItem
from products.models import Product, Variant
from products.serializers import ProductImageSerializer

class AddressSerializer(serializers.ModelSerializer):
    class Meta:
        model = Address
        fields = '__all__'
        read_only_fields = ['user']

class CouponSerializer(serializers.ModelSerializer):
    class Meta:
        model = Coupon
        fields = '__all__'

class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = '__all__'

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    shipping_address = AddressSerializer(read_only=True)
    coupon = CouponSerializer(read_only=True)

    class Meta:
        model = Order
        fields = '__all__'

class CartProductSerializer(serializers.ModelSerializer):
    images = ProductImageSerializer(many=True, read_only=True)

    class Meta:
        model = Product
        fields = ['id', 'name', 'slug', 'base_price', 'images']

class WishlistItemSerializer(serializers.ModelSerializer):
    product_details = CartProductSerializer(source='product', read_only=True)

    class Meta:
        model = WishlistItem
        fields = '__all__'
        read_only_fields = ['user']

class CartVariantSerializer(serializers.ModelSerializer):
    product = CartProductSerializer(read_only=True)
    price = serializers.SerializerMethodField()

    class Meta:
        model = Variant
        fields = ['id', 'size', 'color', 'price', 'product', 'stock_quantity']
    
    def get_price(self, obj):
        return obj.product.base_price + obj.price_adjustment

class CartItemSerializer(serializers.ModelSerializer):
    variant_details = CartVariantSerializer(source='variant', read_only=True)

    class Meta:
        model = CartItem
        fields = '__all__'

class CartSerializer(serializers.ModelSerializer):
    items = CartItemSerializer(many=True, read_only=True)

    class Meta:
        model = Cart
        fields = '__all__'
        read_only_fields = ['user']

class CreateOrderItemSerializer(serializers.Serializer):
    variant_id = serializers.IntegerField()
    quantity = serializers.IntegerField(min_value=1)

class CreateOrderSerializer(serializers.Serializer):
    shipping_address_id = serializers.IntegerField()
    items = CreateOrderItemSerializer(many=True)
    payment_method = serializers.CharField(max_length=50)
    notes = serializers.CharField(required=False, allow_blank=True)
