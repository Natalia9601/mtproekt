from django.urls import path
from . import views

urlpatterns = [
    path("", views.index, name="index"),
    path("about/", views.about, name="about"),
    path("delivery/", views.delivery, name="delivery"),
    path("offer/", views.offer, name="offer"),
    path("privacy/", views.privacy, name="privacy"),
    path("warranty/", views.warranty, name="warranty"),
    path("returns/", views.returns, name="returns"),
    path("certificates/", views.certificates, name="certificates"),
    path("info/", views.info, name="info"),
    path("404/", views.four_oh_four, name="404"),
]