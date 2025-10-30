from django.db import models

class Member(models.Model):
  fullName = models.CharField(max_length=100)
  email = models.EmailField(unique=True)
  password = models.CharField(max_length=255)
  is_active = models.BooleanField(default=True)