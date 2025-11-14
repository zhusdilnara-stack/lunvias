// Плавная прокрутка для навигационных ссылок
document.addEventListener('DOMContentLoaded', function() {
    // Бургер-меню
    function initBurgerMenu() {
        const burgerMenu = document.getElementById('burgerMenu');
        const navWrapper = document.querySelector('.nav-wrapper');
        const navOverlay = document.getElementById('navOverlay');
        const navLinks = document.querySelectorAll('.nav-links a');

        function toggleMenu() {
            burgerMenu?.classList.toggle('active');
            navWrapper?.classList.toggle('active');
            navOverlay?.classList.toggle('active');
            document.body.style.overflow = navWrapper?.classList.contains('active') ? 'hidden' : '';
        }

        function closeMenu() {
            burgerMenu?.classList.remove('active');
            navWrapper?.classList.remove('active');
            navOverlay?.classList.remove('active');
            document.body.style.overflow = '';
        }

        if (burgerMenu) {
            burgerMenu.addEventListener('click', toggleMenu);
        }

        if (navOverlay) {
            navOverlay.addEventListener('click', closeMenu);
        }

        // Закрываем меню при клике на ссылку
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                closeMenu();
            });
        });
    }

    initBurgerMenu();

    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Добавление активного состояния для навигации при прокрутке
    const sections = document.querySelectorAll('.section');
    const navItems = document.querySelectorAll('.nav-links a');

    function updateActiveNav() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav();

    // Анимация прогресс-баров навыков
    function animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-fill');
        const skillsSection = document.getElementById('skills');
        
        if (!skillsSection) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    progressBars.forEach(bar => {
                        const progress = bar.getAttribute('data-progress');
                        if (progress) {
                            setTimeout(() => {
                                bar.style.width = progress + '%';
                            }, 100);
                        }
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.3
        });

        observer.observe(skillsSection);
    }

    animateProgressBars();

    // Слайдер отзывов
    function initTestimonialsSlider() {
        const cards = document.querySelectorAll('.testimonial-card');
        const dots = document.querySelectorAll('.dot');
        const prevBtn = document.querySelector('.prev-btn');
        const nextBtn = document.querySelector('.next-btn');
        let currentSlide = 0;

        if (cards.length === 0) return;

        function showSlide(index) {
            // Удаляем активный класс со всех карточек и точек
            cards.forEach(card => card.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));

            // Добавляем активный класс к текущей карточке и точке
            if (cards[index]) {
                cards[index].classList.add('active');
            }
            if (dots[index]) {
                dots[index].classList.add('active');
            }
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % cards.length;
            showSlide(currentSlide);
        }

        function prevSlide() {
            currentSlide = (currentSlide - 1 + cards.length) % cards.length;
            showSlide(currentSlide);
        }

        // Обработчики для кнопок
        if (nextBtn) {
            nextBtn.addEventListener('click', nextSlide);
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', prevSlide);
        }

        // Обработчики для точек
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentSlide = index;
                showSlide(currentSlide);
            });
        });

        // Автоматическое переключение (опционально)
        let autoSlideInterval = setInterval(nextSlide, 5000);

        // Останавливаем автопереключение при наведении
        const slider = document.querySelector('.testimonials-slider');
        if (slider) {
            slider.addEventListener('mouseenter', () => {
                clearInterval(autoSlideInterval);
            });

            slider.addEventListener('mouseleave', () => {
                autoSlideInterval = setInterval(nextSlide, 5000);
            });
        }
    }

    initTestimonialsSlider();

    // Функция показа уведомления
    function showNotification(message) {
        const notification = document.getElementById('notification');
        const notificationText = notification.querySelector('.notification-text');
        
        if (notification && notificationText) {
            notificationText.textContent = message;
            notification.classList.add('show');
            
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }
    }

    // Обработка формы контактов
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Здесь можно добавить отправку данных на сервер
            console.log('Данные формы контактов:', data);
            showNotification('Спасибо! Ваше сообщение отправлено.');
            contactForm.reset();
        });
    }

    // Обработка формы вопросов
    const faqForm = document.getElementById('faqForm');
    if (faqForm) {
        faqForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(faqForm);
            const data = Object.fromEntries(formData);
            
            // Здесь можно добавить отправку данных на сервер
            console.log('Данные формы вопросов:', data);
            showNotification('Спасибо! Ваш вопрос отправлен.');
            faqForm.reset();
        });
    }

    // Переключатель темы
    function initThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        const body = document.body;
        const html = document.documentElement;
        
        // Проверяем сохранённую тему или используем светлую по умолчанию
        const savedTheme = localStorage.getItem('theme') || 'light';
        
        if (savedTheme === 'dark') {
            body.classList.add('dark-theme');
            html.classList.add('dark-theme');
        }
        
        if (themeToggle) {
            themeToggle.addEventListener('click', function() {
                body.classList.toggle('dark-theme');
                html.classList.toggle('dark-theme');
                
                // Сохраняем выбранную тему
                const currentTheme = body.classList.contains('dark-theme') ? 'dark' : 'light';
                localStorage.setItem('theme', currentTheme);
            });
        }
    }

    initThemeToggle();
});

