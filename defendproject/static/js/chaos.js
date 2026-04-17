// chaos.js - Скрипт для хаотичных эффектов

class ChaosSystem {
    constructor() {
        this.init();
    }

    init() {
        console.log('[CHAOS_SYSTEM] Инициализация...');
        this.createFloatingElements();
        this.addMouseTrails();
        this.addKeyboardEffects();
        this.startChaosLoop();
    }

    // Создание плавающих элементов хаоса
    createFloatingElements() {
        const symbols = ['▮', '■', '▯', '▰', '▱', '◼', '◾', '◽', '◆', '◇'];
        const colors = ['#ff0033', '#33ff33', '#9900ff', '#ffff00', '#ff6600'];

        for (let i = 0; i < 20; i++) {
            const element = document.createElement('div');
            element.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
            element.style.cssText = `
                position: fixed;
                color: ${colors[Math.floor(Math.random() * colors.length)]};
                font-size: ${Math.random() * 20 + 10}px;
                top: ${Math.random() * 100}vh;
                left: ${Math.random() * 100}vw;
                opacity: ${Math.random() * 0.3 + 0.1};
                pointer-events: none;
                z-index: -1;
                transform: rotate(${Math.random() * 360}deg);
                text-shadow: 0 0 10px currentColor;
                animation: float${i} ${Math.random() * 20 + 10}s infinite linear;
            `;

            // Динамическая анимация
            const style = document.createElement('style');
            style.textContent = `
                @keyframes float${i} {
                    0% {
                        transform:
                            rotate(${Math.random() * 360}deg)
                            translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px);
                    }
                    25% {
                        transform:
                            rotate(${Math.random() * 360}deg)
                            translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px);
                    }
                    50% {
                        transform:
                            rotate(${Math.random() * 360}deg)
                            translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px);
                    }
                    75% {
                        transform:
                            rotate(${Math.random() * 360}deg)
                            translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px);
                    }
                    100% {
                        transform:
                            rotate(${Math.random() * 360}deg)
                            translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px);
                    }
                }
            `;

            document.head.appendChild(style);
            document.body.appendChild(element);
        }
    }

    // Эффекты следов мыши
    addMouseTrails() {
        let trail = [];
        const maxTrail = 20;

        document.addEventListener('mousemove', (e) => {
            const trailDot = document.createElement('div');
            trailDot.style.cssText = `
                position: fixed;
                width: ${Math.random() * 10 + 5}px;
                height: ${Math.random() * 10 + 5}px;
                background: ${Math.random() > 0.5 ? '#ff0033' : '#33ff33'};
                border-radius: 50%;
                pointer-events: none;
                left: ${e.clientX}px;
                top: ${e.clientY}px;
                opacity: 0.7;
                z-index: 9998;
                transform: translate(-50%, -50%);
                box-shadow: 0 0 ${Math.random() * 10 + 5}px currentColor;
                transition: opacity 0.5s, transform 0.5s;
            `;

            document.body.appendChild(trailDot);
            trail.push(trailDot);

            // Удаляем старые точки
            if (trail.length > maxTrail) {
                const oldDot = trail.shift();
                oldDot.style.opacity = '0';
                oldDot.style.transform = 'translate(-50%, -50%) scale(0)';
                setTimeout(() => oldDot.remove(), 500);
            }

            // Анимируем исчезновение
            setTimeout(() => {
                trailDot.style.opacity = '0';
                trailDot.style.transform = 'translate(-50%, -50%) scale(0)';
                setTimeout(() => {
                    trailDot.remove();
                    trail = trail.filter(dot => dot !== trailDot);
                }, 500);
            }, 1000);
        });
    }

    // Эффекты при нажатии клавиш
    addKeyboardEffects() {
        const keys = {
            'B': { color: '#ff0033', text: 'B3ZDHA' },
            'E': { color: '#33ff33', text: 'ERROR' },
            'V': { color: '#9900ff', text: 'VOID' },
            'C': { color: '#ffff00', text: 'CHAOS' },
            'D': { color: '#ff6600', text: 'DARK' }
        };

        document.addEventListener('keydown', (e) => {
            const key = e.key.toUpperCase();

            if (keys[key]) {
                const explosion = document.createElement('div');
                explosion.style.cssText = `
                    position: fixed;
                    color: ${keys[key].color};
                    font-family: 'Press Start 2P', cursive;
                    font-size: ${Math.random() * 30 + 20}px;
                    top: ${Math.random() * 80 + 10}vh;
                    left: ${Math.random() * 80 + 10}vw;
                    opacity: 0;
                    pointer-events: none;
                    z-index: 9999;
                    text-shadow: 0 0 20px currentColor;
                    transform: scale(0) rotate(${Math.random() * 360}deg);
                    animation: keyExplosion 1s forwards;
                `;
                explosion.textContent = keys[key].text;

                const style = document.createElement('style');
                style.textContent = `
                    @keyframes keyExplosion {
                        0% {
                            opacity: 1;
                            transform: scale(0) rotate(0deg);
                        }
                        50% {
                            opacity: 1;
                            transform: scale(2) rotate(180deg);
                        }
                        100% {
                            opacity: 0;
                            transform: scale(0.5) rotate(360deg);
                        }
                    }
                `;

                document.head.appendChild(style);
                document.body.appendChild(explosion);

                setTimeout(() => {
                    explosion.remove();
                    style.remove();
                }, 1000);
            }

            // Случайные глитч-эффекты
            if (Math.random() > 0.7) {
                this.glitchPage();
            }
        });
    }

    // Глитч всей страницы
    glitchPage() {
        const originalBackground = document.body.style.background;
        const originalColor = document.body.style.color;

        // Быстрые смены цвета
        const colors = ['#000000', '#ff0033', '#000000', '#33ff33', '#000000', '#9900ff'];
        let i = 0;

        const glitchInterval = setInterval(() => {
            document.body.style.background = colors[i];
            document.body.style.color = colors[colors.length - 1 - i];
            i = (i + 1) % colors.length;
        }, 50);

        // Случайные смещения элементов
        const elements = document.querySelectorAll('div, p, h1, h2, h3, a');
        elements.forEach(el => {
            const originalTransform = el.style.transform;
            el.style.transform = `translate(${Math.random() * 20 - 10}px, ${Math.random() * 20 - 10}px) ${originalTransform}`;
        });

        // Восстановление через 300мс
        setTimeout(() => {
            clearInterval(glitchInterval);
            document.body.style.background = originalBackground;
            document.body.style.color = originalColor;

            elements.forEach(el => {
                el.style.transform = el.style.transform.replace(/translate\([^)]+\)/g, '');
            });
        }, 300);
    }

    // Основной цикл хаоса
    startChaosLoop() {
        setInterval(() => {
            // Случайные эффекты
            if (Math.random() > 0.9) {
                this.createChaosParticle();
            }

            if (Math.random() > 0.95) {
                this.flashScreen();
            }

            if (Math.random() > 0.98) {
                this.corruptText();
            }
        }, 1000);
    }

    // Создание частиц хаоса
    createChaosParticle() {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: ${Math.random() * 5 + 2}px;
            height: ${Math.random() * 5 + 2}px;
            background: ${Math.random() > 0.5 ? '#ff0033' : '#33ff33'};
            top: ${Math.random() * 100}vh;
            left: ${Math.random() * 100}vw;
            opacity: ${Math.random() * 0.5 + 0.3};
            pointer-events: none;
            z-index: 9997;
            border-radius: 50%;
            box-shadow: 0 0 ${Math.random() * 10 + 5}px currentColor;
            animation: particleFloat ${Math.random() * 3 + 1}s linear forwards;
        `;

        const style = document.createElement('style');
        style.textContent = `
            @keyframes particleFloat {
                to {
                    transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px);
                    opacity: 0;
                }
            }
        `;

        document.head.appendChild(style);
        document.body.appendChild(particle);

        setTimeout(() => {
            particle.remove();
            style.remove();
        }, 3000);
    }

    // Мерцание экрана
    flashScreen() {
        const flash = document.createElement('div');
        flash.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: ${Math.random() > 0.5 ? '#ff0033' : '#33ff33'};
            opacity: ${Math.random() * 0.3 + 0.1};
            pointer-events: none;
            z-index: 9996;
            animation: flashFade 0.3s forwards;
        `;

        const style = document.createElement('style');
        style.textContent = `
            @keyframes flashFade {
                from { opacity: 0.4; }
                to { opacity: 0; }
            }
        `;

        document.head.appendChild(style);
        document.body.appendChild(flash);

        setTimeout(() => {
            flash.remove();
            style.remove();
        }, 300);
    }

    // Порча текста
    corruptText() {
        const texts = document.querySelectorAll('p, h1, h2, h3, span:not(.fa):not(.fas):not(.fab)');
        texts.forEach(text => {
            if (Math.random() > 0.7) {
                const original = text.textContent;
                const corrupted = original.split('').map(char => {
                    if (Math.random() > 0.8) {
                        return String.fromCharCode(Math.random() * 94 + 33);
                    }
                    return char;
                }).join('');

                text.textContent = corrupted;

                setTimeout(() => {
                    text.textContent = original;
                }, Math.random() * 1000 + 500);
            }
        });
    }
}

// Инициализация системы хаоса
document.addEventListener('DOMContentLoaded', () => {
    new ChaosSystem();
});