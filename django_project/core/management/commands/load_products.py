from django.core.management.base import BaseCommand
from django.db import transaction
from products.models import Product, CarMake, CarModel


@transaction.atomic
def load_products(verbosity=1):
    cars_data = {
        "Audi": ["A3", "A4", "A5", "Q5"],
        "BMW": ["X3", "X5", "Series 3", "Series 5"],
        "Mercedes-Benz": ["C-Class", "E-Class", "GLK"],
        "Ford": ["Focus", "Mondeo", "Kuga"],
        "Toyota": ["Camry", "Corolla", "RAV4"],
        "Volkswagen": ["Golf", "Passat", "Tiguan"],
        "Honda": ["Civic", "CR-V", "Accord"],
        "Hyundai": ["Solaris", "Creta", "Tucson"],
        "KIA": ["Rio", "Sportage", "Sorento"],
        "Nissan": ["Qashqai", "X-Trail", "Almera"],
        "Chevrolet": ["Niva", "Lanos", "Kalibra"],
        "Opel": ["Astra", "Vectra", "Corsa"],
        "Renault": ["Logan", "Sandero", "Duster"],
    }

    categories = [
        "exterior",
        "interior",
        "query_масло",
        "query_шини",
        "query_химія",
        "led_lamps",
        "kimilky",
        "other",
    ]

    created = 0
    updated = 0

    with transaction.atomic():
        for i, (make_name, models_list) in enumerate(cars_data.items(), 1):
            make, _ = CarMake.objects.get_or_create(
                name=make_name,
                defaults={'slug': make_name.lower().replace(' ', '-')}
            )

            for model_name in models_list:
                model, _ = CarModel.objects.get_or_create(
                    make=make,
                    name=model_name,
                    defaults={'slug': model_name.lower().replace(' ', '-')}
                )

                category = categories[i % len(categories)]
                price = round(200 + (i * 30 + (hash(model_name) % 500)) / 100 * 100, 2)

                product_name = f"{make_name} {model_name} Деталь"

                product, created_obj = Product.objects.get_or_create(
                    name=product_name,
                    defaults={
                        'description': f'{make_name} {model_name} деталь для тюнінгу',
                        'price': price,
                        'category': category,
                        'car_make': make,
                        'car_model': model,
                        'is_favorite': False,
                    }
                )

                if created_obj:
                    created += 1
                else:
                    updated += 1

    if verbosity >= 1:
        print(f"Created: {created} products, Updated: {updated} products")


class Command(BaseCommand):
    help = "Load sample products into the database"

    def add_arguments(self, parser):
        parser.add_argument(
            "--force",
            action="store_true",
            help="Delete existing products and reload",
        )

    def handle(self, *args, **options):
        if options["force"]:
            Product.objects.all().delete()
            CarModel.objects.all().delete()
            CarMake.objects.all().delete()
            self.stdout.write("All products deleted. Reloading...")

        load_products(verbosity=self.stdout.isatty())
        self.stdout.write(self.style.SUCCESS("Successfully loaded products!"))