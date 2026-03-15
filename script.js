const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const header = document.querySelector('.header');


if (navToggle) {

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
    }
  });

}


navLinks.forEach(link => {

  link.addEventListener('click', (e) => {

    const href = link.getAttribute('href');

    if (href.startsWith('#')) {

      e.preventDefault();

      const target = document.querySelector(href);

      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }

    }

  });

});



const ctaButtons = document.querySelectorAll('.btn-primary');

ctaButtons.forEach(button => {

  button.addEventListener('click', (e) => {

    if (button.closest('.hero-content')) {

      e.preventDefault();

      const contactSection = document.getElementById('contact');

      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }

    }

  });

});


const ctaNavBtn = document.querySelector('.cta-nav');

if (ctaNavBtn) {

  ctaNavBtn.addEventListener('click', () => {

    const contactSection = document.getElementById('contact');

    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }

  });

}



window.addEventListener('scroll', () => {

  const scrolled = window.pageYOffset;
  const parallaxElements = document.querySelectorAll('[data-parallax]');

  parallaxElements.forEach(element => {

    const speed = element.getAttribute('data-parallax') || 0.5;
    element.style.transform = `translateY(${scrolled * speed}px)`;

  });

});



window.addEventListener('scroll', () => {

  if (!header) return;

  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

});



window.addEventListener('scroll', () => {

  let current = '';

  document.querySelectorAll('section').forEach(section => {

    const sectionTop = section.offsetTop;

    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }

  });

  navLinks.forEach(link => {

    link.classList.remove('active');

    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }

  });

});



const contactForm = document.getElementById('contactForm');

if (contactForm) {

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');

  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  const formSuccess = document.getElementById('formSuccess');


  function validateName(name) {
    if (!name.trim()) return 'Please enter your name';
    if (name.trim().length < 2) return 'Name must be at least 2 characters';
    return '';
  }

  function validateEmail(email) {

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) return 'Please enter your email address';
    if (!emailRegex.test(email)) return 'Please enter a valid email';

    return '';
  }

  function validateMessage(message) {

    if (!message.trim()) return 'Please enter your message';
    if (message.trim().length < 10) return 'Message must be at least 10 characters';

    return '';
  }


  nameInput.addEventListener('blur', () => {
    nameError.textContent = validateName(nameInput.value);
  });

  emailInput.addEventListener('blur', () => {
    emailError.textContent = validateEmail(emailInput.value);
  });

  messageInput.addEventListener('blur', () => {
    messageError.textContent = validateMessage(messageInput.value);
  });


  contactForm.addEventListener('submit', (e) => {

    e.preventDefault();

    const nameValidation = validateName(nameInput.value);
    const emailValidation = validateEmail(emailInput.value);
    const messageValidation = validateMessage(messageInput.value);

    nameError.textContent = nameValidation;
    emailError.textContent = emailValidation;
    messageError.textContent = messageValidation;

    if (!nameValidation && !emailValidation && !messageValidation) {

      formSuccess.textContent = '✓ Message sent successfully!';
      formSuccess.style.display = 'block';

      contactForm.reset();

      setTimeout(() => {
        formSuccess.style.display = 'none';
      }, 5000);

    }

  });

}


const cards = document.querySelectorAll('.program-card, .community-card, .highlight, .pipeline-step');

cards.forEach(card => {

  card.addEventListener('mousemove', (e) => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = `perspective(1000px) rotateX(0) rotateY(0)`;
  });

});



const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.style.opacity = '1';
      entry.target.style.animation = 'slideInUp 0.6s ease-out forwards';

      observer.unobserve(entry.target);

    }

  });

}, observerOptions);


document.querySelectorAll('.card-features, .about-content, .form-group')
.forEach(el => {
  el.style.opacity = '0';
  observer.observe(el);
});



const buttons = document.querySelectorAll('.btn, .cta-nav');

buttons.forEach(button => {

  button.addEventListener('click', (e) => {

    const ripple = document.createElement('span');

    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);

    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';

    ripple.className = 'ripple';

    button.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);

  });

});


const hero = document.querySelector('.hero');

if (hero) {

  document.addEventListener('mousemove', (e) => {

    const x = (e.clientX / window.innerWidth) * 20;
    const y = (e.clientY / window.innerHeight) * 20;

    hero.style.background =
      `linear-gradient(135deg,
      hsl(220,40%,${15 - y * 0.2}%),
      hsl(214,40%,${20 - x * 0.2}%),
      hsl(216,40%,${15 - y * 0.1}%))`;

  });

}
