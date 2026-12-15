// Mobile navigation toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('nav');
if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });
}

// Lodging category filters
const filterBtns = document.querySelectorAll('.filter-btn');
const lodgingCards = document.querySelectorAll('[data-category]');
if (filterBtns.length > 0) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      lodgingCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// Interactive Booking Modal
const modalOverlay = document.getElementById('bookingModal');
const modalTitle = document.getElementById('modalItemTitle');
const bookingForm = document.getElementById('bookingForm');
const confirmationMsg = document.getElementById('confirmationMsg');
const closeModalBtn = document.getElementById('closeModalBtn');

document.querySelectorAll('[data-book]').forEach(btn => {
  btn.addEventListener('click', () => {
    if (!modalOverlay) return;
    modalTitle.textContent = btn.dataset.book;
    confirmationMsg.style.display = 'none';
    bookingForm.style.display = 'block';
    bookingForm.reset();
    modalOverlay.classList.add('open');
  });
});

if (closeModalBtn) {
  closeModalBtn.addEventListener('click', () => {
    modalOverlay.classList.remove('open');
  });
}

if (modalOverlay) {
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove('open');
    }
  });
}

if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    bookingForm.style.display = 'none';
    confirmationMsg.style.display = 'block';
  });
}
