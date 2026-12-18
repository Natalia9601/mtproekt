from django.contrib import admin
from .models import CarMake, CarModel, Product


@admin.register(CarMake)
class CarMakeAdmin(admin.ModelAdmin):
    list_display = ["name", "slug"]
    search_fields = ["name"]
    prepopulated_fields = {"slug": ("name",)}


@admin.register(CarModel)
class CarModelAdmin(admin.ModelAdmin):
    list_display = ["make", "name", "slug"]
    list_filter = ["make"]
    search_fields = ["name", "make__name"]
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ["name", "price", "category", "car_make", "car_model", "is_favorite", "created_at"]
    list_filter = ["category", "is_favorite", "car_make", "car_model", "created_at"]
    search_fields = ["name", "description"]
    date_hierarchy = "created_at"
    list_per_page = 25
    ordering = ["-created_at"]