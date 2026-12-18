#!/usr/bin/env python
"""Script to import products into Django database."""
import os
import sys
import django

# Setup Django environment
sys.path.insert(0, os.path.dirname(__file__))
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'tuning_plus.settings')
django.setup()

from products.models import Product, CarMake, CarModel


def load_products():
    """Load sample products into the database."""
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
    
    print("Loading products into database...")
    
    for i, (make_name, models_list) in enumerate(cars_data.items(), 1):
        make, _ = CarMake.objects.get_or_create(name=make_name)
        
        for model_name in models_list:
            model, _ = CarModel.objects.get_or_create(
                make=make, 
                name=model_name
            )
            
            category = categories[i % len(categories)]
            price = round(200 + (i * 30 + (hash(model_name) % 500)) / 100 * 100, 2)
            
            product_name = f"{make_name} {model_name} Деталь"
            
            product, created = Product.objects.get_or_create(
                name=product_name,
                defaults={
                    'description': f'{make_name} {model_name} деталь для тюнінгу та автотоварів',
                    'price': price,
                    'category': category,
                    'car_make': make,
                    'car_model': model,
                    'is_favorite': False,
                }
            )
            
            action = "Створено" if created else "Відновлено"
            print(f"  {action}: {product_name} - {price} грн ({category})")
    
    print(f"\nЗавантажено продуктів успішно!")


if __name__ == "__main__":
    load_products()