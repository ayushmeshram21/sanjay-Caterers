// ---------- CONFIG: put owner's WhatsApp here (country code + number, no +) ----------
const OWNER_WHATSAPP = '919999999999'; // <-- REPLACE with real owner number: e.g. 919812345678

// ---------- DOM ready ----------
document.addEventListener('DOMContentLoaded', () => {
  // footer year
  document.querySelectorAll('#yr').forEach(el => el.textContent = new Date().getFullYear());

  // nav toggle (mobile)
  const nav = document.getElementById('mainNav');
  document.querySelectorAll('.nav-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      nav.classList.toggle('show');
    });
  });

  // internal link transition
  document.querySelectorAll('a.nav-link, a.brand, a.btn').forEach(a => {
    const href = a.getAttribute('href');
    if (!href) return;
    const isInternal = !href.startsWith('http') && !href.startsWith('mailto:') && href.indexOf('#') !== 0;
    if (!isInternal) return;
    a.addEventListener('click', (e) => {
      // if same page, do nothing
      const current = window.location.pathname.split('/').pop() || 'index.html';
      if (href === current || href === window.location.pathname) return;
      e.preventDefault();
      document.body.classList.add('page-exit');
      setTimeout(() => window.location.href = href, 260);
    });
  });

  // reveal on scroll (works for all .reveal)
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(r => observer.observe(r));

  // slide reveal for small-screen quick items (stagger)
  const slideItems = document.querySelectorAll('.reveal-slide');
  slideItems.forEach((it, idx) => {
    setTimeout(()=> { it.classList.add('visible'); }, 220 * (idx+1));
  });

  // gallery lightbox (if present)
  const galImgs = document.querySelectorAll('.gal-img');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCaption = document.getElementById('lbCaption');
  const lbClose = document.getElementById('lbClose');
  if (galImgs && lightbox) {
    galImgs.forEach(img => {
      img.addEventListener('click', () => {
        lbImg.src = img.src;
        lbCaption.textContent = img.dataset.caption || '';
        lightbox.classList.remove('hidden');
        lightbox.setAttribute('aria-hidden', 'false');
      });
    });
    if (lbClose) lbClose.addEventListener('click', closeLB);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLB(); });
  }
  function closeLB(){ if (!lightbox) return; lightbox.classList.add('hidden'); lightbox.setAttribute('aria-hidden','true'); if (lbImg) lbImg.src = ''; }

  // contact form -> send to owner's WhatsApp
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(contactForm);
      const name = fd.get('name') || '';
      const phone = fd.get('phone') || '';
      const date = fd.get('date') || '';
      const guests = fd.get('guests') || '';
      const msg = fd.get('message') || '';
      if (!name || !phone || !date) return alert('Please fill name, phone and date.');
      const text = `Booking request:%0aName: ${name}%0aPhone: ${phone}%0aDate: ${date}%0aGuests: ${guests}%0aDetails: ${msg}`;
      openWhatsApp(text);
    });
  }
  const quickWA = document.getElementById('quickWA');
  if (quickWA) quickWA.addEventListener('click', (e) => { e.preventDefault(); openWhatsApp('Hello Sanjay Caters, I want to enquire about catering.'); });

  // home: show butter paneer entry animation centrally
  if (document.body.classList.contains('page-home')) {
    showButterPaneerEntry();
    startTypewriter();
  }
}); // DOMContentLoaded

// ---------- open WhatsApp helper ----------
function openWhatsApp(encodedText) {
  const phone = OWNER_WHATSAPP.replace(/\D/g,'');
  const encoded = typeof encodedText === 'string' ? encodedText : '';
  const url = (/Mobi|Android/i.test(navigator.userAgent)) ? `https://wa.me/${phone}?text=${encoded}` : `https://web.whatsapp.com/send?phone=${phone}&text=${encoded}`;
  window.open(url, '_blank');
}

// ---------- butter paneer entry ----------
function showButterPaneerEntry() {
  const entry = document.getElementById('entryAnim');
  if (!entry) return;
  const food = entry.querySelector('.butter-paneer');
  entry.classList.add('show');

  // center pop animation
  setTimeout(()=> {
    // pop + tiny rotate randomness
    food.animate(
      [
        { transform: 'scale(0.7) translateY(18px)', opacity: 0 },
        { transform: 'scale(1.03) translateY(-6px)', opacity: 1 },
        { transform: 'scale(1) translateY(0)', opacity: 1 }
      ],
      { duration: 520, easing: 'cubic-bezier(.2,.9,.3,1)' }
    );
  }, 120);

  // steam fade in effect
  const s1 = entry.querySelector('.s1'), s2 = entry.querySelector('.s2');
  if (s1) s1.animate([{opacity:0, transform:'translateY(0)'},{opacity:0.8, transform:'translateY(-36px)'},{opacity:0, transform:'translateY(-72px)'}],{duration:2200, iterations:3});
  if (s2) s2.animate([{opacity:0, transform:'translateY(0)'},{opacity:0.7, transform:'translateY(-42px)'},{opacity:0, transform:'translateY(-84px)'}],{duration:2400, iterations:3});

  // hide after short delay
  setTimeout(()=> {
    entry.classList.remove('show');
    entry.style.opacity = 0;
  }, 1400);
}

// ---------- typewriter ----------
function startTypewriter(){
  const el = document.querySelector('.typewriter');
  if (!el) return;
  const text = el.dataset.text || '';
  let i = 0;
  function step(){
    if (i <= text.length) {
      el.textContent = text.slice(0,i);
      i++;
      setTimeout(step, 28);
    }
  }
  step();
}

// ensure page fades in correctly when using browser back/forward
window.addEventListener('pageshow', (event) => {
  // if page loaded from cache (back/forward), reset fade effect
  if (event.persisted) {
    document.body.classList.remove('page-exit');
    document.body.style.opacity = '1';
    document.body.style.transform = 'none';
  }
});
