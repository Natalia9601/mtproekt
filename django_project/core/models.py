from django.db import models
from django.contrib.auth.models import AbstractUser


class UserProfile(AbstractUser):
    """Custom user profile extending Django's AbstractUser."""

    class Meta:
        verbose_name = "User Profile"
        verbose_name_plural = "User Profiles"

    def __str__(self):
        return self.username