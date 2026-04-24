// NAVBAR
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 300);
});

// ACTIVE NAV LINK
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle(
      'active-link',
      link.getAttribute('href') === '#' + current
    );
  });
});

// REVEAL ON SCROLL
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), index * 100);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// SKILL BARS
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.about-skills').forEach(el => skillObserver.observe(el));

// CONTACT FORM
function handleSubmit() {
  const name    = document.getElementById('fname').value.trim();
  const email   = document.getElementById('femail').value.trim();
  const message = document.getElementById('fmessage').value.trim();

  if (!name || !email || !message) {
    alert('Please fill in all required fields.');
    return;
  }

  const btn = document.getElementById('submitBtn');
  btn.innerHTML = '<i class="fa-solid fa-check me-2"></i>Message Sent!';
  btn.classList.add('sent');
  btn.disabled = true;

  // Reset after 3 seconds
  setTimeout(() => {
    btn.innerHTML = '<i class="fa-solid fa-paper-plane me-2"></i>Send Message';
    btn.classList.remove('sent');
    btn.disabled = false;

    document.getElementById('fname').value    = '';
    document.getElementById('femail').value   = '';
    document.getElementById('fsubject').value = '';
    document.getElementById('fmessage').value = '';
  }, 3000);
}