from django.shortcuts import render


def index(request):
    return render(request, "core/index.html")


def about(request):
    return render(request, "core/about.html")


def delivery(request):
    return render(request, "core/delivery.html")


def offer(request):
    return render(request, "core/offer.html")


def privacy(request):
    return render(request, "core/privacy.html")


def warranty(request):
    return render(request, "core/warranty.html")


def returns(request):
    return render(request, "core/returns.html")


def certificates(request):
    return render(request, "core/certificates.html")


def info(request):
    return render(request, "core/info.html")


def four_oh_four(request):
    return render(request, "core/404.html")