document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       1. Sticky Header Functionality
       ========================================= */
    const stickyHeader = document.getElementById('sticky-header');

    window.addEventListener('scroll', () => {
        // Toggle the visible class after scrolling 50px
        if (window.scrollY > 50) {
            stickyHeader.classList.add('visible');
        } else {
            stickyHeader.classList.remove('visible');
        }
    });

    /* =========================================
       2. Image Carousel with E-Commerce Zoom
       ========================================= */
    const mainImageContainer = document.getElementById('main-image-container');
    const mainImage = document.getElementById('main-image');
    const zoomLens = document.getElementById('zoom-lens');
    const zoomResult = document.getElementById('zoom-result');

    const thumbnails = document.querySelectorAll('.thumbnail');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    let currentIndex = 0;

    // Extract image URLs from thumbnails
    const images = Array.from(thumbnails).map(thumb => thumb.getAttribute('data-src'));

    // Function to switch images
    const updateImage = (index) => {
        if (index < 0) index = images.length - 1;
        if (index >= images.length) index = 0;
        currentIndex = index;

        const newSrc = images[currentIndex];

        // Smooth transition trick (optional but nice)
        mainImage.style.opacity = 0.5;
        setTimeout(() => {
            mainImage.src = newSrc;
            mainImage.style.opacity = 1;
        }, 150);

        // Pre-load the background for the zoom
        zoomResult.style.backgroundImage = `url('${newSrc}')`;

        // Update thumbnail borders
        thumbnails.forEach((thumb, i) => {
            thumb.classList.toggle('active', i === currentIndex);
        });
    };

    // Click events for thumbnails
    thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', () => updateImage(index));
    });

    // Click events for arrows
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => updateImage(currentIndex - 1));
        nextBtn.addEventListener('click', () => updateImage(currentIndex + 1));
    }

    /* =========================================
       3. Zoom Logic
       ========================================= */

    // Only run zoom if on desktop (controlled roughly by window width or CSS hiding)
    mainImageContainer.addEventListener('mouseenter', () => {
        zoomResult.style.backgroundImage = `url('${mainImage.src}')`;
    });

    mainImageContainer.addEventListener('mousemove', (e) => {
        // Don't calculate if hidden via CSS media query
        if (window.getComputedStyle(zoomResult).display === 'none') return;

        const { left, top, width, height } = mainImage.getBoundingClientRect();

        // Mouse coordinates relative to the image
        let x = e.clientX - left;
        let y = e.clientY - top;

        const lensWidth = zoomLens.offsetWidth;
        const lensHeight = zoomLens.offsetHeight;

        // Center the lens on the mouse
        let lensX = x - (lensWidth / 2);
        let lensY = y - (lensHeight / 2);

        // Boundary checks to keep lens inside image
        if (lensX < 0) lensX = 0;
        if (lensY < 0) lensY = 0;
        if (lensX > width - lensWidth) lensX = width - lensWidth;
        if (lensY > height - lensHeight) lensY = height - lensHeight;

        // Move the lens
        zoomLens.style.left = `${lensX}px`;
        zoomLens.style.top = `${lensY}px`;

        // Calculate the zoom factor
        // The background image in zoomResult should be sized relative to the lens ratio
        const cx = zoomResult.offsetWidth / lensWidth;
        const cy = zoomResult.offsetHeight / lensHeight;

        zoomResult.style.backgroundSize = `${width * cx}px ${height * cy}px`;
        zoomResult.style.backgroundPosition = `-${lensX * cx}px -${lensY * cy}px`;
    });

    /* =========================================
       FAQ Accordion Logic
       ========================================= */
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');

        questionBtn.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all items
            faqItems.forEach(faq => {
                faq.classList.remove('active');
                // Change icon back to down-arrow
                const svg = faq.querySelector('svg');
                svg.innerHTML = '<polyline points="6 9 12 15 18 9"></polyline>';
            });

            // If the clicked item wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
                // Change icon to up-arrow
                const svg = item.querySelector('svg');
                svg.innerHTML = '<polyline points="18 15 12 9 6 15"></polyline>';
            }
        });
    });


    /* =========================================
       Applications Carousel Nav Logic
       ========================================= */
    const appCarousel = document.getElementById('app-carousel');
    const appPrev = document.getElementById('app-prev');
    const appNext = document.getElementById('app-next');

    if (appCarousel && appPrev && appNext) {
        // Scroll amount corresponds roughly to one card width + gap
        const scrollAmount = 360; 

        appNext.addEventListener('click', () => {
            appCarousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });

        appPrev.addEventListener('click', () => {
            appCarousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
    }

    /* =========================================
       Manufacturing Process Tabs Logic
       ========================================= */
    const processTabs = document.querySelectorAll('.process-tab');
    const processPanes = document.querySelectorAll('.process-pane');

    processTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // 1. Remove active class from all tabs
            processTabs.forEach(t => t.classList.remove('active'));
            // 2. Add active class to clicked tab
            tab.classList.add('active');

            // 3. Hide all panes
            processPanes.forEach(pane => pane.classList.remove('active'));
            
            // 4. Show the target pane
            const targetId = tab.getAttribute('data-target');
            const targetPane = document.getElementById(targetId);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });

    /* =========================================
       7. Modal Logic (Download & Quote)
       ========================================= */
    const downloadModal = document.getElementById('download-modal');
    const quoteModal = document.getElementById('quote-modal');
    
    // Event delegation for opening and closing modals
    document.body.addEventListener('click', (e) => {
        // Open Download Modal
        const downloadBtn = e.target.closest('.download-spec-btn');
        if (downloadBtn && downloadModal) {
            e.preventDefault();
            downloadModal.classList.add('active');
            return;
        }

        // Open Quote Modal
        const quoteBtn = e.target.closest('.primary-btn');
        if (quoteBtn && quoteBtn.textContent.includes('Quote') && quoteModal) {
            e.preventDefault();
            quoteModal.classList.add('active');
            return;
        }

        // Close Download Modal
        if (e.target.closest('#modal-close-btn') || e.target === downloadModal) {
            if (downloadModal) downloadModal.classList.remove('active');
            return;
        }

        // Close Quote Modal
        if (e.target.closest('#quote-modal-close-btn') || e.target === quoteModal) {
            if (quoteModal) quoteModal.classList.remove('active');
            return;
        }
    });

    // Form Submit (Download Modal)
    const downloadForm = document.getElementById('download-form');
    if (downloadForm && downloadModal) {
        downloadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            downloadModal.classList.remove('active');
            alert('Brochure sent to your email!');
        });
    }
    // Form Submit (Quote Modal)
    const quoteForm = document.getElementById('quote-form');
    if (quoteForm && quoteModal) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();
            quoteModal.classList.remove('active');
            alert('We will call you back shortly!');
        });
    }
});