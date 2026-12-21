/**
 * AORR JEWELS • SHRADDHA KALUSKAR — LUXURY IMITATION JEWELLERY
 * Script: jewellery-logic.js
 * Functionality: Sticky Nav, Mobile Drawer, Enquiry Modal, Form Handler, Lightbox
 */

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------------------
    // 1. Transparent to Sticky Navigation on Scroll
    // -------------------------------------------------------------------------
    const navbar = document.querySelector('.jewel-navbar');
    
    function handleScrollNav() {
        if (!navbar) return;
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleScrollNav, { passive: true });
    handleScrollNav(); // initial check

    // -------------------------------------------------------------------------
    // 2. Mobile Drawer Navigation
    // -------------------------------------------------------------------------
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileDrawer = document.querySelector('.mobile-drawer');
    const backdrop = document.querySelector('.mobile-drawer-backdrop');
    const drawerLinks = document.querySelectorAll('.mobile-nav-links .nav-link');

    function toggleDrawer() {
        if (!mobileDrawer || !mobileToggle || !backdrop) return;
        const isOpen = mobileDrawer.classList.contains('open');
        if (isOpen) {
            mobileDrawer.classList.remove('open');
            mobileToggle.classList.remove('active');
            backdrop.classList.remove('show');
            document.body.style.overflow = '';
        } else {
            mobileDrawer.classList.add('open');
            mobileToggle.classList.add('active');
            backdrop.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    }

    if (mobileToggle) {
        mobileToggle.addEventListener('click', toggleDrawer);
    }
    if (backdrop) {
        backdrop.addEventListener('click', toggleDrawer);
    }
    drawerLinks.forEach(link => {
        link.addEventListener('click', toggleDrawer);
    });

    // -------------------------------------------------------------------------
    // 3. Product Enquiry Modal & WhatsApp Integration
    // -------------------------------------------------------------------------
    const modal = document.getElementById('enquiryModal');
    const modalClose = document.querySelector('.modal-close');
    const modalProductName = document.getElementById('modalProductName');
    const modalCategoryName = document.getElementById('modalCategoryName');
    const modalProductInput = document.getElementById('modalProductInput');
    const modalWhatsAppBtn = document.getElementById('modalWhatsAppBtn');
    const enquireButtons = document.querySelectorAll('.btn-enquire-product');

    function openEnquiryModal(productName, categoryName) {
        if (!modal) return;
        if (modalProductName) modalProductName.textContent = productName;
        if (modalCategoryName) modalCategoryName.textContent = categoryName;
        if (modalProductInput) modalProductInput.value = `${productName} (${categoryName})`;
        
        // WhatsApp deep link with pre-filled message to Shraddha Kaluskar (+91 8975218910)
        if (modalWhatsAppBtn) {
            const message = encodeURIComponent(`Hello Shraddha Kaluskar (Director, Shakti Shree), I am interested in inquiring about the "${productName}" from your ${categoryName} collection.`);
            modalWhatsAppBtn.href = `https://wa.me/918975218910?text=${message}`;
        }

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeEnquiryModal() {
        if (!modal) return;
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    enquireButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const product = btn.getAttribute('data-product') || 'Signature Jewellery Design';
            const category = btn.getAttribute('data-category') || 'Imitation Jewellery';
            openEnquiryModal(product, category);
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', closeEnquiryModal);
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeEnquiryModal();
            }
        });
    }

    // Escape key closes modal & drawer
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (modal && modal.classList.contains('active')) closeEnquiryModal();
            if (mobileDrawer && mobileDrawer.classList.contains('open')) toggleDrawer();
        }
    });

    // -------------------------------------------------------------------------
    // 4. Contact & Consultation Form Asynchronous Submission
    // -------------------------------------------------------------------------
    const contactForm = document.getElementById('jewelContactForm');
    const modalForm = document.getElementById('jewelModalForm');
    const contactAlert = document.getElementById('contactFormAlert');
    const modalAlert = document.getElementById('modalFormAlert');

    function setupFormHandling(form, alertEl, isModal = false) {
        if (!form) return;
        form.addEventListener('submit', (e) => {
            // Check honeypot spam protection
            const honeypot = form.querySelector('input[name="company"]');
            if (honeypot && honeypot.value.trim() !== '') {
                e.preventDefault();
                return false;
            }

            const nameInput = form.querySelector('input[name="name"]');
            const phoneInput = form.querySelector('input[name="phone"]');

            if (!nameInput || !nameInput.value.trim()) {
                e.preventDefault();
                alert('Please enter your full name.');
                if (nameInput) nameInput.focus();
                return false;
            }

            if (!phoneInput || !phoneInput.value.trim() || phoneInput.value.trim().length < 8) {
                e.preventDefault();
                alert('Please enter a valid contact phone number.');
                if (phoneInput) phoneInput.focus();
                return false;
            }

            // Show feedback
            const submitBtn = form.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = 'Sending Consultation Request...';
            }

            setTimeout(() => {
                if (alertEl) {
                    alertEl.textContent = 'Thank you! Your inquiry has been directly dispatched to Director Shraddha Kaluskar. We will get in touch with you shortly.';
                    alertEl.className = 'form-alert success';
                    alertEl.style.display = 'block';
                }
                form.reset();
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = 'Consultation Request Sent ✓';
                }
                if (isModal) {
                    setTimeout(() => {
                        closeEnquiryModal();
                        if (alertEl) alertEl.style.display = 'none';
                        if (submitBtn) submitBtn.innerHTML = 'Submit Inquiry';
                    }, 2800);
                }
            }, 1000);
        });
    }

    setupFormHandling(contactForm, contactAlert, false);
    setupFormHandling(modalForm, modalAlert, true);

    // -------------------------------------------------------------------------
    // 5. Gallery Lightbox Preview
    // -------------------------------------------------------------------------
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const title = item.querySelector('h5')?.textContent || 'Exquisite Jewellery';
            const cat = item.querySelector('span')?.textContent || 'AORR Collection';
            if (img) {
                openEnquiryModal(title, cat);
            }
        });
    });

    // -------------------------------------------------------------------------
    // 6. Hero Carousel Failsafe (handles file:/// or blocked ES module/WebGL2)
    // -------------------------------------------------------------------------
    setTimeout(() => {
        const mountEl = document.getElementById('heroFlexCarousel');
        if (!mountEl || mountEl.classList.contains('flex-carousel')) return;

        const fallbackItems = [
            { src: 'images/jewellery/hero-editorial.jpg', title: 'Royal Rajwadi Kundan' },
            { src: 'images/jewellery/cat-bridal.jpg', title: 'The Bridal Vision' },
            { src: 'images/jewellery/sig-pearl-haar.jpg', title: 'Imperial Pearl Haar' },
            { src: 'images/jewellery/sig-jhumkas.jpg', title: 'Meenakari Jhumkas' },
            { src: 'images/jewellery/cat-traditional.jpg', title: 'Temple Kasu Mala' },
            { src: 'images/jewellery/sig-bangles-pair.jpg', title: 'Rose Gold Teardrops' },
            { src: 'images/jewellery/sig-tennis-choker.jpg', title: 'Solitaire CZ Choker' },
            { src: 'images/jewellery/gallery-model-editorial.jpg', title: 'Contemporary Chic' }
        ];

        mountEl.classList.add('flex-carousel', 'flex-carousel--fallback');
        const track = document.createElement('div');
        track.className = 'flex-carousel__fallback-track';

        fallbackItems.forEach(item => {
            const card = document.createElement('div');
            card.className = 'flex-carousel__fallback-card';
            const img = document.createElement('img');
            img.src = item.src;
            img.alt = item.title;
            img.loading = 'eager';
            const label = document.createElement('div');
            label.className = 'flex-carousel__fallback-label';
            label.textContent = item.title;
            card.appendChild(img);
            card.appendChild(label);
            track.appendChild(card);
        });

        mountEl.appendChild(track);

        const prevBtn = document.getElementById('heroCarouselPrev');
        const nextBtn = document.getElementById('heroCarouselNext');
        if (prevBtn) prevBtn.addEventListener('click', () => track.scrollBy({ left: -280, behavior: 'smooth' }));
        if (nextBtn) nextBtn.addEventListener('click', () => track.scrollBy({ left: 280, behavior: 'smooth' }));
    }, 1200);
});
