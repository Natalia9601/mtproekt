from django.shortcuts import render, get_object_or_404
from .models import Product, CarMake, CarModel


def product_list(request):
    products = Product.objects.all()
    makes = CarMake.objects.all()
    selected_make = request.GET.get("make")
    
    if selected_make:
        products = products.filter(car_make__slug=selected_make)
    
    return render(request, "products/product_list.html", {
        "products": products,
        "makes": makes,
        "selected_make": selected_make,
    })


def product_detail(request, pk):
    product = get_object_or_404(Product, pk=pk)
    return render(request, "products/product_detail.html", {"product": product})