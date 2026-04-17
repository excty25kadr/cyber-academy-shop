// system.js - Системные функции DARKNET ACADEMY

class DarknetSystem {
    constructor() {
        this.init();
    }

    init() {
        console.log('[SYSTEM] Инициализация Darknet Academy...');
        this.initTerminal();
        this.initAccessForms();
        this.initScrollEffects();
        this.initProductInteractions();
    }

    // Инициализация терминальных эффектов
    initTerminal() {
        const terminalLines = document.querySelectorAll('.terminal-line');
        terminalLines.forEach((line, index) => {
            line.style.setProperty('--line-index', index);
        });

        // Эффект печатающегося текста
        const typingElements = document.querySelectorAll('.typing-effect');
        typingElements.forEach(element => {
            const text = element.textContent;
            element.textContent = '';

            let i = 0;
            const typeWriter = () => {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 50);
                }
            };

            // Запускаем с задержкой
            setTimeout(typeWriter, 1000);
        });
    }

    // Инициализация форм доступа
    initAccessForms() {
        const tabs = document.querySelectorAll('.access-tab');
        const forms = document.querySelectorAll('.access-form');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const target = tab.dataset.target;

                // Обновляем активные табы
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                // Показываем нужную форму
                forms.forEach(form => {
                    form.style.display = form.id === target ? 'block' : 'none';
                });
            });
        });

        // Валидация форм
        const loginForm = document.querySelector('#login-form');
        const registerForm = document.querySelector('#register-form');

        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                this.validateLoginForm(e);
            });
        }

        if (registerForm) {
            registerForm.addEventListener('submit', (e) => {
                this.validateRegisterForm(e);
            });
        }
    }

    // Валидация формы входа
    validateLoginForm(e) {
        const username = document.querySelector('#username');
        const password = document.querySelector('#password');
        let isValid = true;

        // Сброс ошибок
        this.resetErrors([username, password]);

        // Проверка логина
        if (!username.value.trim()) {
            this.showError(username, 'Введите имя пользователя');
            isValid = false;
        }

        // Проверка пароля
        if (!password.value) {
            this.showError(password, 'Введите пароль');
            isValid = false;
        } else if (password.value.length < 6) {
            this.showError(password, 'Пароль должен быть не менее 6 символов');
            isValid = false;
        }

        if (!isValid) {
            e.preventDefault();
        }
    }

    // Валидация формы регистрации
    validateRegisterForm(e) {
        const username = document.querySelector('#reg-username');
        const password1 = document.querySelector('#reg-password1');
        const password2 = document.querySelector('#reg-password2');
        let isValid = true;

        this.resetErrors([username, password1, password2]);

        // Проверка логина
        if (!username.value.trim()) {
            this.showError(username, 'Введите имя пользователя');
            isValid = false;
        } else if (username.value.length < 3) {
            this.showError(username, 'Логин должен быть не менее 3 символов');
            isValid = false;
        }

        // Проверка паролей
        if (!password1.value) {
            this.showError(password1, 'Введите пароль');
            isValid = false;
        } else if (password1.value.length < 8) {
            this.showError(password1, 'Пароль должен быть не менее 8 символов');
            isValid = false;
        }

        if (!password2.value) {
            this.showError(password2, 'Подтвердите пароль');
            isValid = false;
        } else if (password1.value !== password2.value) {
            this.showError(password2, 'Пароли не совпадают');
            isValid = false;
        }

        if (!isValid) {
            e.preventDefault();
        }
    }

    // Показать ошибку
    showError(input, message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'form-error';
        errorDiv.textContent = message;
        errorDiv.style.color = '#ff0033';
        errorDiv.style.fontSize = '0.9rem';
        errorDiv.style.marginTop = '0.5rem';

        input.parentNode.appendChild(errorDiv);
        input.style.borderColor = '#ff0033';
    }

    // Сбросить ошибки
    resetErrors(inputs) {
        inputs.forEach(input => {
            input.style.borderColor = '';
            const error = input.parentNode.querySelector('.form-error');
            if (error) {
                error.remove();
            }
        });
    }

    // Эффекты при скролле
    initScrollEffects() {
        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            const header = document.querySelector('.header');

            // Эффект скрытия/показа хедера
            if (currentScroll > lastScroll && currentScroll > 100) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }

            // Анимация появления элементов при скролле
            this.animateOnScroll();

            lastScroll = currentScroll;
        });
    }

    // Анимация элементов при скролле
    animateOnScroll() {
        const elements = document.querySelectorAll('.product-item, .system-card');

        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;

            if (elementTop < window.innerHeight - elementVisible) {
                element.style.opacity = '1';
                element.style.transform = 'translateX(0)';
            }
        });
    }

    // Взаимодействие с товарами
    initProductInteractions() {
        const products = document.querySelectorAll('.product-item');

        products.forEach(product => {
            // Эффект при наведении
            product.addEventListener('mouseenter', () => {
                product.style.zIndex = '10';
            });

            product.addEventListener('mouseleave', () => {
                product.style.zIndex = '1';
            });

            // Клик по товару
            product.addEventListener('click', (e) => {
                if (!e.target.closest('.btn')) {
                    const productId = product.dataset.id;
                    if (productId) {
                        window.location.href = `/product/${productId}/`;
                    }
                }
            });
        });

        // Кнопки покупки
        const buyButtons = document.querySelectorAll('.btn-secondary');
        buyButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();

                // Эффект покупки
                button.innerHTML = '<span><i class="fas fa-spinner fa-spin"></i> ОБРАБОТКА...</span>';
                button.disabled = true;

                // Имитация обработки
                setTimeout(() => {
                    button.innerHTML = '<span><i class="fas fa-check"></i> ДОБАВЛЕНО</span>';
                    button.style.background = 'linear-gradient(45deg, var(--cyber-green), var(--hacker-green))';

                    // Создаем системное сообщение
                    this.createSystemMessage('Товар добавлен в корзину. Перейдите к оплате.');
                }, 1500);
            });
        });
    }

    // Создание системного сообщения
    createSystemMessage(text) {
        const message = document.createElement('div');
        message.className = 'system-message';
        message.innerHTML = `<i class="fas fa-terminal"></i> ${text}`;

        document.body.appendChild(message);

        // Автоудаление через 5 секунд
        setTimeout(() => {
            message.style.opacity = '0';
            setTimeout(() => {
                message.remove();
            }, 300);
        }, 5000);
    }

    // Инициализация анимаций при загрузке
    initAnimations() {
        // Устанавливаем начальные стили для анимации
        const animatedElements = document.querySelectorAll('.product-item, .system-card');
        animatedElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateX(-50px)';
            element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        });

        // Запускаем анимацию
        setTimeout(() => {
            this.animateOnScroll();
        }, 100);
    }
}

// Инициализация системы
document.addEventListener('DOMContentLoaded', () => {
    const system = new DarknetSystem();
    system.initAnimations();
});

// Глобальные функции
function showTerminalAlert(message) {
    alert(`[SYSTEM] ${message}`);
}

function encryptText(text) {
    // Простая имитация шифрования
    return btoa(text).split('').reverse().join('');
}

function generateAccessKey() {
    const chars = '0123456789ABCDEF';
    let key = '';
    for (let i = 0; i < 32; i++) {
        key += chars[Math.floor(Math.random() * chars.length)];
    }
    return key;
}