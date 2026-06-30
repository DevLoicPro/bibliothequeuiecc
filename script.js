// Theme Toggle Logic
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Check for saved theme
if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    htmlElement.classList.add('dark');
} else {
    htmlElement.classList.remove('dark');
}

themeToggle.addEventListener('click', () => {
    if (htmlElement.classList.contains('dark')) {
        htmlElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    } else {
        htmlElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    }
});

// Mobile Menu Logic
const openMenu = document.getElementById('open-menu');
const closeMenu = document.getElementById('close-menu');
const mobileMenu = document.getElementById('mobile-menu');

if (openMenu && closeMenu && mobileMenu) {
    openMenu.addEventListener('click', () => {
        mobileMenu.classList.remove('translate-x-full');
    });

    closeMenu.addEventListener('click', () => {
        mobileMenu.classList.add('translate-x-full');
    });

    // Close on link click
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('translate-x-full');
        });
    });
}

// Slider Logic
const slider = document.getElementById('books-slider');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

if (slider && prevBtn && nextBtn) {
    const scrollAmount = 300;

    nextBtn.addEventListener('click', () => {
        slider.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });

    prevBtn.addEventListener('click', () => {
        slider.scrollBy({
            left: -scrollAmount,
            behavior: 'smooth'
        });
    });
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 20) {
        header.classList.add('shadow-lg', 'py-2');
        header.classList.remove('py-4');
    } else {
        header.classList.remove('shadow-lg', 'py-2');
        header.classList.add('py-4');
    }
});

// Search functionality placeholder
const searchForm = document.getElementById('search-form');
if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const query = e.target.querySelector('input').value;
        if (query.trim()) {
            alert('Recherche pour : ' + query + '\n(Fonctionnalité en cours de développement)');
        }
    });
}

// Back to Top Logic
const backToTopBtn = document.getElementById('back-to-top');
if (backToTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.remove('translate-y-24', 'opacity-0');
            backToTopBtn.classList.add('translate-y-0', 'opacity-100');
        } else {
            backToTopBtn.classList.add('translate-y-24', 'opacity-0');
            backToTopBtn.classList.remove('translate-y-0', 'opacity-100');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Book Modal Logic
const bookModal = document.getElementById('book-modal');
const modalOverlay = document.getElementById('modal-overlay');
const closeModal = document.getElementById('close-modal');
const bookCards = document.querySelectorAll('.book-card');

const modalImage = document.getElementById('modal-image');
const modalTitle = document.getElementById('modal-title');
const modalAuthor = document.getElementById('modal-author');
const modalYear = document.getElementById('modal-year');
const modalGenre = document.getElementById('modal-genre');
const modalDesc = document.getElementById('modal-desc');

function openBookModal(card) {
    const title = card.getAttribute('data-title');
    const author = card.getAttribute('data-author');
    const year = card.getAttribute('data-year');
    const genre = card.getAttribute('data-genre');
    const desc = card.getAttribute('data-desc');
    const imgSrc = card.querySelector('img').src;

    modalTitle.textContent = title;
    modalAuthor.textContent = author;
    modalYear.textContent = year;
    modalGenre.textContent = genre;
    modalDesc.textContent = desc;
    modalImage.src = imgSrc;

    bookModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Prevent scroll
}

function closeBookModal() {
    bookModal.classList.add('hidden');
    document.body.style.overflow = ''; // Restore scroll
}

bookCards.forEach(card => {
    card.addEventListener('click', () => openBookModal(card));
});

if (closeModal) closeModal.addEventListener('click', closeBookModal);
if (modalOverlay) modalOverlay.addEventListener('click', closeBookModal);

// Close on Escape
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeBookModal();
});

// Dashboard Tab Switching
function switchTab(tabName) {
    const sections = ['dashboard', 'loans', 'favorites', 'profile'];
    
    sections.forEach(sec => {
        const el = document.getElementById('section-' + sec);
        const mobileTab = document.getElementById('mobile-tab-' + sec);
        
        if (el) {
            if (sec === tabName) {
                el.classList.remove('hidden');
            } else {
                el.classList.add('hidden');
            }
        }

        // Update mobile bottom nav colors
        if (mobileTab) {
            if (sec === tabName) {
                mobileTab.classList.remove('text-slate-400');
                mobileTab.classList.add('text-uiecc-green');
            } else {
                mobileTab.classList.add('text-slate-400');
                mobileTab.classList.remove('text-uiecc-green');
            }
        }
    });

    // Close sidebar on mobile after switching
    const sidebar = document.getElementById('sidebar');
    if (sidebar && window.innerWidth < 1024) {
        sidebar.classList.add('-translate-x-full');
    }
}

// Sidebar Toggle
const toggleSidebarBtn = document.getElementById('toggle-sidebar');
const sideBar = document.getElementById('sidebar');

if (toggleSidebarBtn && sideBar) {
    toggleSidebarBtn.addEventListener('click', () => {
        sideBar.classList.toggle('-translate-x-full');
    });
}
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    // Add opacity-0 by default to let observer trigger animation
    if (!section.classList.contains('animate-fade-in')) {
        section.classList.add('opacity-0');
        observer.observe(section);
    }
});
