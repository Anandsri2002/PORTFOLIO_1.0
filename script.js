// Theme toggle
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);
themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  themeToggle.textContent = next === 'dark' ? '☀️' : '🌙';
});

// Command Palette
const cmdPalette = document.getElementById('cmd-palette');
const cmdInput = document.getElementById('cmd-input');
const cmdList = document.getElementById('cmd-list');
const cmdItems = Array.from(cmdList.children);

function openCmd() {
  cmdPalette.classList.add('active');
  cmdInput.focus();
  cmdInput.value = '';
  filterCmd('');
}

function closeCmd() {
  cmdPalette.classList.remove('active');
}

function filterCmd(query) {
  cmdItems.forEach(item => {
    const text = item.textContent.toLowerCase();
    item.style.display = text.includes(query.toLowerCase()) ? 'block' : 'none';
  });
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    openCmd();
  }
  if (e.key === 'Escape') {
    closeCmd();
  }
});

// Click outside to close
cmdPalette.addEventListener('click', (e) => {
  if (e.target.classList.contains('cmd-backdrop')) {
    closeCmd();
  }
});

// Search in palette
cmdInput.addEventListener('input', (e) => {
  filterCmd(e.target.value);
});

// Click item
cmdList.addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    const href = e.target.getAttribute('data-href');
    if (href) {
      if (href.startsWith('#')) {
        document.querySelector(href)?.scrollIntoView();
      } else {
        window.open(href, '_blank');
      }
    }
    closeCmd();
  }
});

// Mobile menu - basic toggle
const menuBtn = document.getElementById('menu-btn');
menuBtn?.addEventListener('click', () => {
  const navLinks = document.querySelector('.nav-links');
  const isOpen = navLinks.style.display === 'flex';
  navLinks.style.display = isOpen ? 'none' : 'flex';
  navLinks.style.position = 'absolute';
  navLinks.style.top = '100%';
  navLinks.style.left = '0';
  navLinks.style.right = '0';
  navLinks.style.background = 'var(--bg)';
  navLinks.style.flexDirection = 'column';
  navLinks.style.padding = '1rem';
  navLinks.style.borderBottom = '1px solid var(--border)';
});






// Certificate Slider with Arrows
con// Certificate Slider - Manual + Lightbox
window.addEventListener('load', () => {
  const certTrack = document.getElementById('certTrack');
  const certPrev = document.getElementById('certPrev');
  const certNext = document.getElementById('certNext');
  const certLightbox = document.getElementById('certLightbox');
  const certLightboxImage = document.getElementById('certLightboxImage');
  const certLightboxClose = document.getElementById('certLightboxClose');

  if (!certTrack) {
    console.error('Certificate track not found');
    return;
  }

  // Arrows
  const scrollAmount = 344;

  function updateArrows() {
    const maxScroll = certTrack.scrollWidth - certTrack.clientWidth;
    certPrev.disabled = certTrack.scrollLeft <= 10;
    certNext.disabled = certTrack.scrollLeft >= maxScroll - 10;
  }

  certPrev.addEventListener('click', () => {
    certTrack.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });

  certNext.addEventListener('click', () => {
    certTrack.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });

  certTrack.addEventListener('scroll', updateArrows);
  updateArrows();

  // Lightbox - Direct click on each card
  const certImages = document.querySelectorAll('.cert-image-normal');
  console.log('Found certificate images:', certImages.length); // Debug log
  
  certImages.forEach((imgDiv, index) => {
    imgDiv.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      const fullSrc = this.getAttribute('data-full');
      console.log('Clicked certificate:', fullSrc); // Debug log
      
      if (fullSrc && certLightbox && certLightboxImage) {
        certLightboxImage.src = fullSrc;
        certLightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      } else {
        console.error('Lightbox elements missing or data-full empty');
      }
    });
  });

  function closeLightbox() {
    certLightbox.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => {
      certLightboxImage.src = '';
    }, 300);
  }

  if (certLightboxClose) {
    certLightboxClose.addEventListener('click', closeLightbox);
  }
  
  if (certLightbox) {
    certLightbox.querySelector('.cert-lightbox-backdrop').addEventListener('click', closeLightbox);
  }
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && certLightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
});