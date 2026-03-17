from django.urls import path
from . import views

urlpatterns = [
    path('register',       views.register,       name='register'),
    path('anonymous',      views.anonymous,       name='anonymous'),
    path('login',          views.login,           name='login'),
    path('anonymous-post', views.anonymous_post,  name='anonymous-post'),
    path('users',          views.users,           name='users'),
]