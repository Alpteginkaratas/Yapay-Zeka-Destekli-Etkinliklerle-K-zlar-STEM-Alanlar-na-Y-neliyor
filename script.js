const slides = [
    {
        image: 'file:///C:/Users/Alptegin/.gemini/antigravity/brain/9367a2f8-c2bd-4621-b745-3ed0b8cdbc01/slider_ai_abstract_1772698824022.png',
        badge: 'Kayıtlar Başladı!',
        title: 'Geleceğe İlk Adımı Atın',
        desc: 'Yapay Zeka atölyelerimiz için başvurular açıldı. Yerinizi hemen ayırtın.'
    },
    {
        image: 'file:///C:/Users/Alptegin/.gemini/antigravity/brain/9367a2f8-c2bd-4621-b745-3ed0b8cdbc01/slider_students_lab_1772698841615.png',
        badge: 'Atölye Çalışmaları',
        title: 'Pratik, Proje Odaklı Eğitim',
        desc: 'Sektörün uzman isimleriyle birlikte gerçek dünya projeleri geliştiriyoruz.'
    },
    {
        image: 'file:///C:/Users/Alptegin/.gemini/antigravity/brain/9367a2f8-c2bd-4621-b745-3ed0b8cdbc01/slider_robotics_1772698856320.png',
        badge: 'Laboratuvarlar',
        title: 'Modern Teknoloji Altyapısı',
        desc: 'TÜBİTAK destekli yüksek performanslı sistemlerle algoritmalarınızı eğitin.'
    }
];

// Fallback images in case local ones aren't available
const fallbacks = [
    'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80',
    'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80'
];

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initSlider();
    initTabs();
    initGallery();
});

// --- Dynamic Gallery Injection ---
function initGallery() {
    const galleryContainer = document.querySelector('.gallery-grid');
    if (!galleryContainer) return;

    // Clear existing placeholders
    galleryContainer.innerHTML = '';

    // Using locally generated high-quality images matching the project theme
    // due to Instagram CORS limitations breaking page loading otherwise.
    const galleryUrls = [
        'file:///C:/Users/Alptegin/.gemini/antigravity/brain/9367a2f8-c2bd-4621-b745-3ed0b8cdbc01/insta_mock_1_1772702620513.png',
        'file:///C:/Users/Alptegin/.gemini/antigravity/brain/9367a2f8-c2bd-4621-b745-3ed0b8cdbc01/insta_mock_2_1772702634232.png',
        'file:///C:/Users/Alptegin/.gemini/antigravity/brain/9367a2f8-c2bd-4621-b745-3ed0b8cdbc01/insta_mock_3_1772702651499.png',
        'file:///C:/Users/Alptegin/.gemini/antigravity/brain/9367a2f8-c2bd-4621-b745-3ed0b8cdbc01/slider_ai_abstract_1772698824022.png',
        'file:///C:/Users/Alptegin/.gemini/antigravity/brain/9367a2f8-c2bd-4621-b745-3ed0b8cdbc01/slider_students_lab_1772698841615.png',
        'file:///C:/Users/Alptegin/.gemini/antigravity/brain/9367a2f8-c2bd-4621-b745-3ed0b8cdbc01/slider_robotics_1772698856320.png'
    ];

    galleryUrls.forEach((url, idx) => {
        const img = document.createElement('img');
        img.src = url;
        img.className = 'gallery-item shadow-lg';
        img.alt = `Proje Galeri ${idx + 1}`;
        galleryContainer.appendChild(img);
    });
}



// --- Navbar Scroll Effect & Mobile Menu ---
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.replace('fa-bars', 'fa-times');
        } else {
            icon.classList.replace('fa-times', 'fa-bars');
        }
    });
}

// --- Dynamic Tab Navigation ---
function initTabs() {
    const links = document.querySelectorAll('.nav-links a[data-target]');
    const contents = document.querySelectorAll('.tab-content');
    const hero = document.getElementById('hero');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            // Remove active class from all links
            links.forEach(l => l.classList.remove('active'));
            // Add to clicked
            link.classList.add('active');

            // Hide all tab content
            contents.forEach(c => {
                c.classList.remove('active');
                setTimeout(() => c.classList.add('hidden'), 300); // Wait for transition
            });

            // Delay showing new content slightly for smooth swap
            const targetId = link.getAttribute('data-target');
            setTimeout(() => {
                contents.forEach(c => c.classList.add('hidden'));
                const targetEl = document.getElementById(targetId);
                targetEl.classList.remove('hidden');
                targetEl.classList.add('active');
            }, 50);

            // Optional: hide hero section on non-home pages
            // if (targetId === 'hakkimizda') {
            //     hero.style.display = 'block';
            // } else {
            //     hero.style.display = 'none';
            // }

            // Close mobile menu if open
            const navLinks = document.getElementById('nav-links');
            if (navLinks.classList.contains('active')) {
                document.getElementById('mobile-toggle').click();
            }

            // Scroll to top or just below hero smoothly
            window.scrollTo({
                top: targetId === 'hakkimizda' ? 0 : hero.offsetHeight,
                behavior: 'smooth'
            });
        });
    });
}

const date = new Date().getFullYear();
document.addEventListener('DOMContentLoaded', () => {
    const copyrightElement = document.querySelector('.copyright p');
    if (copyrightElement) {
        copyrightElement.innerHTML = `&copy; ${date} Kızlar İçin STEM-AI Projesi. Tüm hakları saklıdır.`;
    }
});

// --- Hero Slider ---
function initSlider() {
    const sliderContainer = document.getElementById('slider');
    const dotsContainer = document.getElementById('slider-dots');

    if (!sliderContainer || !dotsContainer) return;

    // Inject slides
    slides.forEach((slideData, index) => {
        // Create slide
        const slideEl = document.createElement('div');
        slideEl.className = `slide ${index === 0 ? 'active' : ''}`;

        // We set background image, using fallback if local image fails
        // In real app we would check if local file exists, here we use inline style that tries local, then fallback
        slideEl.style.backgroundImage = `url('${slideData.image}'), url('${fallbacks[index]}')`;

        slideEl.innerHTML = `
            <div class="slide-content">
                <span class="slide-badge">${slideData.badge}</span>
                <h2>${slideData.title}</h2>
                <p>${slideData.desc}</p>
            </div>
        `;
        sliderContainer.appendChild(slideEl);

        // Create dot
        const dot = document.createElement('div');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    let currentSlide = 0;
    const allSlides = document.querySelectorAll('.slide');
    const allDots = document.querySelectorAll('.dot');
    let interval;

    function goToSlide(n) {
        allSlides[currentSlide].classList.remove('active');
        allDots[currentSlide].classList.remove('active');

        currentSlide = (n + slides.length) % slides.length;

        allSlides[currentSlide].classList.add('active');
        allDots[currentSlide].classList.add('active');
        resetInterval();
    }

    document.getElementById('prev-btn').addEventListener('click', () => goToSlide(currentSlide - 1));
    document.getElementById('next-btn').addEventListener('click', () => goToSlide(currentSlide + 1));

    function resetInterval() {
        clearInterval(interval);
        interval = setInterval(() => goToSlide(currentSlide + 1), 6000); // 6s auto slide
    }

    resetInterval();
}

document.querySelectorAll('.logo-box a').forEach(link => {
    const box = link.closest('.logo-box');
    if (box) {
        box.style.cursor = 'pointer';
        box.addEventListener('click', () => {
            window.open(link.href, link.target);
        });
    }
});
