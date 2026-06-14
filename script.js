function navigateTo(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  const target = document.getElementById('page-' + pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'instant' });
    triggerReveal();
  }

  document.querySelectorAll('[data-page]').forEach(el => {
    el.classList.toggle('active', el.dataset.page === pageId);
  });

  closeMobileMenu();
}

document.querySelectorAll('[data-page]').forEach(el => {
  el.addEventListener('click', function (e) {
    e.preventDefault();
    navigateTo(this.dataset.page);
  });
});

/* ─── NAVBAR SCROLL EFFECT ───────────────────────────────── */

const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

/* ─── HAMBURGER / MOBILE NAV ─────────────────────────────── */

const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

function closeMobileMenu() {
  hamburger.classList.remove('open');
  mobileNav.classList.remove('open');
}

hamburger.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
});

/* ─── SCROLL-REVEAL ──────────────────────────────────────── */

function triggerReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => {
    el.classList.remove('visible');
    observer.observe(el);
  });
}

triggerReveal();

/* ─── CONTACT FORM ───────────────────────────────────────── */

const form         = document.getElementById('contactForm');
const nameInput    = document.getElementById('name');
const emailInput   = document.getElementById('email');
const messageInput = document.getElementById('message');
const submitBtn    = document.getElementById('submitBtn');
const submitText   = document.getElementById('submitText');
const formSuccess  = document.getElementById('formSuccess');

function validate() {
  let valid = true;

  if (nameInput.value.trim().length < 2) {
    document.getElementById('nameError').textContent = 'Name must be at least 2 characters.';
    nameInput.classList.add('error');
    valid = false;
  } else {
    document.getElementById('nameError').textContent = '';
    nameInput.classList.remove('error');
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
    document.getElementById('emailError').textContent = 'Please enter a valid email address.';
    emailInput.classList.add('error');
    valid = false;
  } else {
    document.getElementById('emailError').textContent = '';
    emailInput.classList.remove('error');
  }

  if (messageInput.value.trim().length < 10) {
    document.getElementById('messageError').textContent = 'Message must be at least 10 characters.';
    messageInput.classList.add('error');
    valid = false;
  } else {
    document.getElementById('messageError').textContent = '';
    messageInput.classList.remove('error');
  }

  return valid;
}

[nameInput, emailInput, messageInput].forEach(input => {
  input.addEventListener('input', () => {
    input.classList.remove('error');
    const err = document.getElementById(input.id + 'Error');
    if (err) err.textContent = '';
  });
});

form.addEventListener('submit', function (e) {
  e.preventDefault();
  if (!validate()) return;

  submitBtn.disabled = true;
  submitText.textContent = 'Sending...';
  submitBtn.style.opacity = '0.7';

  // Swap this timeout for a real fetch() call to your backend
  setTimeout(() => {
    submitBtn.disabled = false;
    submitText.textContent = 'Send Message';
    submitBtn.style.opacity = '';
    form.reset();
    formSuccess.classList.add('visible');
    setTimeout(() => formSuccess.classList.remove('visible'), 5000);
  }, 1500);
});