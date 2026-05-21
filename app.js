// Rzzy Store - Main JS Functionality

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initCatalog();
  initModals();
});

// 1. Navigation & Header Effects
function initNavbar() {
  const header = document.getElementById('header');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Change header background on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    highlightNavLink();
  });

  // Mobile menu toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close mobile menu when nav link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      // Smooth scroll adjustment for fixed header
      e.preventDefault();
      const targetId = link.getAttribute('href');
      
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');

      if (targetId === '#') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          const headerOffset = 80;
          const elementPosition = targetSection.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Highlight navigation item on scroll
  function highlightNavLink() {
    let scrollPosition = window.scrollY + 100; // offset for triggers
    const sections = ['home', 'tentang', 'katalog', 'cara-beli', 'testimoni'];
    
    sections.forEach(id => {
      const section = document.getElementById(id);
      if (section) {
        const sectionTop = section.offsetTop - 90;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${id}` || (id === 'home' && link.getAttribute('href') === '#')) {
              link.classList.add('active');
            }
          });
        }
      }
    });
  }
}

// 2. Catalog Filtering & Search
let currentCategory = 'all';
let searchQuery = '';

function initCatalog() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const searchInput = document.getElementById('searchInput');

  // Tab switching
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-category');
      applyFilter();
    });
  });

  // Real-time Search input
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    applyFilter();
  });
}

// Unified Filter & Search Execution
function applyFilter() {
  const cards = document.querySelectorAll('.product-card');
  const noResults = document.getElementById('noResults');
  let visibleCount = 0;

  cards.forEach(card => {
    const category = card.getAttribute('data-category');
    const searchKeys = card.getAttribute('data-name');
    
    const categoryMatch = (currentCategory === 'all' || category === currentCategory);
    const searchMatch = (searchQuery === '' || searchKeys.includes(searchQuery));

    if (categoryMatch && searchMatch) {
      card.style.display = 'flex';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });

  // Display empty state if no products found
  if (visibleCount === 0) {
    noResults.style.display = 'block';
  } else {
    noResults.style.display = 'none';
  }
}

// 3. Modals (Order Form & Lightbox)
let activeOrder = {
  itemName: '',
  gameName: '',
  itemPrice: ''
};

function initModals() {
  // Close modals when clicking outside
  const orderModal = document.getElementById('orderModal');
  orderModal.addEventListener('click', (e) => {
    if (e.target === orderModal) {
      closeOrderModal();
    }
  });

  // Close order modal on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeOrderModal();
      closeLightbox();
    }
  });
}

// Open Order Checkout Form Modal
function openOrderModal(name, game, price) {
  activeOrder = { itemName: name, gameName: game, itemPrice: price };
  
  document.getElementById('modalItemName').textContent = name;
  document.getElementById('modalGameName').textContent = game;
  document.getElementById('modalItemPrice').textContent = price;
  document.getElementById('robloxUsername').value = '';
  
  const modal = document.getElementById('orderModal');
  modal.style.display = 'flex';
  setTimeout(() => {
    modal.classList.add('active');
  }, 10);
}

// Close Order Checkout Form Modal
function closeOrderModal() {
  const modal = document.getElementById('orderModal');
  modal.classList.remove('active');
  setTimeout(() => {
    modal.style.display = 'none';
  }, 300);
}

// WhatsApp Redirect Link Generator
function sendWhatsAppRedirect() {
  const usernameInput = document.getElementById('robloxUsername');
  const username = usernameInput.value.trim();

  if (!username) {
    usernameInput.focus();
    usernameInput.style.borderColor = 'var(--neon-red)';
    usernameInput.style.boxShadow = '0 0 10px rgba(239, 68, 68, 0.4)';
    showToast('Masukkan Username Roblox Anda dahulu!', true);
    return;
  }

  // Restore input border on success validation
  usernameInput.style.borderColor = '';
  usernameInput.style.boxShadow = '';

  const adminPhone = '6281234567890'; // Replace with owner's active WhatsApp number
  const message = `Halo Rzzy Store, saya ingin membeli ${activeOrder.itemName} seharga ${activeOrder.itemPrice} untuk game ${activeOrder.gameName}. Username Roblox saya: ${username}. Apakah stok ready?`;
  const waUrl = `https://wa.me/${adminPhone}?text=${encodeURIComponent(message)}`;

  window.open(waUrl, '_blank');
  closeOrderModal();
}

// 4. Testimonials Lightbox Fullscreen Viewer
function openLightbox(imgSrc) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  
  lightboxImg.src = imgSrc;
  lightbox.style.display = 'flex';
  setTimeout(() => {
    lightbox.classList.add('active');
  }, 10);
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  lightbox.classList.remove('active');
  setTimeout(() => {
    lightbox.style.display = 'none';
  }, 300);
}

// 5. Utility: Copy to Clipboard
function copyRobloxUsername() {
  const username = 'RzzyStoreAdmin';
  
  navigator.clipboard.writeText(username).then(() => {
    showToast('Username Roblox admin berhasil disalin!');
  }).catch(err => {
    console.error('Gagal menyalin text: ', err);
    // Fallback copy method
    const textarea = document.createElement('textarea');
    textarea.value = username;
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast('Username Roblox admin berhasil disalin!');
    } catch (e) {
      showToast('Gagal menyalin username.', true);
    }
    document.body.removeChild(textarea);
  });
}

// 6. Custom Toast Notification Alert
function showToast(message, isError = false) {
  const toast = document.getElementById('toastNotification');
  const toastText = document.getElementById('toastText');
  
  toastText.textContent = message;
  
  if (isError) {
    toast.style.borderColor = 'var(--neon-red)';
    toast.style.boxShadow = '0 5px 20px rgba(239, 68, 68, 0.4)';
    toast.querySelector('.toast-icon').style.color = 'var(--neon-red)';
    toast.querySelector('.toast-icon').innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;
  } else {
    toast.style.borderColor = 'var(--neon-green)';
    toast.style.boxShadow = '0 5px 20px var(--neon-green-glow)';
    toast.querySelector('.toast-icon').style.color = 'var(--neon-green)';
    toast.querySelector('.toast-icon').innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
  }
  
  toast.classList.add('active');
  
  setTimeout(() => {
    toast.classList.remove('active');
  }, 3000);
}
