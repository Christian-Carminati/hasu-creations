from django.test import TestCase
from django.contrib.auth import get_user_model
from rest_framework.test import APIClient
from rest_framework import status
from products.models import Product, Variant, Category
from orders.models import Address, Order

User = get_user_model()

class FullFlowTest(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.register_url = '/api/auth/register/'
        self.login_url = '/api/auth/login/'
        self.orders_url = '/api/orders/'
        
        # Setup Product
        self.category = Category.objects.create(name="Corsets", slug="corsets")
        self.product = Product.objects.create(
            name="Silk Corset", 
            slug="silk-corset", 
            base_price=100.00, 
            category=self.category
        )
        self.variant = Variant.objects.create(
            product=self.product,
            size="M",
            color="Red",
            sku="SC-M-RED",
            stock_quantity=10,
            price_adjustment=0
        )

    def test_full_flow(self):
        # 1. Register
        user_data = {
            "email": "test@example.com",
            "password": "securepassword123",
            "first_name": "Test",
            "last_name": "User"
        }
        response = self.client.post(self.register_url, user_data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        
        # 2. Login
        login_data = {
            "email": "test@example.com",
            "password": "securepassword123"
        }
        response = self.client.post(self.login_url, login_data)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        access_token = response.data['access']
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {access_token}')
        
        # 3. Create Address
        # We need an address to order. Assuming we have an endpoint or creating directly for now.
        # Since I didn't explicitly check Address views, I'll create it via ORM for this test 
        # to focus on Order logic, but ideally should be via API.
        user = User.objects.get(email="test@example.com")
        address = Address.objects.create(
            user=user,
            first_name="Test", last_name="User",
            street_address="123 Lane", city="City",
            country="Country", postal_code="12345"
        )

        # 4. Create Order
        order_data = {
            "shipping_address_id": address.id,
            "payment_method": "stripe",
            "items": [
                {"variant_id": self.variant.id, "quantity": 2}
            ]
        }
        response = self.client.post(self.orders_url, order_data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        
        # 5. Verify Stock Deduction
        self.variant.refresh_from_db()
        self.assertEqual(self.variant.stock_quantity, 8) # 10 - 2
        
        # 6. Verify Order Created
        self.assertEqual(Order.objects.count(), 1)
        order = Order.objects.first()
        self.assertEqual(order.total, 200.00 + 0 + 44.0) # 200 subtotal + 0 shipping + 44 tax (22%)
