const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const navLinks = [...document.querySelectorAll('.nav-link')];

menuToggle?.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach(link => link.addEventListener('click', () => {
  siteNav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

const sections = [...document.querySelectorAll('main section[id]')];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => observer.observe(section));

const tabButtons = [...document.querySelectorAll('.tab-button')];
const tabPanels = [...document.querySelectorAll('.tab-panel')];

tabButtons.forEach(button => {
  button.addEventListener('click', () => {
    const selected = button.dataset.tab;
    tabButtons.forEach(tab => {
      const active = tab === button;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    tabPanels.forEach(panel => {
      const active = panel.id === `tab-${selected}`;
      panel.classList.toggle('active', active);
      panel.hidden = !active;
    });
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

const form = document.getElementById('contact-form');
const formStatus = document.querySelector('.form-status');
form?.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const data = new FormData(form);
  const subject = encodeURIComponent(`Nytech consultation request — ${data.get('business')}`);
  const body = encodeURIComponent(
`Name: ${data.get('name')}
Business: ${data.get('business')}
Email: ${data.get('email')}
Phone: ${data.get('phone') || 'Not provided'}
Service: ${data.get('service')}
Budget: ${data.get('budget')}
Preferred meeting: ${data.get('meeting')}

Project details:
${data.get('message')}`
  );

  formStatus.textContent = 'Opening your email client…';
  window.location.href = `mailto:hello@nytechllc.com?subject=${subject}&body=${body}`;
});

document.getElementById('year').textContent = new Date().getFullYear();
