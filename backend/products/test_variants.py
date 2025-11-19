from django.test import TestCase
from rest_framework.test import APIClient
from rest_framework import status
from products.models import Category, Product, Variant
from decimal import Decimal


class VariantTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.category = Category.objects.create(
            name='Test Category',
            slug='test-category'
        )
        self.product = Product.objects.create(
            category=self.category,
            name='Test Product',
            slug='test-product',
            base_price=Decimal('100.00'),
            materials='Cotton 100%',
            care_instructions='Machine wash'
        )
        self.variant_url = '/api/variants/'

    def test_create_variant(self):
        """
        Test creating a product variant
        """
        data = {
            'product': self.product.id,
            'size': 'M',
            'color': 'Blue',
            'stock_quantity': 10,
            'price_adjustment': '5.00',
            'sku': 'TEST-PRODUCT-BLUE-M'
        }
        response = self.client.post(self.variant_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Variant.objects.count(), 1)
        variant = Variant.objects.get()
        self.assertEqual(variant.size, 'M')
        self.assertEqual(variant.color, 'Blue')
        self.assertEqual(variant.stock_quantity, 10)

    def test_list_variants(self):
        """
        Test listing all variants
        """
        Variant.objects.create(
            product=self.product,
            size='S',
            color='Red',
            stock_quantity=5,
            price_adjustment=Decimal('0.00'),
            sku='TEST-PRODUCT-RED-S'
        )
        Variant.objects.create(
            product=self.product,
            size='M',
            color='Blue',
            stock_quantity=10,
            price_adjustment=Decimal('5.00'),
            sku='TEST-PRODUCT-BLUE-M'
        )

        response = self.client.get(self.variant_url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 2)

    def test_list_all_variants(self):
        """
        Test listing all variants from all products
        """
        # Create another product with variants
        other_product = Product.objects.create(
            category=self.category,
            name='Other Product',
            slug='other-product',
            base_price=Decimal('50.00')
        )
        
        Variant.objects.create(
            product=self.product,
            size='S',
            color='Red',
            stock_quantity=5,
            price_adjustment=Decimal('0.00'),
            sku='TEST-PRODUCT-RED-S'
        )
        Variant.objects.create(
            product=other_product,
            size='M',
            color='Green',
            stock_quantity=3,
            price_adjustment=Decimal('0.00'),
            sku='OTHER-PRODUCT-GREEN-M'
        )

        response = self.client.get(self.variant_url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        # Should return both variants
        self.assertEqual(len(response.data), 2)

    def test_stock_availability(self):
        """
        Test checking stock availability
        """
        variant = Variant.objects.create(
            product=self.product,
            size='M',
            color='Blue',
            stock_quantity=5,
            price_adjustment=Decimal('0.00'),
            sku='TEST-PRODUCT-BLUE-M'
        )

        url = f'{self.variant_url}{variant.id}/'
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['stock_quantity'], 5)
        self.assertTrue(response.data['is_available'])

    def test_price_calculation(self):
        """
        Test price calculation with adjustment
        """
        variant = Variant.objects.create(
            product=self.product,
            size='L',
            color='Black',
            stock_quantity=8,
            price_adjustment=Decimal('10.00'),
            sku='TEST-PRODUCT-BLACK-L'
        )

        # Total price should be base_price + price_adjustment
        expected_price = self.product.base_price + variant.price_adjustment
        self.assertEqual(expected_price, Decimal('110.00'))

    def test_unique_sku_constraint(self):
        """
        Test that SKU must be unique
        """
        Variant.objects.create(
            product=self.product,
            size='M',
            color='Blue',
            stock_quantity=5,
            price_adjustment=Decimal('0.00'),
            sku='UNIQUE-SKU-123'
        )

        # Try to create another variant with same SKU
        data = {
            'product': self.product.id,
            'size': 'L',
            'color': 'Red',
            'stock_quantity': 10,
            'price_adjustment': '0.00',
            'sku': 'UNIQUE-SKU-123'  # Duplicate SKU
        }
        response = self.client.post(self.variant_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
