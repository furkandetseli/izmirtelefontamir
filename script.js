document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger-btn');
    const navLinks = document.querySelector('.nav-links');
    const body = document.body;

    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        navLinks.classList.toggle('active');
        body.classList.toggle('menu-open');
    });

    // Menü linklerine tıklandığında menüyü kapat
    const menuLinks = document.querySelectorAll('.nav-link');
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            body.classList.remove('menu-open');
        });
    });

    // Her menü öğesine animasyon için index ekle
    menuLinks.forEach((link, index) => {
        link.style.setProperty('--i', index);
    });

    // Swiper Initialization
    const swiper = new Swiper('.swiper-container', {
        slidesPerView: 'auto',
        centeredSlides: true,
        spaceBetween: 20,
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        on: {
            init: function () {
                document.querySelector('.swiper-container').style.visibility = 'visible';
            },
        },
    });
});

// Form submit eventi için
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    // Form işlemleri burada
    
    // Başarılı gönderim sonrası dönüşüm takibi
    gtag('event', 'conversion', {
        'send_to': 'AW-16840487881/ZdFrCO74mZcaEMnnld4-'
    });
}); 