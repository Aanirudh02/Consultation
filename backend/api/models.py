from django.db import models

class Register(models.Model):
    name         = models.CharField(max_length=255, null=True, blank=True)
    email        = models.CharField(max_length=255, null=True, blank=True)
    phone        = models.CharField(max_length=50,  null=True, blank=True)
    dob          = models.DateField(null=True, blank=True)
    address      = models.TextField(null=True, blank=True)
    extra1       = models.CharField(max_length=255, null=True, blank=True)
    extra2       = models.CharField(max_length=255, null=True, blank=True)
    profile_photo = models.CharField(max_length=500, null=True, blank=True)
    username     = models.CharField(max_length=255, unique=True)
    password     = models.CharField(max_length=255)

    class Meta:
        db_table = 'register'
        managed  = False   # ← Django won't run migrations on this table


class Anonymous(models.Model):
    username = models.CharField(max_length=255, unique=True)
    password = models.CharField(max_length=255)

    class Meta:
        db_table = 'anonymous'
        managed  = False


class AnonymousPost(models.Model):
    anonUser    = models.CharField(max_length=255, null=True, blank=True)
    title       = models.CharField(max_length=500)
    description = models.TextField()
    category    = models.CharField(max_length=255)

    class Meta:
        db_table = 'anonymous_post'
        managed  = False