// app.js

document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. HERO CAROUSEL LOGIC ---
    const heroCarousel = document.getElementById('hero-carousel');
    const track = heroCarousel.querySelector('.carousel-track');
    const slides = Array.from(heroCarousel.querySelectorAll('.carousel-slide'));
    const nextButton = heroCarousel.querySelector('.next');
    const prevButton = heroCarousel.querySelector('.prev');
    let currentIndex = 0;
    const slideWidth = slides[0].getBoundingClientRect().width;

    // Set up indicators
    const indicatorsContainer = heroCarousel.querySelector('.carousel-indicators');
    slides.forEach((_, index) => {
        const indicator = document.createElement('div');
        indicator.classList.add('indicator');
        if (index === 0) indicator.classList.add('active');
        indicator.addEventListener('click', () => moveToSlide(index));
        indicatorsContainer.appendChild(indicator);
    });
    const indicators = Array.from(indicatorsContainer.querySelectorAll('.indicator'));

    const updateIndicators = (targetIndex) => {
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === targetIndex);
        });
    };

    const moveToSlide = (targetIndex) => {
        if (targetIndex < 0) {
            targetIndex = slides.length - 1;
        } else if (targetIndex >= slides.length) {
            targetIndex = 0;
        }

        const targetPosition = targetIndex * slideWidth;
        track.style.transform = `translateX(-${targetPosition}px)`;
        currentIndex = targetIndex;
        updateIndicators(targetIndex);
    };

    nextButton.addEventListener('click', () => moveToSlide(currentIndex + 1));
    prevButton.addEventListener('click', () => moveToSlide(currentIndex - 1));

    // Auto-play feature
    setInterval(() => {
        moveToSlide(currentIndex + 1);
    }, 6000); // Change slide every 6 seconds


    // --- 2. QUICK VIEW MODAL LOGIC ---
    const quickViewBtns = document.querySelectorAll('.add-to-cart-btn, .product-image-wrapper'); // Assuming clicking image or Add to Cart opens quick view
    const modal = document.getElementById('quickViewModal');
    const closeBtn = modal.querySelector('.close-btn');

    function openModal(productId) {
        // In a real application, you'd fetch product data using the productId
        console.log(`Fetching product details for: ${productId}`);
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; 
    }

    function closeModal() {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }

    // Event listeners for opening modal
    quickViewBtns.forEach(element => {
        element.addEventListener('click', (e) => {
            // Check if we clicked the image wrapper or the button
            const productCard = e.currentTarget.closest('.product-card');
            if (productCard) {
                e.preventDefault(); // Stop default action (like form submission or navigation)
                const productId = productCard.getAttribute('data-product-id');
                openModal(productId);
            }
        });
    });

    // Event listeners for closing modal
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // --- 3. MOBILE MENU (Placeholder) ---
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navDesktop = document.getElementById('main-nav-desktop');
    
    mobileMenuBtn.addEventListener('click', () => {
        // In a real app, you would toggle a class on the body to show a full-screen mobile menu
        navDesktop.classList.toggle('mobile-open');
        alert("Mobile menu toggled! Implement full mobile navigation styles in CSS.");
    });
});