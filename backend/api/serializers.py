from rest_framework import serializers
from .models import Register, Anonymous, AnonymousPost

class RegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Register
        fields = ['id', 'name', 'email', 'phone', 'dob',
                  'address', 'extra1', 'extra2', 'profile_photo', 'username']
        # password excluded from output deliberately

class AnonymousPostSerializer(serializers.ModelSerializer):
    class Meta:
        model  = AnonymousPost
        fields = '__all__'