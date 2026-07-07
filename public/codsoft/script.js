// wait for full load to trigger preloader fade-out
window.addEventListener('DOMContentLoaded', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('opacity-0');
        preloader.classList.add('pointer-events-none');
    }, 1000);
});

// Mobile Drawer Menu toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when links are clicked
const mobileLinks = document.querySelectorAll('.mobile-nav-link');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Sticky navigation scroll state
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Back to Top button controls
const backToTopBtn = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        backToTopBtn.classList.remove('opacity-0', 'scale-70', 'pointer-events-none');
    } else {
        backToTopBtn.classList.add('opacity-0', 'scale-70', 'pointer-events-none');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Active link highlighting on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('text-gold');
        link.classList.add('text-white/80');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.remove('text-white/80');
            link.classList.add('text-gold');
        }
    });
});

// Menu item category filtering
const btnAll = document.getElementById('btn-filter-all');
const btnCoffee = document.getElementById('btn-filter-coffee');
const btnCold = document.getElementById('btn-filter-cold');
const btnDesserts = document.getElementById('btn-filter-desserts');
const menuCards = document.querySelectorAll('.menu-card');
const filterButtons = [btnAll, btnCoffee, btnCold, btnDesserts];

function applyFilter(category, activeBtn) {
    // Reset active button styling
    filterButtons.forEach(btn => {
        btn.classList.remove('bg-gold', 'text-darkBrown');
        btn.classList.add('border', 'border-white/10', 'text-white', 'hover:border-gold', 'hover:text-gold');
    });

    // Style active button
    activeBtn.classList.remove('border', 'border-white/10', 'text-white', 'hover:border-gold', 'hover:text-gold');
    activeBtn.classList.add('bg-gold', 'text-darkBrown');

    // Show/Hide menu cards
    menuCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
}

if (btnAll) {
    btnAll.addEventListener('click', () => applyFilter('all', btnAll));
    btnCoffee.addEventListener('click', () => applyFilter('coffee', btnCoffee));
    btnCold.addEventListener('click', () => applyFilter('cold', btnCold));
    btnDesserts.addEventListener('click', () => applyFilter('desserts', btnDesserts));
}

// Order alert trigger
function orderItem(itemName) {
    alert(`🛒 "${itemName}" added to your tray! Prepare to experience handcrafted happiness at Brew Haven Café.`);
}

// Stats Counter animation
const countUps = document.querySelectorAll('.count-up');
let countersTriggered = false;

function triggerCounters() {
    countUps.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        let count = 0;
        const speed = target / 50; // controls count duration
        
        const updateCount = () => {
            if (count < target) {
                count += Math.ceil(speed);
                if (count > target) count = target;
                counter.innerText = count;
                setTimeout(updateCount, 30);
            } else {
                counter.innerText = target + '+';
            }
        };
        updateCount();
    });
}

// Scroll reveal animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
            
            // Trigger stats counters only when stats section is visible
            if (entry.target.querySelector('.count-up') && !countersTriggered) {
                triggerCounters();
                countersTriggered = true;
            }
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

// Form validation and Reservation simulation
const reservationForm = document.getElementById('reservation-form');
const resSuccess = document.getElementById('res-success');

if (reservationForm) {
    reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simple basic check
        const name = document.getElementById('res-name').value.trim();
        const phone = document.getElementById('res-phone').value.trim();
        const email = document.getElementById('res-email').value.trim();
        
        if (name && phone && email) {
            // Show success layout
            reservationForm.classList.add('hidden');
            resSuccess.classList.remove('hidden');
        }
    });
}

function resetReservationForm() {
    if (reservationForm) {
        reservationForm.reset();
        resSuccess.classList.add('hidden');
        reservationForm.classList.remove('hidden');
    }
}

// Newsletter subscription simulation
const newsletterForm = document.getElementById('newsletter-form');
const newsSuccess = document.getElementById('news-success');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('news-email');
        if (emailInput.value.trim()) {
            newsSuccess.classList.remove('hidden');
            emailInput.value = '';
            setTimeout(() => {
                newsSuccess.classList.add('hidden');
            }, 5000);
        }
    });
}
