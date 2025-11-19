from django.test import TestCase
from rest_framework.test import APIClient
from rest_framework import status
from django.contrib.auth import get_user_model
from orders.models import Address

User = get_user_model()


class AddressTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(
            email='test@example.com',
            password='testpass123',
            first_name='Test',
            last_name='User'
        )
        self.client.force_authenticate(user=self.user)
        self.address_url = '/api/addresses/'

    def test_create_address(self):
        """
        Test creating a new address
        """
        data = {
            'first_name': 'John',
            'last_name': 'Doe',
            'phone': '+39 123 456 7890',
            'street_address': 'Via Roma 1',
            'city': 'Milano',
            'state_province': 'MI',
            'postal_code': '20100',
            'country': 'Italia',
            'address_type': 'shipping',
            'is_default': True
        }
        response = self.client.post(self.address_url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Address.objects.count(), 1)
        address = Address.objects.get()
        self.assertEqual(address.user, self.user)
        self.assertEqual(address.city, 'Milano')
        self.assertTrue(address.is_default)

    def test_list_user_addresses(self):
        """
        Test listing addresses for authenticated user
        """
        # Create addresses
        Address.objects.create(
            user=self.user,
            first_name='John',
            last_name='Doe',
            phone='+39 123 456 7890',
            street_address='Via Roma 1',
            city='Milano',
            state_province='MI',
            postal_code='20100',
            country='Italia',
            address_type='shipping'
        )
        Address.objects.create(
            user=self.user,
            first_name='Jane',
            last_name='Doe',
            phone='+39 098 765 4321',
            street_address='Via Verdi 2',
            city='Roma',
            state_province='RM',
            postal_code='00100',
            country='Italia',
            address_type='billing'
        )

        response = self.client.get(self.address_url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 2)

    def test_update_address(self):
        """
        Test updating an address
        """
        address = Address.objects.create(
            user=self.user,
            first_name='John',
            last_name='Doe',
            phone='+39 123 456 7890',
            street_address='Via Roma 1',
            city='Milano',
            state_province='MI',
            postal_code='20100',
            country='Italia',
            address_type='shipping'
        )

        update_data = {
            'city': 'Torino',
            'state_province': 'TO',
            'postal_code': '10100'
        }
        url = f'{self.address_url}{address.id}/'
        response = self.client.patch(url, update_data, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        
        address.refresh_from_db()
        self.assertEqual(address.city, 'Torino')
        self.assertEqual(address.postal_code, '10100')

    def test_delete_address(self):
        """
        Test deleting an address
        """
        address = Address.objects.create(
            user=self.user,
            first_name='John',
            last_name='Doe',
            phone='+39 123 456 7890',
            street_address='Via Roma 1',
            city='Milano',
            state_province='MI',
            postal_code='20100',
            country='Italia',
            address_type='shipping'
        )

        url = f'{self.address_url}{address.id}/'
        response = self.client.delete(url)
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertEqual(Address.objects.count(), 0)

    def test_cannot_access_other_user_address(self):
        """
        Test that users cannot access addresses of other users
        """
        other_user = User.objects.create_user(
            email='other@example.com',
            password='otherpass123',
            first_name='Other',
            last_name='User'
        )
        other_address = Address.objects.create(
            user=other_user,
            first_name='Other',
            last_name='User',
            phone='+39 111 222 3333',
            street_address='Via Test 1',
            city='Napoli',
            state_province='NA',
            postal_code='80100',
            country='Italia',
            address_type='shipping'
        )

        # Try to access other user's address
        url = f'{self.address_url}{other_address.id}/'
        response = self.client.get(url)
        # Should either be 404 or 403
        self.assertIn(response.status_code, [status.HTTP_404_NOT_FOUND, status.HTTP_403_FORBIDDEN])
