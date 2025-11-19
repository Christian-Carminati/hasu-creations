from django.core.management.base import BaseCommand
from products.models import Category, Product, Variant
from decimal import Decimal


class Command(BaseCommand):
    help = 'Popola il database con dati iniziali per prodotti e categorie'

    def handle(self, *args, **kwargs):
        self.stdout.write('Inizio popolamento database...')

        # Elimina dati esistenti (opzionale)
        if input('Vuoi eliminare i dati esistenti? (y/n): ').lower() == 'y':
            Product.objects.all().delete()
            Category.objects.all().delete()
            self.stdout.write(self.style.WARNING('Dati esistenti eliminati'))

        # Crea Categorie
        categories_data = [
            {
                'name': 'Kimono',
                'slug': 'kimono',
                'description': 'Kimono tradizionali giapponesi fatti a mano con tessuti pregiati'
            },
            {
                'name': 'Abiti',
                'slug': 'abiti',
                'description': 'Abiti eleganti in lino e cotone naturale'
            },
            {
                'name': 'Accessori',
                'slug': 'accessori',
                'description': 'Accessori artigianali unici: sciarpe, borse e gioielli'
            },
            {
                'name': 'Corsetti',
                'slug': 'corsetti',
                'description': 'Corsetti eleganti in velluto e seta'
            },
        ]

        categories = {}
        for cat_data in categories_data:
            category, created = Category.objects.get_or_create(
                slug=cat_data['slug'],
                defaults={
                    'name': cat_data['name'],
                    'description': cat_data['description']
                }
            )
            categories[cat_data['slug']] = category
            status = 'creata' if created else 'già esistente'
            self.stdout.write(f'  Categoria "{category.name}" {status}')

        # Crea Prodotti
        products_data = [
            {
                'category': 'kimono',
                'name': 'Kimono Floreale Sakura',
                'slug': 'kimono-floreale-sakura',
                'description': 'Elegante kimono fatto a mano con motivi di fiori di ciliegio. Realizzato in seta pregiata, questo capo è perfetto per occasioni speciali. Ogni pezzo è unico e rifinito a mano con attenzione ai dettagli.',
                'base_price': Decimal('120.00'),
                'materials': 'Seta 100%',
                'care_instructions': 'Lavaggio a secco',
                'is_featured': True,
                'variants': [
                    {'color': 'Rosa', 'size': 'S', 'stock': 5, 'price_adj': Decimal('0.00')},
                    {'color': 'Rosa', 'size': 'M', 'stock': 3, 'price_adj': Decimal('0.00')},
                    {'color': 'Blu', 'size': 'S', 'stock': 2, 'price_adj': Decimal('5.00')},
                ]
            },
            {
                'category': 'abiti',
                'name': 'Abito in Lino Naturale',
                'slug': 'abito-lino-naturale',
                'description': 'Abito leggero e traspirante, ideale per l\'estate. Realizzato in lino 100% naturale con tinture vegetali. Design minimalista ed elegante.',
                'base_price': Decimal('85.00'),
                'materials': 'Lino 100%',
                'care_instructions': 'Lavaggio in lavatrice a 30°C',
                'is_featured': True,
                'variants': [
                    {'color': 'Beige', 'size': 'S', 'stock': 8, 'price_adj': Decimal('0.00')},
                    {'color': 'Beige', 'size': 'M', 'stock': 10, 'price_adj': Decimal('0.00')},
                    {'color': 'Beige', 'size': 'L', 'stock': 6, 'price_adj': Decimal('0.00')},
                ]
            },
            {
                'category': 'accessori',
                'name': 'Sciarpa di Seta Dipinta',
                'slug': 'sciarpa-seta-dipinta',
                'description': 'Sciarpa unica dipinta a mano con colori vivaci. Ogni sciarpa è un\'opera d\'arte originale. Perfetta per aggiungere un tocco di colore a qualsiasi outfit.',
                'base_price': Decimal('45.00'),
                'materials': 'Seta 100%, tinture naturali',
                'care_instructions': 'Lavaggio a mano',
                'is_featured': False,
                'variants': [
                    {'color': 'Multicolore', 'size': 'Unica', 'stock': 15, 'price_adj': Decimal('0.00')},
                ]
            },
            {
                'category': 'corsetti',
                'name': 'Corsetto in Velluto Bordeaux',
                'slug': 'corsetto-velluto-bordeaux',
                'description': 'Corsetto elegante in velluto bordeaux con chiusura frontale. Perfetto per serate speciali. Realizzato con materiali di alta qualità e cuciture rinforzate.',
                'base_price': Decimal('150.00'),
                'materials': 'Velluto, fodera in raso',
                'care_instructions': 'Lavaggio a secco',
                'is_featured': True,
                'variants': [
                    {'color': 'Bordeaux', 'size': 'S', 'stock': 4, 'price_adj': Decimal('0.00')},
                    {'color': 'Bordeaux', 'size': 'M', 'stock': 5, 'price_adj': Decimal('0.00')},
                    {'color': 'Bordeaux', 'size': 'L', 'stock': 3, 'price_adj': Decimal('0.00')},
                    {'color': 'Nero', 'size': 'M', 'stock': 6, 'price_adj': Decimal('0.00')},
                ]
            },
            {
                'category': 'kimono',
                'name': 'Kimono Tradizionale Blu Notte',
                'slug': 'kimono-tradizionale-blu-notte',
                'description': 'Kimono tradizionale in tonalità blu notte con motivi geometrici. Tessuto pregiato e lavorazione artigianale.',
                'base_price': Decimal('135.00'),
                'materials': 'Cotone giapponese',
                'care_instructions': 'Lavaggio a mano',
                'is_featured': False,
                'variants': [
                    {'color': 'Blu Notte', 'size': 'M', 'stock': 7, 'price_adj': Decimal('0.00')},
                    {'color': 'Blu Notte', 'size': 'L', 'stock': 4, 'price_adj': Decimal('0.00')},
                ]
            },
            {
                'category': 'abiti',
                'name': 'Abito Lungo in Cotone Bio',
                'slug': 'abito-lungo-cotone-bio',
                'description': 'Abito lungo fluido in cotone biologico. Perfetto per ogni occasione, dal casual all\'elegante. Tintura naturale.',
                'base_price': Decimal('95.00'),
                'materials': 'Cotone biologico 100%',
                'care_instructions': 'Lavaggio in lavatrice a 30°C',
                'is_featured': False,
                'variants': [
                    {'color': 'Terracotta', 'size': 'S', 'stock': 5, 'price_adj': Decimal('0.00')},
                    {'color': 'Terracotta', 'size': 'M', 'stock': 8, 'price_adj': Decimal('0.00')},
                    {'color': 'Verde Salvia', 'size': 'M', 'stock': 6, 'price_adj': Decimal('5.00')},
                ]
            },
            {
                'category': 'accessori',
                'name': 'Borsa Artigianale in Tela',
                'slug': 'borsa-artigianale-tela',
                'description': 'Borsa capiente in tela di cotone con manici in pelle. Ideale per la spesa o per l\'uso quotidiano. Sostenibile e resistente.',
                'base_price': Decimal('35.00'),
                'materials': 'Tela di cotone, manici in pelle',
                'care_instructions': 'Lavaggio a mano',
                'is_featured': False,
                'variants': [
                    {'color': 'Naturale', 'size': 'Unica', 'stock': 20, 'price_adj': Decimal('0.00')},
                ]
            },
            {
                'category': 'accessori',
                'name': 'Orecchini in Ceramica Dipinta',
                'slug': 'orecchini-ceramica-dipinta',
                'description': 'Orecchini leggeri in ceramica dipinta a mano. Ogni paio è unico. Ipoallergenici.',
                'base_price': Decimal('25.00'),
                'materials': 'Ceramica, ganci in acciaio inox',
                'care_instructions': 'Pulire con panno morbido',
                'is_featured': False,
                'variants': [
                    {'color': 'Blu e Oro', 'size': 'Unica', 'stock': 12, 'price_adj': Decimal('0.00')},
                    {'color': 'Rosa e Argento', 'size': 'Unica', 'stock': 10, 'price_adj': Decimal('0.00')},
                ]
            },
        ]

        for prod_data in products_data:
            category = categories[prod_data['category']]
            variants_data = prod_data.pop('variants')
            
            product, created = Product.objects.get_or_create(
                slug=prod_data['slug'],
                defaults={
                    **prod_data,
                    'category': category
                }
            )
            
            status = 'creato' if created else 'già esistente'
            self.stdout.write(f'  Prodotto "{product.name}" {status}')

            # Crea varianti
            for idx, var_data in enumerate(variants_data):
                # Generate unique SKU
                sku = f"{product.slug[:20]}-{var_data['color'][:10]}-{var_data['size'][:5]}-{idx}".upper().replace(' ', '-')
                
                variant, var_created = Variant.objects.get_or_create(
                    product=product,
                    color=var_data['color'],
                    size=var_data['size'],
                    defaults={
                        'sku': sku,
                        'price_adjustment': var_data['price_adj'],
                        'stock_quantity': var_data['stock']
                    }
                )
                if var_created:
                    self.stdout.write(f'    Variante {var_data["color"]} - {var_data["size"]} creata (SKU: {sku})')

        self.stdout.write(self.style.SUCCESS('\\nDatabase popolato con successo!'))
        self.stdout.write(f'Categorie: {Category.objects.count()}')
        self.stdout.write(f'Prodotti: {Product.objects.count()}')
        self.stdout.write(f'Varianti: {Variant.objects.count()}')
