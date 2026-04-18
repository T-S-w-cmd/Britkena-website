const testimonials = document.querySelectorAll('.testimonial');
let currentTestimonial = 0;

function rotateTestimonials() {
  testimonials[currentTestimonial].classList.remove('active');
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  testimonials[currentTestimonial].classList.add('active');
}

if (testimonials.length > 1) {
  setInterval(rotateTestimonials, 6000);
}

const mobileToggle = document.querySelector('.mobile-toggle');
const navDrawer = document.querySelector('.nav-drawer');

if (mobileToggle && navDrawer) {
  mobileToggle.addEventListener('click', () => {
    const isOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
    mobileToggle.setAttribute('aria-expanded', String(!isOpen));
    navDrawer.classList.toggle('open');
    navDrawer.setAttribute('aria-hidden', String(isOpen));
  });

  navDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileToggle.setAttribute('aria-expanded', 'false');
      navDrawer.classList.remove('open');
      navDrawer.setAttribute('aria-hidden', 'true');
    });
  });
}

function submitForm(event) {
  event.preventDefault();
  const form = event.target;
  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.textContent = 'Sending...';
  submitButton.disabled = true;

  setTimeout(() => {
    submitButton.textContent = 'Send Request';
    submitButton.disabled = false;
    form.reset();
    alert('Thank you! Your request has been received. We will contact you shortly.');
  }, 900);
}
