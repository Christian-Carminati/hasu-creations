from django.test import TestCase
from rest_framework.test import APIClient
from rest_framework import status
from django.contrib.auth import get_user_model
from .models import Cart, WishlistItem, Coupon
from products.models import Product, Variant, Category

User = get_user_model()

class PermissionTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user1 = User.objects.create_user(email='user1@example.com', password='password123', first_name='User', last_name='One')
        self.user2 = User.objects.create_user(email='user2@example.com', password='password123', first_name='User', last_name='Two')
        
        # Setup product and variant
        self.category = Category.objects.create(name="Test Category", slug="test-category")
        self.product = Product.objects.create(
            name="Test Product",
            slug="test-product",
            base_price=100.00,
            category=self.category
        )
        self.variant = Variant.objects.create(
            product=self.product,
            size="M",
            color="Red",
            sku="TEST-VAR-001",
            price_adjustment=0.00,
            stock_quantity=10
        )

        # Create Cart for User 1
        self.cart1 = Cart.objects.create(user=self.user1)
        
        # Create Wishlist Item for User 1
        self.wishlist_item1 = WishlistItem.objects.create(user=self.user1, product=self.product)

    def test_cart_isolation(self):
        # User 1 should see their cart
        self.client.force_authenticate(user=self.user1)
        response = self.client.get('/api/carts/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['id'], self.cart1.id)

        # User 2 should NOT see User 1's cart
        self.client.force_authenticate(user=self.user2)
        response = self.client.get('/api/carts/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 0)

    def test_wishlist_isolation(self):
        # User 1 should see their wishlist item
        self.client.force_authenticate(user=self.user1)
        response = self.client.get('/api/wishlist-items/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['id'], self.wishlist_item1.id)

        # User 2 should NOT see User 1's wishlist item
        self.client.force_authenticate(user=self.user2)
        response = self.client.get('/api/wishlist-items/')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 0)

    def test_create_cart_associates_user(self):
        self.client.force_authenticate(user=self.user2)
        response = self.client.post('/api/carts/', {})
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Cart.objects.filter(user=self.user2).count(), 1)

    def test_create_wishlist_associates_user(self):
        self.client.force_authenticate(user=self.user2)
        response = self.client.post('/api/wishlist-items/', {'product': self.product.id})
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(WishlistItem.objects.filter(user=self.user2).count(), 1)
