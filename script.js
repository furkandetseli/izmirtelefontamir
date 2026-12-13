document.addEventListener('DOMContentLoaded', function () {
    // Mobil menü
    var toggle = document.querySelector('.menu-toggle');
    var nav = document.getElementById('main-nav');
    if (toggle && nav) {
        var setOpen = function (open) {
            nav.classList.toggle('is-open', open);
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            toggle.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
            toggle.innerHTML = open ? '<i class="fas fa-xmark"></i>' : '<i class="fas fa-bars"></i>';
        };
        toggle.addEventListener('click', function () {
            setOpen(!nav.classList.contains('is-open'));
        });
        nav.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('click', function () { setOpen(false); });
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') setOpen(false);
        });
    }

    // Telif yılı
    document.querySelectorAll('[data-year]').forEach(function (el) {
        el.textContent = new Date().getFullYear();
    });

    // Görünür olunca beliren öğeler
    var items = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { rootMargin: '0px 0px -40px 0px' });
        items.forEach(function (el) { io.observe(el); });
    } else {
        items.forEach(function (el) { el.classList.add('is-visible'); });
    }

    // Arama ve WhatsApp tıklamalarını Analytics'e olay olarak bildir
    document.addEventListener('click', function (e) {
        var link = e.target.closest('a[href^="tel:"], a[href*="wa.me/"]');
        if (!link || typeof window.gtag !== 'function') return;
        var type = link.href.indexOf('tel:') === 0 ? 'telefon' : 'whatsapp';
        window.gtag('event', 'iletisim_tiklama', { yontem: type });
    });

    // İletişim formu: mesajı WhatsApp'a hazır metin olarak aktarır
    var form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var val = function (id) {
                var el = document.getElementById(id);
                return el ? el.value.trim() : '';
            };
            var lines = [
                'Merhaba, web sitenizden yazıyorum.',
                'Ad Soyad: ' + val('name'),
                'Telefon: ' + val('phone')
            ];
            if (val('email')) lines.push('E-posta: ' + val('email'));
            lines.push('Mesaj: ' + val('message'));
            if (typeof window.gtag === 'function') {
                window.gtag('event', 'conversion', { send_to: 'AW-16840487881/ZdFrCO74mZcaEMnnld4-' });
            }
            window.open('https://wa.me/905411025956?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
        });
    }
});
