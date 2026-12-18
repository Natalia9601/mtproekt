from django.contrib import admin
from .models import UserProfile


@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ["id", "username", "email", "is_staff", "is_superuser", "date_joined"]
    search_fields = ["username", "email"]
    list_filter = ["is_staff", "is_superuser", "date_joined"]
    readonly_fields = ["date_joined", "last_login"]