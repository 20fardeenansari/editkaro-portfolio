const portfolioData = [
    {
        id: 1,
        title: "Short-form Brand Reel",
        category: "short",
        image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        videoId: ""
    },
    {
        id: 2,
        title: "Long-form Podcast Edit",
        category: "long",
        image: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        videoId: ""
    },
    {
        id: 3,
        title: "Gaming Montage",
        category: "gaming",
        image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        videoId: ""
    },
    {
        id: 4,
        title: "Football Highlight Edit",
        category: "football",
        image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        videoId: ""
    },
    {
        id: 5,
        title: "eCommerce Product Ad",
        category: "ecommerce",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        videoId: ""
    },
    {
        id: 6,
        title: "Documentary Story Cut",
        category: "documentary",
        image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        videoId: ""
    },
    {
        id: 7,
        title: "Color Grading Showcase",
        category: "color",
        image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        videoId: ""
    },
    {
        id: 8,
        title: "Anime AMV Edit",
        category: "anime",
        image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        videoId: ""
    },
    {
        id: 9,
        title: "Commercial Ad Campaign",
        category: "ads",
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        videoId: ""
    }
];

// Elements
const portfolioGrid = document.getElementById("portfolio-grid");
const filterBtns = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("video-modal");
const modalOverlay = document.getElementById("modal-overlay");
const closeModalBtn = document.getElementById("close-modal");
const videoContainer = document.getElementById("video-container");
const navbar = document.getElementById("navbar");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const navLinks = document.getElementById("nav-links");
const contactForm = document.querySelector(".contact-form");

// Init
document.addEventListener("DOMContentLoaded", () => {
    renderPortfolio("all");
    initScrollAnimations();
    initNavbarScroll();
    initFilters();
    initModalEvents();
    initMobileMenu();
    initContactForm();
});

// Render Portfolio
function renderPortfolio(filter = "all") {
    if (!portfolioGrid) return;

    portfolioGrid.innerHTML = "";

    const filteredData =
        filter === "all"
            ? portfolioData
            : portfolioData.filter((item) => item.category === filter);

    filteredData.forEach((item, index) => {
        const card = document.createElement("div");
        card.className = "portfolio-item glass-card animate-on-scroll";
        card.style.transitionDelay = `${index * 0.08}s`;

        card.innerHTML = `
      <img src="${item.image}" alt="${item.title}" loading="lazy">
      <div class="portfolio-overlay">
        <div class="item-category">${getCategoryLabel(item.category)}</div>
        <div class="item-title">${item.title}</div>
      </div>
      <div class="play-btn" aria-label="Play video">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M8 5v14l11-7z"></path>
        </svg>
      </div>
    `;

        card.addEventListener("click", () => openModal(item.videoId));
        portfolioGrid.appendChild(card);
    });

    initScrollAnimations();
}

// Category Label
function getCategoryLabel(category) {
    const labels = {
        all: "All",
        short: "Short-form",
        long: "Long-form",
        gaming: "Gaming",
        football: "Football",
        ecommerce: "eCommerce",
        documentary: "Documentary",
        color: "Color Grading",
        anime: "Anime",
        ads: "Ads"
    };

    return labels[category] || category;
}

// Filters
function initFilters() {
    if (!filterBtns.length) return;

    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const selectedFilter = btn.dataset.filter;
            renderPortfolio(selectedFilter);
        });
    });
}

// Modal
function openModal(videoId) {
    if (!videoId || videoId.trim() === "") {
        showComingSoonMessage();
        return;
    }

    if (!modal || !videoContainer) return;

    videoContainer.innerHTML = `
    <iframe
      src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1"
      title="Portfolio Video"
      allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
      allowfullscreen>
    </iframe>
  `;

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}
function showComingSoonMessage() {
    if (!modal || !videoContainer) return;

    videoContainer.innerHTML = `
    <div class="coming-soon-box">
      <div class="coming-soon-icon">▶</div>
      <h3>Video Preview Coming Soon</h3>
      <p>This portfolio item does not have a live video link yet.</p>
    </div>
  `;

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}
function closeVideoModal() {
    if (!modal || !videoContainer) return;

    modal.classList.remove("active");
    document.body.style.overflow = "";

    setTimeout(() => {
        videoContainer.innerHTML = "";
    }, 300);
}

function initModalEvents() {
    if (closeModalBtn) {
        closeModalBtn.addEventListener("click", closeVideoModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener("click", closeVideoModal);
    }

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal && modal.classList.contains("active")) {
            closeVideoModal();
        }
    });
}

// Navbar Scroll
function initNavbarScroll() {
    if (!navbar) return;

    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
}

// Mobile Menu
function initMobileMenu() {
    if (!mobileMenuBtn || !navLinks) return;

    mobileMenuBtn.addEventListener("click", () => {
        mobileMenuBtn.classList.toggle("active");
        navLinks.classList.toggle("active");
    });

    const navAnchors = navLinks.querySelectorAll("a");
    navAnchors.forEach((link) => {
        link.addEventListener("click", () => {
            mobileMenuBtn.classList.remove("active");
            navLinks.classList.remove("active");
        });
    });
}

// Scroll Animations
function initScrollAnimations() {
    const animateElements = document.querySelectorAll(".animate-on-scroll");

    if (!animateElements.length) return;

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    obs.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    animateElements.forEach((el) => {
        if (!el.classList.contains("visible")) {
            observer.observe(el);
        }
    });
}

// Contact Form
function initContactForm() {
    if (!contactForm) return;

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const submitBtn = contactForm.querySelector("button[type='submit']");
        if (!submitBtn) return;

        const originalText = submitBtn.textContent;

        submitBtn.textContent = "Message Sent!";
        submitBtn.style.background = "#22c55e";

        contactForm.reset();

        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = "";
        }, 2500);
    });
}