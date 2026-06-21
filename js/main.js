/* ═══════════════════════════════════════════
   SQUARE CARD — Main JS
   ═══════════════════════════════════════════ */

/* ─── PIXEL SCATTER ─── */
(function buildPixels() {
  const wrap = document.getElementById('pixelScatter');
  if (!wrap) return;

  const colors = [
    '#c6f135', '#9b5de5', '#111111', '#ffffff',
    '#c6f135', '#c6f135', '#9b5de5', '#9b5de5',
    '#c6f135', '#111', '#e8e8ff'
  ];
  const sizes = [8, 10, 12, 14, 16, 8, 10];

  // Arrange around the card
  const positions = [
    { top: '5%',  left: '60%'  }, { top: '8%',  left: '72%'  },
    { top: '12%', left: '85%'  }, { top: '20%', left: '92%'  },
    { top: '30%', left: '95%'  }, { top: '42%', left: '93%'  },
    { top: '55%', left: '88%'  }, { top: '65%', left: '82%'  },
    { top: '70%', left: '70%'  }, { top: '72%', left: '55%'  },
    { top: '68%', left: '40%'  }, { top: '60%', left: '28%'  },
    { top: '50%', left: '20%'  }, { top: '38%', left: '15%'  },
    { top: '25%', left: '18%'  }, { top: '14%', left: '30%'  },
    { top: '7%',  left: '46%'  },
    // inner ring
    { top: '20%', left: '65%'  }, { top: '25%', left: '78%'  },
    { top: '40%', left: '84%'  }, { top: '55%', left: '76%'  },
    { top: '62%', left: '60%'  }, { top: '58%', left: '44%'  },
    { top: '42%', left: '32%'  }, { top: '28%', left: '36%'  },
    { top: '18%', left: '50%'  },
  ];

  positions.forEach((pos, i) => {
    const px = document.createElement('div');
    px.className = 'pixel';
    const sz = sizes[i % sizes.length];
    const color = colors[i % colors.length];
    px.style.cssText = `
      top: ${pos.top};
      left: ${pos.left};
      width: ${sz}px;
      height: ${sz}px;
      background: ${color};
      --dur: ${2.5 + (i % 5) * 0.6}s;
      --delay: ${-(i * 0.25)}s;
      --ty: ${-5 - (i % 4) * 3}px;
      --rot: ${(i % 2 === 0 ? '' : '-') + (5 + i % 10)}deg;
      opacity: ${0.6 + (i % 4) * 0.1};
      border-radius: ${i % 3 === 0 ? '3px' : '2px'};
    `;
    wrap.appendChild(px);
  });
})();

/* ─── HAMBURGER ─── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

// Close on nav link click (mobile)
navLinks?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

/* ─── ACTIVE NAV ON SCROLL ─── */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

const highlightNav = () => {
  let current = '';
  sections.forEach(s => {
    const top = s.getBoundingClientRect().top;
    if (top <= 80) current = s.id;
  });
  navItems.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
};
window.addEventListener('scroll', highlightNav, { passive: true });

/* ─── SCROLL REVEAL ─── */
const revealEls = document.querySelectorAll(
  '.gb-container, .features-grid, .fb-card, .dist-left, .dist-right, .footer-col'
);
revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

/* ─── FAST BANKING CAROUSEL (mobile) ─── */
const fbCards = document.getElementById('fbCards');
const fbPrev  = document.querySelector('.fb-prev');
const fbNext  = document.querySelector('.fb-next');
let fbIndex   = 0;

function getFbVisible() {
  if (window.innerWidth <= 640)  return 1;
  if (window.innerWidth <= 1024) return 2;
  return 3;
}

function updateFbCarousel() {
  const visible   = getFbVisible();
  const total     = fbCards?.children.length || 0;
  const maxIndex  = Math.max(0, total - visible);
  fbIndex         = Math.min(fbIndex, maxIndex);
  const cardWidth = fbCards?.querySelector('.fb-card')?.offsetWidth || 0;
  const gap       = 20;
  if (fbCards) fbCards.style.transform = `translateX(-${fbIndex * (cardWidth + gap)}px)`;
}

fbNext?.addEventListener('click', () => {
  const visible  = getFbVisible();
  const total    = fbCards?.children.length || 0;
  const maxIndex = Math.max(0, total - visible);
  if (fbIndex < maxIndex) { fbIndex++; updateFbCarousel(); }
});

fbPrev?.addEventListener('click', () => {
  if (fbIndex > 0) { fbIndex--; updateFbCarousel(); }
});

window.addEventListener('resize', () => { fbIndex = 0; updateFbCarousel(); });

/* ─── NAVBAR SHADOW ON SCROLL ─── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar?.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

/* Scrolled navbar style (add inline) */
const style = document.createElement('style');
style.textContent = '.navbar.scrolled { box-shadow: 0 4px 30px rgba(0,0,0,0.08); }';
document.head.appendChild(style);

/* ─── NEWSLETTER ─── */
document.querySelector('.newsletter-form button')?.addEventListener('click', () => {
  const input = document.querySelector('.newsletter-form input');
  if (input && input.value.includes('@')) {
    input.value = '';
    input.placeholder = 'Thanks! You\'re subscribed ✓';
    setTimeout(() => { input.placeholder = 'Enter Email Address'; }, 3000);
  } else if (input) {
    input.style.borderColor = '#ff4d4f';
    setTimeout(() => { input.style.borderColor = ''; }, 1500);
  }
});
