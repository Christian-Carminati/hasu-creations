from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase
from products.models import Category, Product

class ProductTests(APITestCase):
    def setUp(self):
        self.category = Category.objects.create(
            name='Test Category',
            slug='test-category'
        )
        self.product1 = Product.objects.create(
            category=self.category,
            name='Product 1',
            slug='product-1',
            description='Description 1',
            base_price=100.00
        )
        self.product2 = Product.objects.create(
            category=self.category,
            name='Product 2',
            slug='product-2',
            description='Description 2',
            base_price=200.00
        )
        self.list_url = reverse('product-list')

    def test_list_products(self):
        """
        Ensure we can list products.
        """
        response = self.client.get(self.list_url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 2)

    def test_retrieve_product(self):
        """
        Ensure we can retrieve a single product by slug.
        """
        url = reverse('product-detail', kwargs={'slug': self.product1.slug})
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data['name'], self.product1.name)

    def test_filter_products_by_category(self):
        """
        Ensure we can filter products by category.
        """
        # Create another category and product
        other_category = Category.objects.create(name='Other', slug='other')
        Product.objects.create(
            category=other_category,
            name='Other Product',
            slug='other-product',
            base_price=50.00
        )

        response = self.client.get(self.list_url, {'category': 'test-category'})
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 2) # Should only be 2 from test-category
