document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. DEFINE YOUR WHATSAPP NUMBER HERE ---
    const myWhatsAppNumber = "254795957955";

    // --- 2. Mobile Menu Toggle ---
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('show');
            const icon = menuToggle.querySelector('i');
            if (mobileMenu.classList.contains('show')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // --- 3. Scroll to Top FAB ---
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // --- 4. Shop Filter & Search Logic ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.shop-card');
    const searchInput = document.getElementById('search-input');
    
    let currentFilter = 'all';
    let currentSearch = '';

    if (filterButtons.length > 0) {
        function filterProducts() {
            productCards.forEach(card => {
                const category = card.getAttribute('data-category');
                const cardText = card.textContent.toLowerCase();
                const matchesCategory = (currentFilter === 'all' || category === currentFilter);
                const matchesSearch = cardText.includes(currentSearch);

                if (matchesCategory && matchesSearch) {
                    card.style.display = 'flex'; 
                } else {
                    card.style.display = 'none'; 
                }
            });
        }

        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                currentFilter = button.getAttribute('data-filter');
                filterProducts();
            });
        });

        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                currentSearch = e.target.value.toLowerCase();
                filterProducts();
            });
        }
    }

// --- 5. Dynamic WhatsApp Link Generator (Works for BOTH Shop & BnB) ---
const whatsappButtons = document.querySelectorAll('.btn-whatsapp-order');

if (whatsappButtons.length > 0) {
    whatsappButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const card = button.closest('.shop-card, .bnb-card,.cyber-card'); // Looks for either card type
            if (!card) return;

            let productName = "";
            let productPrice = "";
            let message = "";

            if (card.classList.contains('shop-card')) {
                // Logic for Shop Items
                productName = card.querySelector('h3').textContent;
                productPrice = card.querySelector('.price').textContent;
                message = `Hello SLM HUB, I'm interested in ordering:\n\n*${productName}*\nPrice: *${productPrice}*\n\nIs this available?`;
            } else if (card.classList.contains('bnb-card')) {
                // Logic for BnB Bookings
                productName = card.querySelector('h3').textContent;
                productPrice = card.querySelector('.bnb-price').textContent.replace('/ night', '').trim();
                message = `Hello SLM HUB, I would like to inquire about booking:\n\n*${productName}*\nRate: *${productPrice}* per night\n\nAre there dates available?`;
            }else if(card.classList.contains('cyber-card')){
                //Logic for Cyber Services
                productName = card.querySelector('h3').textContent;
                productPrice = card.querySelector('.price').textContent;
            message = `Hello SLM HUB, I would like to request the following service:\n\n*${productName}*\nPricing: *${productPrice}*\n\nPlease let me know how to proceed.`;
            }

            const encodedMessage = encodeURIComponent(message);
            button.href = `https://wa.me/${+254795957955}?text=${encodedMessage}`;
        });
    });
}
});
// =========================================
// POLICY MODALS (FOOTER)
// =========================================

// Function to open the modal
function openPolicy(modalId) {
    const modal = document.getElementById(modalId);
    if (modal){
        modal.style.display ='flex';
    }
}

// Function to close the modal
function closePolicy(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display ='none';                                                                        
    }
}

// Close modal if the user clicks anywhere on the dark background
window.addEventListener('click',function(event){
    if(event.target.classList.contains('policy-modal')){
        event.target.style.display ='none';
    }
});
//===========================
//CONTACT FORM SUCCESS TOAST
//===========================
document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    if(urlParams.get('success')==='true'){
        const toast = document.getElementById('successToast');
        if(toast){
            setTimeout(()=>{
                toast.classList.add('show');
            },4500);
            window.history.replaceState({},document.title, window.location.pathname);
        }
    }
});
//===Interactive Star Rating===//
document.addEventListener('DOMContentLoaded', () => {
    const stars = document.querySelectorAll('.stars-interactive i');
    const ratingInput = document.getElementById('selected-rating');

    if(stars.length > 0 && ratingInput){
        stars.forEach((star, index) => {
            star.addEventListener('click',function(){
                const value = this.getAttribute('data-value');

                ratingInput.value = value;
                stars.forEach(s => {
                    if(s.getAttribute('data-value') <= value){
                        s.classList.add('active');
                    }else{
                        s.classList.remove('active');
                        s.style.color = `2a2a2a`;
                    }
                });
            });
        });
    }
});
   
//=======
//COLLAPSIBLE BnB GALLERY 
// =========
function toggleGallery(button){
    button.classList.toggle('active');
    const wrapper = button.nextElementSibling;
    wrapper.classList.toggle('open');
}

// =========================================
// SCROLL FADE-IN ANIMATIONS
// =========================================
document.addEventListener('DOMContentLoaded',() => {
    const elementsToAnimate = document.querySelectorAll(
        '.category-card, .promo-banner, .business-ad-banner, .testimonial-card, .add-review-container, .cyber-card, .bnb-card,.site-footer,.about-card,.contact-card'
    );

    // 2. Add the base 'fade-in-section' class to them
    elementsToAnimate.forEach(el => {
        el.classList.add('fade-in-section');
    });

    // 3. Set up the Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Triggers when 15% of the card is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }else{
                entry.target.classList.remove('is-visible')
            }
        });
    }, observerOptions);

    // 4. Tell the observer to watch the elements
    elementsToAnimate.forEach(el => {
        observer.observe(el);
    });
});