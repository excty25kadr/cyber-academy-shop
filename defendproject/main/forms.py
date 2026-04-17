from django import forms
from django.contrib.auth.forms import UserCreationForm, AuthenticationForm
from django.contrib.auth.models import User
from .models import Order, Course


class AddToCartForm(forms.Form):
    course_id = forms.IntegerField(widget=forms.HiddenInput(), required=True)
    quantity = forms.IntegerField(min_value=1, initial=1, required=True, widget=forms.NumberInput(
        attrs={'class': 'form-control', 'style': 'width: 80px;', 'min': '1'}))

    def clean_course_id(self):
        course_id = self.cleaned_data['course_id']
        try:
            course = Course.objects.get(id=course_id, is_active=True)
        except Course.DoesNotExist:
            raise forms.ValidationError('Курс не найден или неактивен')
        return course_id


class UpdateCartItemForm(forms.Form):
    quantity = forms.IntegerField(min_value=0, required=True, widget=forms.NumberInput(
        attrs={'class': 'form-control', 'style': 'width: 70px;', 'min': '0'}))

    def clean_quantity(self):
        quantity = self.cleaned_data['quantity']
        if quantity < 0:
            raise forms.ValidationError('Количество не может быть отрицательным')
        return quantity


class CheckoutForm(forms.ModelForm):
    class Meta:
        model = Order
        fields = ['payment_method']
        widgets = {'payment_method': forms.Select(attrs={'class': 'form-control', 'required': True})}

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['payment_method'].label = "Способ оплаты"
        self.fields['payment_method'].empty_label = "Выберите способ оплаты"
        self.fields['payment_method'].choices = [
            ('CARD', 'Банковская карта'),
            ('CRYPTO', 'Криптовалюта (BTC/ETH)'),
            ('QIWI', 'Qiwi'),
            ('YUMONEY', 'ЮMoney'),
        ]


class PromoCodeForm(forms.Form):
    code = forms.CharField(max_length=50, required=True, widget=forms.TextInput(
        attrs={'class': 'form-control', 'placeholder': 'Введите промокод', 'style': 'flex-grow: 1;'}))

    def clean_code(self):
        code = self.cleaned_data['code'].strip().upper()
        if not code:
            raise forms.ValidationError('Введите промокод')
        return code


class CustomUserCreationForm(UserCreationForm):
    email = forms.EmailField(required=False, widget=forms.EmailInput(
        attrs={'class': 'form-control', 'placeholder': 'example@secure.com'}))

    class Meta:
        model = User
        fields = ('username', 'email', 'password1', 'password2')

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['username'].widget.attrs.update(
            {'class': 'form-control', 'placeholder': 'Придумайте уникальный логин'})
        self.fields['password1'].widget.attrs.update({'class': 'form-control', 'placeholder': 'Минимум 8 символов'})
        self.fields['password2'].widget.attrs.update({'class': 'form-control', 'placeholder': 'Повторите пароль'})


class CustomAuthenticationForm(AuthenticationForm):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields['username'].widget.attrs.update(
            {'class': 'form-control', 'placeholder': 'Введите имя пользователя'})
        self.fields['password'].widget.attrs.update({'class': 'form-control', 'placeholder': 'Введите пароль'})