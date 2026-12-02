
from django.urls import path
from . import views

urlpatterns = [
    path('', views.inicio, name='inicio'),
    path('catalogo/', views.catalogo, name='catalogo'),
    path('carrinho/', views.carrinho, name='carrinho'),
    path('carrinho/adicionar/', views.carrinho, name='adicionar_ao_carrinho'),
    path('checkout/', views.checkout, name='checkout'),
    path('obrigado/', views.obrigado, name='obrigado'),
    path('catalogo.html', views.catalogo),
    path('carrinho.html', views.carrinho),
    path('checkout.html', views.checkout),
    path('obrigado.html', views.obrigado),
]
