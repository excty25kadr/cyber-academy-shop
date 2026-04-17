from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from django.http import JsonResponse
from django.views.decorators.http import require_POST
from django.contrib.auth import login, authenticate, logout
from .models import Cart, CartItem, Course, Category, Order
from .forms import AddToCartForm, CheckoutForm, PromoCodeForm, CustomUserCreationForm, CustomAuthenticationForm
import random
import string

def home(request):
    return render(request, 'main/terminal.html')

def archive(request):
    products = Course.objects.filter(is_active=True).order_by('id')
    return render(request, 'main/archive.html', {'products': products})

def system_view(request):
    systems = [
        {'title': 'ШИФРОВАНИЕ ДАННЫХ', 'description': 'Полное end-to-end шифрование всех передаваемых данных.'},
        {'title': 'АНОНИМНАЯ СЕТЬ', 'description': 'Многослойная система прокси и TOR интеграция.'},
        {'title': 'БЕЗОПАСНОЕ ХРАНИЛИЩЕ', 'description': 'Распределенное хранение данных с репликацией.'},
    ]
    return render(request, 'main/system.html', {'systems': systems})

def contact(request):
    if request.method == 'POST':
        name = request.POST.get('name', '').strip()
        contact = request.POST.get('contact', '').strip()
        message = request.POST.get('message', '').strip()
        if name and contact and message:
            messages.success(request, 'Сообщение отправлено в зашифрованный канал. Ожидайте ответа.')
            return redirect('contact')
        else:
            messages.error(request, 'Заполните все поля корректно.')
    return render(request, 'main/contact.html')

def access(request):
    tab = request.GET.get('tab', 'login')
    if request.method == 'POST':
        if 'register' in request.POST:
            form = CustomUserCreationForm(request.POST)
            if form.is_valid():
                user = form.save()
                login(request, user)
                messages.success(request, f'Доступ предоставлен. Добро пожаловать, {user.username}.')
                return redirect('home')
            else:
                messages.error(request, 'Ошибка регистрации. Проверьте данные.')
                tab = 'register'
        elif 'login' in request.POST:
            username = request.POST['username']
            password = request.POST['password']
            user = authenticate(request, username=username, password=password)
            if user is not None:
                login(request, user)
                messages.success(request, f'Доступ подтвержден. Добро пожаловать, {username}.')
                return redirect('home')
            else:
                messages.error(request, 'Неверные учетные данные.')
                tab = 'login'
    return render(request, 'main/access.html', {'active_tab': tab})

@login_required
def profile(request):
    return render(request, 'main/profile.html', {'user': request.user})

def product_detail(request, product_id):
    product = get_object_or_404(Course, id=product_id, is_active=True)
    return render(request, 'main/product_detail.html', {'product': product})

@login_required
def logout_view(request):
    if request.method == 'POST':
        logout(request)
        messages.success(request, 'Сессия завершена. Вы успешно вышли из системы.')
        return redirect('home')
    return render(request, 'main/logout.html')


@login_required
def cart_view(request):
    cart, created = Cart.objects.get_or_create(user=request.user)
    items = cart.items.all()

    total = 0
    for item in items:
        total += item.course.price * item.quantity

    context = {
        'cart': cart,
        'items': items,
        'total': total,
        'count': items.count(),
    }
    return render(request, 'main/cart.html', context)


@login_required
@require_POST
def cart_update(request, item_id):
    item = get_object_or_404(CartItem, id=item_id, cart__user=request.user)
    qty = request.POST.get('quantity')

    if qty and qty.isdigit():
        qty = int(qty)
        if qty > 0:
            item.quantity = qty
            item.save()
            messages.success(request, 'Количество обновлено')
        else:
            item.delete()
            messages.success(request, 'Товар удален')

    return redirect('cart')


@login_required
@require_POST
def cart_remove(request, item_id):
    item = get_object_or_404(CartItem, id=item_id, cart__user=request.user)
    item.delete()
    messages.success(request, 'Товар удален')
    return redirect('cart')


@login_required
@require_POST
def cart_clear(request):
    cart = get_object_or_404(Cart, user=request.user)
    count = cart.items.count()
    cart.items.all().delete()
    messages.success(request, f'Корзина очищена. Удалено товаров: {count}')
    return redirect('cart')


@login_required
def checkout(request):
    cart = get_object_or_404(Cart, user=request.user)

    if cart.items.count() == 0:
        messages.warning(request, 'Корзина пуста')
        return redirect('cart')

    total = 0
    for item in cart.items.all():
        total += item.course.price * item.quantity

    context = {
        'cart': cart,
        'items': cart.items.all(),
        'total': total,
        'count': cart.items.count(),
    }
    return render(request, 'main/checkout.html', context)


@login_required
def cart_api(request):
    try:
        cart, created = Cart.objects.get_or_create(user=request.user)

        total = 0
        for item in cart.items.all():
            total += item.course.price * item.quantity

        data = {
            'items_count': cart.items.count(),
            'total_price': str(total),
            'items': []
        }

        for item in cart.items.all():
            data['items'].append({
                'id': item.id,
                'course_id': item.course.id,
                'title': item.course.title,
                'price': str(item.course.price),
                'quantity': item.quantity,
                'total': str(item.course.price * item.quantity)
            })

        return JsonResponse(data)

    except Exception as e:
        return JsonResponse({
            'error': str(e),
            'items_count': 0,
            'total_price': '0'
        }, status=500)


@login_required
@require_POST
def add_to_cart(request):
    try:
        course_id = request.POST.get('course_id')
        quantity = int(request.POST.get('quantity', 1))

        course = get_object_or_404(Course, id=course_id)
        cart, _ = Cart.objects.get_or_create(user=request.user)

        item, created = CartItem.objects.get_or_create(
            cart=cart,
            course=course,
            defaults={'quantity': quantity}
        )

        if not created:
            item.quantity += quantity
            item.save()

        if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
            return JsonResponse({
                'success': True,
                'message': 'Добавлено',
                'cart_count': cart.items.count()
            })

        messages.success(request, 'Товар добавлен')
        return redirect('cart')

    except Exception as e:
        print(f"Ошибка: {e}")
        if request.headers.get('X-Requested-With') == 'XMLHttpRequest':
            return JsonResponse({'success': False, 'error': str(e)})
        messages.error(request, 'Ошибка')
        return redirect('archive')

@login_required
@require_POST
def process_payment(request):
    payment_method = request.POST.get('payment_method')
    if not payment_method:
        messages.error(request, 'Выберите способ оплаты')
        return redirect('checkout')
    cart = get_object_or_404(Cart, user=request.user)
    if cart.get_items_count() == 0:
        messages.error(request, 'Корзина пуста')
        return redirect('cart')
    if payment_method == 'CARD':
        return render(request, 'main/payment_form.html', {
            'total_price': cart.get_total_price(),
            'cart': cart
        })
    else:
        order = Order.objects.create(
            user=request.user,
            total_amount=cart.get_total_price(),
            final_amount=cart.get_total_price(),
            payment_method=payment_method,
            status='PAID'
        )
        for item in cart.items.all():
            order.items.add(item)
        cart.items.all().delete()
        messages.success(request, f'Заказ успешно оформлен! Способ оплаты: {get_payment_method_name(payment_method)}')
        return redirect('order_success', order_id=order.id)

@login_required
@require_POST
def process_card_payment(request):
    card_number = request.POST.get('card_number', '').replace(' ', '')
    expiry = request.POST.get('expiry', '')
    cvc = request.POST.get('cvc', '')
    errors = []
    if not card_number or len(card_number) != 16 or not card_number.isdigit():
        errors.append('Номер карты должен содержать 16 цифр')
    if not expiry or not validate_expiry(expiry):
        errors.append('Неверный формат даты (ММ/ГГ)')
    if not cvc or len(cvc) != 3 or not cvc.isdigit():
        errors.append('CVC должен содержать 3 цифры')
    if errors:
        for error in errors:
            messages.error(request, error)
        return redirect('checkout')
    cart = get_object_or_404(Cart, user=request.user)
    order = Order.objects.create(
        user=request.user,
        total_amount=cart.get_total_price(),
        final_amount=cart.get_total_price(),
        payment_method='CARD',
        status='PAID',
        transaction_id=generate_transaction_id()
    )
    for item in cart.items.all():
        order.items.add(item)
    cart.items.all().delete()
    messages.success(request, 'Оплата прошла успешно! Заказ оформлен.')
    return redirect('order_success', order_id=order.id)

@login_required
def order_success(request, order_id):
    order = get_object_or_404(Order, id=order_id, user=request.user)
    return render(request, 'main/order_success.html', {'order': order})

def get_payment_method_name(method):
    methods = {
        'CARD': 'Банковская карта',
        'CRYPTO': 'Криптовалюта',
        'QIWI': 'Qiwi',
        'YUMONEY': 'ЮMoney',
    }
    return methods.get(method, method)

def validate_expiry(expiry):
    try:
        if '/' not in expiry:
            return False
        month, year = expiry.split('/')
        month = int(month)
        year = int(year)
        return 1 <= month <= 12 and 0 <= year <= 99
    except:
        return False

def generate_transaction_id():
    return 'TXN' + ''.join(random.choices(string.ascii_uppercase + string.digits, k=10))