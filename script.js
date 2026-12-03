/**
 * VANES WEDDING ORGANIZER - JAVASCRIPT LOGIC
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });

    // Close menu when clicking any nav item
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // 2. Sticky Header Shadow on Scroll
  const mainHeader = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      mainHeader.classList.add('shadow-md');
    } else {
      mainHeader.classList.remove('shadow-md');
    }
  });

  // 3. Category Filter Tabs for Packages
  const filterTabs = document.querySelectorAll('.filter-tab');
  const packageCards = document.querySelectorAll('.package-card');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active from all tabs
      filterTabs.forEach(t => {
        t.classList.remove('active');
        t.classList.remove('bg-brand-maroon', 'text-white');
        t.classList.add('bg-white', 'text-brand-charcoal');
      });

      // Add active to current tab
      tab.classList.add('active', 'bg-brand-maroon', 'text-white');
      tab.classList.remove('bg-white', 'text-brand-charcoal');

      const category = tab.getAttribute('data-category');

      packageCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
          card.style.display = 'block';
          card.classList.add('animate-fadeIn');
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 4. ScrollSpy: Highlight active navigation links based on scroll position
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.pageYOffset + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('text-brand-maroon', 'font-semibold');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('text-brand-maroon', 'font-semibold');
      }
    });
  });
});

/**
 * Switch Image in Package Card
 */
function changePkgImage(targetImgId, newSrc) {
  const targetImg = document.getElementById(targetImgId);
  if (targetImg) {
    targetImg.style.opacity = '0.5';
    setTimeout(() => {
      targetImg.src = newSrc;
      targetImg.style.opacity = '1';
    }, 150);
  }
}

/**
 * Open Booking Modal
 */
function openBookingModal(pkgName, pkgPrice) {
  const modal = document.getElementById('booking-modal');
  const modalTitle = document.getElementById('modal-pkg-name');
  const modalPrice = document.getElementById('modal-pkg-price');

  if (modal && modalTitle && modalPrice) {
    modalTitle.textContent = pkgName;
    modalPrice.textContent = pkgPrice;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }
}

/**
 * Close Booking Modal
 */
function closeBookingModal() {
  const modal = document.getElementById('booking-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = 'auto';
  }
}

// Close modal when clicking outside of modal box
window.addEventListener('click', (e) => {
  const modal = document.getElementById('booking-modal');
  if (e.target === modal) {
    closeBookingModal();
  }
});

/**
 * Handle Modal Form Submit to WhatsApp
 */
function handleModalSubmit(event) {
  event.preventDefault();

  const pkgName = document.getElementById('modal-pkg-name').textContent;
  const pkgPrice = document.getElementById('modal-pkg-price').textContent;
  const name = document.getElementById('modal-input-name').value;
  const phone = document.getElementById('modal-input-phone').value;
  const venue = document.getElementById('modal-input-venue').value;

  const message = `Halo Vanes Wedding Organizer,\n\nSaya ingin konsultasi lebih lanjut mengenai:\n📌 *Paket:* ${pkgName} (${pkgPrice})\n👤 *Nama Pengantin:* ${name}\n📱 *No. WA:* ${phone}\n📍 *Rencana Acara:* ${venue || 'Belum Ditentukan'}\n\nMohon info ketersediaan tanggal dan jadwal konsultasi. Terima kasih!`;

  const waUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
  window.open(waUrl, '_blank');
  closeBookingModal();
}

/**
 * Handle CTA Section Form Submit to WhatsApp
 */
function handleCtaSubmit(event) {
  event.preventDefault();

  const name = document.getElementById('cta-name').value;
  const phone = document.getElementById('cta-phone').value;
  const date = document.getElementById('cta-date').value;
  const guests = document.getElementById('cta-guests').value;

  const message = `Halo Vanes Wedding Organizer,\n\nSaya ingin konsultasi gratis untuk pernikahan kami:\n👤 *Nama:* ${name}\n📱 *WhatsApp:* ${phone}\n📅 *Rencana Tanggal:* ${date || 'Menyusul'}\n👥 *Estimasi Tamu:* ${guests}\n\nMohon informasi penawaran dan jadwal konsultasi. Terima kasih!`;

  const waUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`;
  window.open(waUrl, '_blank');
}
