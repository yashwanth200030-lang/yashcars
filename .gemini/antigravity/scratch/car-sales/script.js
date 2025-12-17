// ===== Car Data =====
const carsData = [
    {
        id: 1,
        brand: 'BMW',
        name: 'M4 Competition',
        type: 'coupe',
        year: 2024,
        mileage: '0 mi',
        fuel: 'Gasoline',
        price: 84900,
        badge: 'New',
        image: '🚗'
    },
    {
        id: 2,
        brand: 'Mercedes-Benz',
        name: 'AMG GT 63',
        type: 'sedan',
        year: 2024,
        mileage: '5,200 mi',
        fuel: 'Gasoline',
        price: 156000,
        badge: 'Premium',
        image: '🏎️'
    },
    {
        id: 3,
        brand: 'Porsche',
        name: '911 Carrera S',
        type: 'coupe',
        year: 2023,
        mileage: '8,100 mi',
        fuel: 'Gasoline',
        price: 128500,
        badge: 'Featured',
        image: '🚙'
    },
    {
        id: 4,
        brand: 'Tesla',
        name: 'Model S Plaid',
        type: 'sedan',
        year: 2024,
        mileage: '2,500 mi',
        fuel: 'Electric',
        price: 108990,
        badge: 'Electric',
        image: '⚡'
    },
    {
        id: 5,
        brand: 'Audi',
        name: 'RS e-tron GT',
        type: 'sedan',
        year: 2024,
        mileage: '0 mi',
        fuel: 'Electric',
        price: 142400,
        badge: 'New',
        image: '🔋'
    },
    {
        id: 6,
        brand: 'BMW',
        name: 'X7 M60i',
        type: 'suv',
        year: 2024,
        mileage: '3,800 mi',
        fuel: 'Gasoline',
        price: 105900,
        badge: 'Luxury',
        image: '🚐'
    }
];

// ===== DOM Elements =====
const carsGrid = document.getElementById('carsGrid');
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');
const searchBtn = document.getElementById('searchBtn');
const contactForm = document.getElementById('contactForm');
const brandFilter = document.getElementById('brand');
const typeFilter = document.getElementById('type');
const priceFilter = document.getElementById('price');

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    renderCars(carsData);
    initNavigation();
    initSearch();
    initContactForm();
    initSmoothScroll();
});

// ===== Render Cars =====
function renderCars(cars) {
    carsGrid.innerHTML = cars.map(car => `
        <article class="car-card" data-brand="${car.brand.toLowerCase()}" data-type="${car.type}" data-price="${car.price}">
            <div class="car-image">${car.image}</div>
            <span class="car-badge">${car.badge}</span>
            <div class="car-info">
                <span class="car-brand">${car.brand}</span>
                <h3 class="car-name">${car.name}</h3>
                <div class="car-specs">
                    <span class="car-spec">📅 ${car.year}</span>
                    <span class="car-spec">📍 ${car.mileage}</span>
                    <span class="car-spec">⛽ ${car.fuel}</span>
                </div>
                <div class="car-footer">
                    <span class="car-price">$${car.price.toLocaleString()}</span>
                    <button class="btn btn-primary car-btn" onclick="viewDetails(${car.id})">View Details</button>
                </div>
            </div>
        </article>
    `).join('');
}

// ===== Navigation Toggle =====
function initNavigation() {
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// ===== Search & Filter =====
function initSearch() {
    searchBtn.addEventListener('click', filterCars);

    // Also filter on select change for better UX
    [brandFilter, typeFilter, priceFilter].forEach(filter => {
        filter.addEventListener('change', filterCars);
    });
}

function filterCars() {
    const brand = brandFilter.value.toLowerCase();
    const type = typeFilter.value.toLowerCase();
    const priceRange = priceFilter.value;

    let filteredCars = carsData;

    // Filter by brand
    if (brand) {
        filteredCars = filteredCars.filter(car =>
            car.brand.toLowerCase().includes(brand)
        );
    }

    // Filter by type
    if (type) {
        filteredCars = filteredCars.filter(car => car.type === type);
    }

    // Filter by price
    if (priceRange) {
        const [min, max] = priceRange.split('-').map(p => parseInt(p.replace('+', '')));
        filteredCars = filteredCars.filter(car => {
            if (priceRange.includes('+')) {
                return car.price >= min;
            }
            return car.price >= min && car.price <= max;
        });
    }

    renderCars(filteredCars);

    // Show message if no cars found
    if (filteredCars.length === 0) {
        carsGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
                <p style="font-size: 1.2rem; color: var(--text-secondary);">No cars match your criteria.</p>
                <button class="btn btn-secondary" style="margin-top: 20px;" onclick="resetFilters()">Reset Filters</button>
            </div>
        `;
    }
}

function resetFilters() {
    brandFilter.value = '';
    typeFilter.value = '';
    priceFilter.value = '';
    renderCars(carsData);
}

// ===== View Details =====
function viewDetails(carId) {
    const car = carsData.find(c => c.id === carId);
    if (car) {
        showToast(`Viewing ${car.brand} ${car.name} details`);
        // In a real app, this would navigate to a details page
    }
}

// ===== Contact Form =====
function initContactForm() {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            message: document.getElementById('message').value
        };

        // Basic validation
        if (!formData.name || !formData.email || !formData.message) {
            showToast('Please fill in all required fields');
            return;
        }

        if (!isValidEmail(formData.email)) {
            showToast('Please enter a valid email address');
            return;
        }

        // Simulate form submission
        showToast('Thank you! We\'ll be in touch soon.');
        contactForm.reset();
    });
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ===== Smooth Scroll =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ===== Toast Notification =====
function showToast(message) {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    // Create new toast
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    // Show toast
    setTimeout(() => toast.classList.add('show'), 100);

    // Hide toast after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ===== Navbar Background on Scroll =====
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 15, 0.95)';
    } else {
        navbar.style.background = 'rgba(10, 10, 15, 0.8)';
    }
});
