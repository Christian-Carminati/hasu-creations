import random
from django.core.management.base import BaseCommand
from products.models import Category, Product, ProductImage, Variant
from django.utils.text import slugify

class Command(BaseCommand):
    help = 'Seeds the database with initial data'

    def handle(self, *args, **kwargs):
        self.stdout.write('Cleaning database...')
        Category.objects.all().delete()
        Product.objects.all().delete()
        ProductImage.objects.all().delete()
        Variant.objects.all().delete()

        self.stdout.write('Seeding database...')

        # Create Categories
        categories = []
        for i in range(5):
            name = f'Category {i+1}'
            category = Category.objects.create(
                name=name,
                slug=slugify(name)
            )
            categories.append(category)
            self.stdout.write(f'Created category: {name}')

        # Create Products
        for i in range(10):
            name = f'Product {i+1}'
            category = random.choice(categories)
            product = Product.objects.create(
                name=name,
                slug=slugify(name),
                description=f'This is the description for product {i+1}.',
                base_price=random.uniform(10.0, 100.0),
                category=category,
                is_featured=random.choice([True, False]),
                is_active=True
            )
            self.stdout.write(f'Created product: {name}')

            # Create Product Images
            for j in range(3):
                ProductImage.objects.create(
                    product=product,
                    image_url=f'https://via.placeholder.com/150/0000FF/808080?Text=Product+{i+1}+Image+{j+1}',
                    alt_text=f'Product {i+1} Image {j+1}',
                    order=j,
                    is_primary=(j==0)
                )
            self.stdout.write(f'  - Created 3 images for {name}')

            # Create Variants
            sizes = ['S', 'M', 'L']
            colors = ['Red', 'Green', 'Blue']
            for size in sizes:
                for color in colors:
                    Variant.objects.create(
                        product=product,
                        size=size,
                        color=color,
                        stock_quantity=random.randint(0, 100),
                        price_adjustment=random.uniform(-5.0, 5.0),
                        sku=f'{product.slug}-{size}-{color}',
                        is_available=True
                    )
            self.stdout.write(f'  - Created 9 variants for {name}')

        self.stdout.write(self.style.SUCCESS('Successfully seeded database.'))
