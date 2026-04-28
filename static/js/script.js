// ===== GSAP SETUP =====
gsap.registerPlugin(ScrollTrigger);

// ===== PRELOADER =====
const preloader = document.getElementById('preloader');
const preCount  = document.getElementById('pre-count');
const preFill   = document.querySelector('.pre-fill');

let count = 0;
const counter = setInterval(() => {
  count += Math.floor(Math.random() * 12) + 3;
  if (count >= 100) count = 100;
  preCount.textContent = count;
  gsap.to(preFill, { width: count + '%', duration: 0.3, ease: 'power2.out' });
  if (count === 100) {
    clearInterval(counter);
    setTimeout(() => {
      gsap.to(preloader, {
        yPercent: -100,
        duration: 0.9,
        ease: 'power4.inOut',
        onComplete: () => {
          preloader.style.display = 'none';
          initAnimations();
        }
      });
    }, 300);
  }
}, 60);

// ===== CUSTOM CURSOR =====
const cursor    = document.getElementById('cursor');
const cursorDot = document.getElementById('cursor-dot');
let mouseX = 0, mouseY = 0;
let dotX = 0, dotY = 0;
let curX = 0, curY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  dotX += (mouseX - dotX) * 0.9;
  dotY += (mouseY - dotY) * 0.9;
  curX += (mouseX - curX) * 0.12;
  curY += (mouseY - curY) * 0.12;

  cursorDot.style.left = dotX + 'px';
  cursorDot.style.top  = dotY + 'px';
  cursor.style.left    = curX + 'px';
  cursor.style.top     = curY + 'px';

  requestAnimationFrame(animateCursor);
}
animateCursor();

// cursor scale on hover
document.querySelectorAll('a, button, [data-magnetic]').forEach(el => {
  el.addEventListener('mouseenter', () => {
    gsap.to(cursor, { scale: 1.6, duration: 0.3 });
  });
  el.addEventListener('mouseleave', () => {
    gsap.to(cursor, { scale: 1, duration: 0.3 });
  });
});

// ===== MAGNETIC BUTTONS =====
document.querySelectorAll('[data-magnetic]').forEach(el => {
  el.addEventListener('mousemove', e => {
    const rect   = el.getBoundingClientRect();
    const cx     = rect.left + rect.width  / 2;
    const cy     = rect.top  + rect.height / 2;
    const dx     = (e.clientX - cx) * 0.35;
    const dy     = (e.clientY - cy) * 0.35;
    gsap.to(el, { x: dx, y: dy, duration: 0.4, ease: 'power2.out' });
  });
  el.addEventListener('mouseleave', () => {
    gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
  });
});

// ===== MENU =====
const menuBtn  = document.getElementById('menuBtn');
const fullMenu = document.getElementById('fullMenu');
const menuLinks = document.querySelectorAll('.menu-link');
let menuOpen = false;

menuBtn.addEventListener('click', () => {
  menuOpen = !menuOpen;
  menuBtn.classList.toggle('open', menuOpen);
  fullMenu.classList.toggle('open', menuOpen);

  if (menuOpen) {
    gsap.fromTo(menuLinks,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out', delay: 0.3 }
    );
  }
});

menuLinks.forEach(link => {
  link.addEventListener('click', () => {
    menuOpen = false;
    menuBtn.classList.remove('open');
    fullMenu.classList.remove('open');
  });
});

// ===== INIT ANIMATIONS (after preloader) =====
function initAnimations() {

  // Hero name letters
  const heroWords = document.querySelectorAll('.hero-name .word');
  gsap.fromTo(heroWords,
    { y: '110%', opacity: 0 },
    { y: '0%', opacity: 1, duration: 1, stagger: 0.15, ease: 'power4.out', delay: 0.1 }
  );

  // Hero reveal-up elements
  gsap.fromTo('.hero .reveal-up',
    { y: 40, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out', delay: 0.4 }
  );

  // Hero right
  gsap.fromTo('.reveal-right',
    { x: 60, opacity: 0 },
    { x: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.5 }
  );

  // Hero bg text parallax
  gsap.to('.hero-bg-text', {
    yPercent: 30,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  // Section reveal-up on scroll
  document.querySelectorAll('.section-pad .reveal-up').forEach(el => {
    gsap.fromTo(el,
      { y: 50, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
      }
    );
  });

  // Section headings split
  document.querySelectorAll('.split-text').forEach(el => {
    gsap.fromTo(el,
      { y: 60, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 1, ease: 'power4.out',
        scrollTrigger: { trigger: el, start: 'top 85%' }
      }
    );
  });

  // Skill blocks stagger
  gsap.fromTo('.skill-block',
    { y: 50, opacity: 0 },
    {
      y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: '.skills-grid', start: 'top 80%' }
    }
  );

  // Project cards stagger
  gsap.fromTo('.project-card',
    { x: 80, opacity: 0 },
    {
      x: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
      scrollTrigger: { trigger: '.projects-track', start: 'top 85%' }
    }
  );

  // Experience items
  gsap.fromTo('.exp-item',
    { x: -40, opacity: 0 },
    {
      x: 0, opacity: 1, duration: 0.7, stagger: 0.15, ease: 'power3.out',
      scrollTrigger: { trigger: '.exp-list', start: 'top 80%' }
    }
  );

  // Contact links
  gsap.fromTo('.contact-link',
    { x: -30, opacity: 0 },
    {
      x: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: '.contact-links', start: 'top 85%' }
    }
  );

  // Navbar fade in
  gsap.fromTo('#nav',
    { y: -30, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.2 }
  );
}

// ===== NAV SCROLL STYLE =====
window.addEventListener('scroll', () => {
  const nav = document.getElementById('nav');
  if (window.scrollY > 80) {
        nav.style.background   = 'rgba(10,10,10,0.9)';
    nav.style.backdropFilter = 'blur(20px)';
    nav.style.borderBottom = '1px solid rgba(255,255,255,0.06)';
  } else {
        nav.style.background   = 'transparent';
    nav.style.backdropFilter = 'none';
    nav.style.borderBottom = 'none';
  }
});

// ===== ACTIVE NAV SECTION =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 300) current = sec.id;
  });
});

// ===== CONTACT FORM =====
document.getElementById('contactForm').addEventListener('submit', async e => {
  e.preventDefault();
  const btn     = document.getElementById('btnText');
  const formMsg = document.getElementById('formMsg');
  const form    = e.target;

  btn.textContent = 'Sending...';

  const csrfToken = form.querySelector('[name=csrfmiddlewaretoken]').value;
  const payload   = {
    name:    form.name.value,
    email:   form.email.value,
    message: form.message.value,
  };

  try {
    const res  = await fetch('/contact/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': csrfToken,
      },
      body: JSON.stringify(payload),
    });
    const data = await res.json();

    if (data.status === 'ok') {
      btn.textContent = '✓ Sent!';
      formMsg.textContent = 'Thanks! I\'ll get back to you soon.';
      formMsg.style.color = '#c8ff00';
      form.reset();
      setTimeout(() => { btn.textContent = 'Send Message'; formMsg.textContent = ''; }, 4000);
    } else {
      btn.textContent = 'Send Message';
      formMsg.textContent = data.message || 'Something went wrong.';
      formMsg.style.color = '#ff6b6b';
    }
  } catch {
    btn.textContent = 'Send Message';
    formMsg.textContent = 'Network error. Please try again.';
    formMsg.style.color = '#ff6b6b';
  }
});

// ===== SMOOTH HORIZONTAL SCROLL (projects) =====
const projectsWrap = document.querySelector('.projects-scroll-wrap');
if (projectsWrap) {
  projectsWrap.addEventListener('wheel', e => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      projectsWrap.scrollLeft += e.deltaY * 1.2;
    }
  }, { passive: false });
}

// ===== CHATBOT =====
const chatbotToggle  = document.getElementById('chatbotToggle');
const chatbotBox     = document.getElementById('chatbotBox');
const chatbotClose   = document.getElementById('chatbotClose');
const chatInput      = document.getElementById('chatInput');
const chatSend       = document.getElementById('chatSend');
const chatMessages   = document.getElementById('chatbotMessages');
const chatBadge      = document.getElementById('chatBadge');
const chatIcon       = chatbotToggle.querySelector('.chat-icon');
const closeIcon      = chatbotToggle.querySelector('.close-icon');

// Quick suggestions shown after first bot message
const suggestions = [
  'What are his skills?',
  'Show me his projects',
  'Where does he work?',
  'How to contact him?',
  'What is his education?',
];

function renderSuggestions() {
  const wrap = document.createElement('div');
  wrap.className = 'suggestions';
  suggestions.forEach(s => {
    const btn = document.createElement('button');
    btn.className = 'suggestion-btn';
    btn.textContent = s;
    btn.addEventListener('click', () => {
      wrap.remove();
      sendMessage(s);
    });
    wrap.appendChild(btn);
  });
  chatMessages.appendChild(wrap);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Render suggestions on load
renderSuggestions();

// Toggle open/close
chatbotToggle.addEventListener('click', () => {
  const isOpen = chatbotBox.classList.toggle('open');
  chatIcon.style.display  = isOpen ? 'none'  : 'inline';
  closeIcon.style.display = isOpen ? 'inline': 'none';
  chatBadge.style.display = 'none';
  // hide tooltip permanently once clicked
  const tooltip = chatbotToggle.querySelector('.chat-tooltip');
  if (tooltip) tooltip.style.display = 'none';
  if (isOpen) chatInput.focus();
});

chatbotClose.addEventListener('click', () => {
  chatbotBox.classList.remove('open');
  chatIcon.style.display  = 'inline';
  closeIcon.style.display = 'none';
});

// Add message bubble
function addMessage(text, role) {
  const msg = document.createElement('div');
  msg.className = `msg ${role}`;
  const p = document.createElement('p');
  // bold markdown **text**
  p.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  msg.appendChild(p);
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Typing indicator
function showTyping() {
  const t = document.createElement('div');
  t.className = 'msg bot typing';
  t.id = 'typingIndicator';
  t.innerHTML = '<p><span></span><span></span><span></span></p>';
  chatMessages.appendChild(t);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}
function hideTyping() {
  const t = document.getElementById('typingIndicator');
  if (t) t.remove();
}

// Send message
async function sendMessage(text) {
  const msg = text || chatInput.value.trim();
  if (!msg) return;
  chatInput.value = '';

  addMessage(msg, 'user');
  showTyping();

  // get csrf token
  const csrf = document.querySelector('[name=csrfmiddlewaretoken]');
  const csrfToken = csrf ? csrf.value : '';

  try {
    const res  = await fetch('/chatbot/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': csrfToken,
      },
      body: JSON.stringify({ message: msg }),
    });
    const data = await res.json();
    hideTyping();
    addMessage(data.response || 'Sorry, something went wrong.', 'bot');
  } catch {
    hideTyping();
    addMessage('Network error. Please try again.', 'bot');
  }
}

chatSend.addEventListener('click', () => sendMessage());
chatInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') sendMessage();
});

// ===== PROJECT MODAL =====
const projOverlay  = document.getElementById('projModalOverlay');
const projModal    = document.getElementById('projModal');
const projClose    = document.getElementById('projModalClose');

function openProjectModal(card) {
  document.getElementById('projModalNum').textContent      = card.dataset.num;
  document.getElementById('projModalTitle').textContent    = card.dataset.title;
  document.getElementById('projModalDesc').textContent     = card.dataset.desc;
  document.getElementById('projModalImg').src              = card.dataset.img;
  document.getElementById('projModalImg').alt              = card.dataset.title;
  document.getElementById('projModalLink').href            = card.dataset.link;

  // tags
  const tagsEl = document.getElementById('projModalTags');
  tagsEl.innerHTML = '';
  card.dataset.tags.split(',').forEach(t => {
    const span = document.createElement('span');
    span.textContent = t.trim();
    tagsEl.appendChild(span);
  });

  // features
  const featEl = document.getElementById('projModalFeatures');
  featEl.innerHTML = '';
  card.dataset.features.split('|').forEach(f => {
    const li = document.createElement('li');
    li.textContent = f.trim();
    featEl.appendChild(li);
  });

  projOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  projOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

// Click "View Project" on any card
document.querySelectorAll('.project-card .project-live').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    const card = btn.closest('.project-card');
    openProjectModal(card);
  });
});

projClose.addEventListener('click', closeProjectModal);
projOverlay.addEventListener('click', e => {
  if (e.target === projOverlay) closeProjectModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeProjectModal();
});

// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
const iconMoon    = themeToggle.querySelector('.icon-moon');
const iconSun     = themeToggle.querySelector('.icon-sun');
let isDark = localStorage.getItem('theme') === 'light' ? false : true;

function setTheme(dark) {
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  iconMoon.style.display = dark ? 'block' : 'none';
  iconSun.style.display  = dark ? 'none'  : 'block';
  localStorage.setItem('theme', dark ? 'dark' : 'light');
}
setTheme(isDark);

themeToggle.addEventListener('click', () => {
  isDark = !isDark;
  setTheme(isDark);
  gsap.fromTo(themeToggle, { rotate: 0 }, { rotate: 360, duration: 0.5, ease: 'power2.out' });
});
