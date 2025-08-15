from django.db import models
from django.contrib.auth.models import AbstractUser

# Create your models here.

class User(AbstractUser):
    """
    Custom user model to store additional user information.
    We are using Django's built-in User model features but can add more fields if needed.
    """
    pass

class Voiceprint(models.Model):
    """
    Model to store a user's voiceprint data.
    """
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='voiceprint')
    voice_data = models.BinaryField()  # Stores the serialized GMM model as binary data
    date_created = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Voiceprint for {self.user.username}"