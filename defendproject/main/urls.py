from django.urls import path
from . import views

urlpatterns = [
    #страницы
    path('', views.home, name='home'),
    path('archive/', views.archive, name='archive'),
    path('system/', views.system_view, name='system'),
    path('contact/', views.contact, name='contact'),
    path('access/', views.access, name='access'),
    path('profile/', views.profile, name='profile'),
    path('product/<int:product_id>/', views.product_detail, name='product_detail'),
    path('logout/', views.logout_view, name='logout_view'),
    #корзина
    path('cart/', views.cart_view, name='cart'),
    path('cart/update/<int:item_id>/', views.cart_update, name='cart_update'),
    path('cart/remove/<int:item_id>/', views.cart_remove, name='cart_remove'),
    path('cart/clear/', views.cart_clear, name='cart_clear'),
    path('cart/add/', views.add_to_cart, name='add_to_cart'),
    path('cart/api/', views.cart_api, name='cart_api'),
    #оформление
    path('checkout/', views.checkout, name='checkout'),
    path('process-payment/', views.process_payment, name='process_payment'),
    path('process-card-payment/', views.process_card_payment, name='process_card_payment'),
    path('order-success/<int:order_id>/', views.order_success, name='order_success'),
]