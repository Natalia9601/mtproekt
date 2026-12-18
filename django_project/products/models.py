from django.db import models
from django.contrib.auth import get_user_model


User = get_user_model()


class CarMake(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=100, unique=True)

    class Meta:
        verbose_name = "Car Make"
        verbose_name_plural = "Car Makes"

    def __str__(self):
        return self.name


class CarModel(models.Model):
    make = models.ForeignKey(CarMake, on_delete=models.CASCADE, related_name="models")
    name = models.CharField(max_length=100)
    slug = models.SlugField(max_length=100)

    class Meta:
        verbose_name = "Car Model"
        verbose_name_plural = "Car Models"

    def __str__(self):
        return f"{self.make.name} {self.name}"


class Product(models.Model):
    CATEGORY_CHOICES = [
        ("exterior", "Exterior"),
        ("interior", "Interior"),
        ("query_масло", "Масла та фільтри"),
        ("query_шини", "Шини та диски"),
        ("query_химія", "Автохімія"),
        ("led_lamps", "LED лампи"),
        ("kimilky", "Килімки салону"),
        ("other", "Other"),
    ]

    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    image = models.ImageField(
        upload_to="products/%Y/%m/%d/",
        blank=True,
        null=True,
        verbose_name="Product Image"
    )
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default="other")
    car_make = models.ForeignKey(
        CarMake, on_delete=models.SET_NULL, null=True, blank=True, related_name="products"
    )
    car_model = models.ForeignKey(
        CarModel, on_delete=models.SET_NULL, null=True, blank=True, related_name="products"
    )
    is_favorite = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    owner = models.ForeignKey(
        User, on_delete=models.SET_NULL, null=True, blank=True
    )

    class Meta:
        verbose_name = "Product"
        verbose_name_plural = "Products"
        ordering = ["-created_at"]

    def __str__(self):
        return self.name