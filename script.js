document.addEventListener('DOMContentLoaded', function () {

    // --- Настройка Слайдера 1 (Итоги месяца) ---
    const storyCarouselEl = document.querySelector('#storyCarousel');
    if (storyCarouselEl) {
        new bootstrap.Carousel(storyCarouselEl, {
            interval: 5000, 
            ride: 'carousel',
            pause: 'hover',
            wrap: true
        });
    }

    // --- Настройка Слайдера 2 (Шаринг) - НОВОЕ ---
    const sharingCarouselEl = document.querySelector('#sharingCarousel');
    if (sharingCarouselEl) {
        // Можно задать другой интервал, например, побыстрее
        new bootstrap.Carousel(sharingCarouselEl, {
            interval: 5000, // Пусть этот крутится чуть быстрее (4 сек)
            ride: 'carousel',
            pause: 'hover',
            wrap: true
        });
    }

    // --- Плавная навигация (без изменений) ---
    const navLinks = document.querySelectorAll('.nav-link, .navbar-brand');
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                    // Закрытие мобильного меню
                    const navbarCollapse = document.querySelector('.navbar-collapse');
                    if (navbarCollapse.classList.contains('show')) {
                         bootstrap.Collapse.getInstance(navbarCollapse).hide();
                    }
                }
            }
        });
    });
});