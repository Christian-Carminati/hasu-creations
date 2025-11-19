from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase
from django.contrib.auth import get_user_model
from products.models import Category, Product, Variant
from orders.models import Order, Address

User = get_user_model()

class OrderTests(APITestCase):
    def setUp(self):
        # Create User
        self.user = User.objects.create_user(
            email='test@example.com',
            password='testpassword123',
            first_name='Test',
            last_name='User'
        )
        self.client.force_authenticate(user=self.user)

        # Create Address
        self.address = Address.objects.create(
            user=self.user,
            street_address='123 Test St',
            city='Test City',
            postal_code='12345',
            country='Test Country'
        )

        # Create Product and Variant
        self.category = Category.objects.create(name='Test Category', slug='test-category')
        self.product = Product.objects.create(
            category=self.category,
            name='Test Product',
            slug='test-product',
            base_price=100.00
        )
        self.variant = Variant.objects.create(
            product=self.product,
            color='Red',
            size='M',
            stock_quantity=10,
            sku='SKU123'
        )

        self.order_url = reverse('order-list')

    def test_create_order_success(self):
        """
        Ensure we can create an order and stock is deducted.
        """
        data = {
            'shipping_address_id': self.address.id,
            'items': [
                {'variant_id': self.variant.id, 'quantity': 2}
            ],
            'payment_method': 'card'
        }
        response = self.client.post(self.order_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        
        # Check Order created
        self.assertEqual(Order.objects.count(), 1)
        order = Order.objects.get()
        self.assertEqual(order.user, self.user)
        # Subtotal 200, Shipping 0 (since > 100), Tax 44 (22% of 200) -> Total 244
        self.assertEqual(order.total, 244.00) 

        # Check Stock deducted
        self.variant.refresh_from_db()
        self.assertEqual(self.variant.stock_quantity, 8)

    def test_create_order_insufficient_stock(self):
        """
        Ensure we cannot create an order if stock is insufficient.
        """
        data = {
            'shipping_address_id': self.address.id,
            'items': [
                {'variant_id': self.variant.id, 'quantity': 11} # Stock is 10
            ],
            'payment_method': 'card'
        }
        response = self.client.post(self.order_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        
        # Check no order created
        self.assertEqual(Order.objects.count(), 0)

    def test_list_orders(self):
        """
        Ensure user can list their own orders.
        """
        # Create an order manually
        Order.objects.create(
            user=self.user,
            shipping_address=self.address,
            subtotal=100,
            shipping_cost=10,
            tax=0,
            total=110,
            status='pending'
        )
        
        response = self.client.get(self.order_url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)

    def test_list_addresses(self):
        """
        Ensure user can only see their own addresses.
        """
        # Create another user and address
        other_user = User.objects.create_user(email='other@example.com', password='password')
        Address.objects.create(
            user=other_user,
            street_address='456 Other St',
            city='Other City',
            postal_code='67890',
            country='Other Country'
        )
        
        url = reverse('address-list')
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        # Should only see the one created in setUp
        self.assertEqual(len(response.data), 1)
        self.assertEqual(response.data[0]['street_address'], '123 Test St')
