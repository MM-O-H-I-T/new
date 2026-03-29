// Initialize Animations
AOS.init({ duration: 800, once: true, offset: 100 });

// Pre-Loader Logic
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) { 
            loader.style.opacity = '0'; 
            setTimeout(() => {
                loader.style.visibility = 'hidden';
                document.body.classList.remove('loading');
            }, 800);
        }
    }, 1500); // Shorter loader time for better UX
});

// Mobile Navigation Logic (Added Safety Check for Inner Pages)
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
    const toggleIcon = menuToggle.querySelector('i');

    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        navMenu.classList.toggle('active');
        toggleIcon.classList.toggle('fa-bars');
        toggleIcon.classList.toggle('fa-times');
    });

    // Close menu when clicking a link
    document.querySelectorAll('#navMenu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            toggleIcon.classList.add('fa-bars');
            toggleIcon.classList.remove('fa-times');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        const isClickInsideMenu = navMenu.contains(e.target);
        const isClickOnToggle = menuToggle.contains(e.target);

        if (!isClickInsideMenu && !isClickOnToggle && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            toggleIcon.classList.add('fa-bars');
            toggleIcon.classList.remove('fa-times');
        }
    });
}

// Advanced Smooth Auto-Scrolling Reviews Slider (Cleaned up duplicate code)
const slider = document.getElementById('reviewSlider');

if (slider) {
    let isDown = false;
    let startX;
    let scrollLeft;
    let autoScrollActive = true;
    const autoScrollSpeed = 0.8; // Slow smooth movement

    // Clone content for infinite scrolling illusion
    const initialContent = slider.innerHTML;
    slider.innerHTML += initialContent;

    function autoScroll() {
        if (autoScrollActive && !isDown) {
            slider.scrollLeft += autoScrollSpeed;
            if (slider.scrollLeft >= slider.scrollWidth / 2) {
                slider.scrollLeft = 0;
            }
        }
        requestAnimationFrame(autoScroll);
    }
    autoScroll();

    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
        autoScrollActive = false;
        slider.style.cursor = 'grabbing';
    });

    slider.addEventListener('mouseleave', () => {
        isDown = false;
        autoScrollActive = true;
        slider.style.cursor = 'grab';
    });

    slider.addEventListener('mouseup', () => {
        isDown = false;
        autoScrollActive = true;
        slider.style.cursor = 'grab';
    });

    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2;
        slider.scrollLeft = scrollLeft - walk;
    });

    // Touch Support for Mobile
    slider.addEventListener('touchstart', (e) => {
        isDown = true;
        startX = e.touches[0].pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
        autoScrollActive = false;
    }, {passive: true});

    slider.addEventListener('touchend', () => {
        isDown = false;
        autoScrollActive = true;
    });

    slider.addEventListener('touchmove', (e) => {
        if (!isDown) return;
        const x = e.touches[0].pageX - slider.offsetLeft;
        const walk = (x - startX) * 2;
        slider.scrollLeft = scrollLeft - walk;
        autoScrollActive = false;
    }, {passive: true});
}

// Quote Form Submission logic to WhatsApp
const quoteForm = document.getElementById('quoteForm');
if(quoteForm) {
    quoteForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const city = document.getElementById('city').value;
        const tapeType = document.getElementById('tapeType').value;
        const qty = document.getElementById('qty').value;
        
        // Construct WhatsApp Message
        const message = `Hello Shiv Sonu Studio! 👋%0A%0AI want to get a quote for Digitization.%0A%0A*Name:* ${name}%0A*City:* ${city}%0A*Media Type:* ${tapeType}%0A*Quantity:* ${qty} items%0A%0APlease let me know the process and pricing. Thank you!`;
        
        // Open WhatsApp link
        const whatsappLink = `https://wa.me/919999339371?text=${message}`;
        window.open(whatsappLink, '_blank');
        
        // Optional: Reset form after clicking
        quoteForm.reset();
    });
}