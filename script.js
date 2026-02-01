// Traduções para os textos exibidos na página
const TRANSLATIONS = {
  pt: { sobre: 'SOBRE', servicos: 'SERVIÇOS', contate: 'CONTATE-NOS' },
  en: { sobre: 'ABOUT', servicos: 'SERVICES', contate: 'CONTACT US' },
  es: { sobre: 'SOBRE', servicos: 'SERVICIOS', contate: 'CONTÁCTENOS' },
  zh: { sobre: '关于', servicos: '服务', contate: '联系我们' },
};

function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.pt;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  localStorage.setItem('lang', lang);
}

function setupLanguageUI() {
  // Aplica sempre o idioma salvo
  const saved = localStorage.getItem('lang') || 'pt';
  applyLanguage(saved);

  // Suporte aos ícones do cabeçalho
  const flags = document.querySelector('.lang-flags');
  if (flags) {
    flags.addEventListener('click', (e) => {
      const el = e.target instanceof Element ? e.target.closest('[data-lang]') : null;
      if (el && el.dataset.lang) {
        applyLanguage(el.dataset.lang);
      }
    });
  }

  // Suporte aos ícones no menu móvel
  const flagsMobile = document.querySelector('.lang-flags-mobile');
  if (flagsMobile) {
    flagsMobile.addEventListener('click', (e) => {
      const el = e.target instanceof Element ? e.target.closest('[data-lang]') : null;
      if (el && el.dataset.lang) {
        applyLanguage(el.dataset.lang);
      }
    });
  }

  // Suporte opcional ao dropdown (se existir)
  const btn = document.getElementById('lang-btn');
  const dropdown = document.getElementById('lang-dropdown');
  if (btn && dropdown) {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = dropdown.classList.contains('open');
      if (isOpen) {
        dropdown.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        dropdown.setAttribute('aria-hidden', 'true');
        dropdown.hidden = true;
      } else {
        dropdown.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        dropdown.setAttribute('aria-hidden', 'false');
        dropdown.hidden = false;
        const firstItem = dropdown.querySelector('[data-lang]');
        if (firstItem) firstItem.focus();
      }
    });
    dropdown.addEventListener('click', (e) => {
      e.stopPropagation();
      const el = e.target instanceof Element ? e.target.closest('[data-lang]') : null;
      if (el && el instanceof HTMLElement && el.dataset.lang) {
        applyLanguage(el.dataset.lang);
        dropdown.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        dropdown.setAttribute('aria-hidden', 'true');
        dropdown.hidden = true;
      }
    });
    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target) && e.target !== btn) {
        dropdown.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        dropdown.setAttribute('aria-hidden', 'true');
        dropdown.hidden = true;
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        dropdown.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        dropdown.setAttribute('aria-hidden', 'true');
        dropdown.hidden = true;
        btn.focus();
      }
    });
  }
}

// Inicialização
document.addEventListener('DOMContentLoaded', setupLanguageUI);

// ===== Modal de Pedido =====
function setupOrderModal() {
  const cta = document.getElementById('cta-order');
  const modal = document.getElementById('order-modal');
  const closeBtn = document.getElementById('order-close');
  const backdrop = document.getElementById('order-backdrop');
  if (!cta || !modal || !closeBtn || !backdrop) return;

  let lastTrigger = cta;
  const open = () => {
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(() => closeBtn.focus(), 0);
  };
  const close = () => {
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
  };

  cta.addEventListener('click', open);
  // triggers adicionais (ex: link do cabeçalho)
  document.querySelectorAll('[data-open-order]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      lastTrigger = el;
      open();
    });
  });
  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target && (e.target.id === 'order-modal' || e.target.id === 'order-backdrop')) close();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

document.addEventListener('DOMContentLoaded', setupOrderModal);

// ===== Menu Hambúrguer =====
function setupHamburgerMenu() {
  const btn = document.getElementById('menu-btn');
  const panel = document.getElementById('mobile-menu');
  const overlay = document.getElementById('menu-overlay');
  if (!btn || !panel || !overlay) return;

  const open = () => {
    btn.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    panel.hidden = false;
    overlay.hidden = false;
    panel.classList.add('open');
    overlay.classList.add('open');
    panel.setAttribute('aria-hidden', 'false');
    overlay.setAttribute('aria-hidden', 'false');
    const first = panel.querySelector('.menu-item');
    if (first) first.focus();
  };
  const close = () => {
    btn.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    panel.classList.remove('open');
    overlay.classList.remove('open');
    panel.setAttribute('aria-hidden', 'true');
    overlay.setAttribute('aria-hidden', 'true');
    panel.hidden = true;
    overlay.hidden = true;
  };

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    if (isOpen) close(); else open();
  });
  overlay.addEventListener('click', close);
  panel.addEventListener('click', (e) => {
    const target = e.target;
    if (target instanceof HTMLElement && target.classList.contains('menu-item')) {
      close();
    }
  });
  document.addEventListener('click', (e) => {
    if (!panel.contains(e.target) && e.target !== btn) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

document.addEventListener('DOMContentLoaded', setupHamburgerMenu);

// Submenu de idiomas dentro do menu móvel
function setupMobileLang() {
  const btn = document.getElementById('lang-btn-mobile');
  const submenu = document.getElementById('lang-submenu');
  if (!btn || !submenu) return;

  const open = () => {
    submenu.hidden = false;
    submenu.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
    submenu.setAttribute('aria-hidden', 'false');
    const first = submenu.querySelector('button[data-lang]');
    if (first) first.focus();
  };
  const close = () => {
    submenu.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    submenu.setAttribute('aria-hidden', 'true');
    submenu.hidden = true;
  };

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    if (isOpen) close(); else open();
  });

  submenu.addEventListener('click', (e) => {
    const el = e.target instanceof Element ? e.target.closest('[data-lang]') : null;
    if (el && el instanceof HTMLElement && el.dataset.lang) {
      applyLanguage(el.dataset.lang);
      close();
    }
  });

  document.addEventListener('click', (e) => {
    if (!submenu.contains(e.target) && e.target !== btn) close();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}
document.addEventListener('DOMContentLoaded', setupMobileLang);

// (login removido)

function setupPlantacaoGallery() {
  const heroA = document.getElementById('plant-hero-a');
  const heroB = document.getElementById('plant-hero-b');
  const heroWrap = heroA ? heroA.parentElement : null;
  const gallery = document.querySelector('.plant-gallery');
  if (!heroA || !heroB || !heroWrap || !gallery) return;

  let active = heroA;
  let idle = heroB;
  const thumbs = Array.from(gallery.querySelectorAll('.plant-thumb'));

  // Se as imagens da pasta 'platacao' não existirem, esconder thumbs inválidos e criar fallback
  const ensureValidThumbs = () => {
    const valid = [];
    const pending = thumbs.map(btn => new Promise(resolve => {
      const img = new Image();
      const src = btn.getAttribute('data-src');
      img.onload = () => resolve({ btn, ok: true, src });
      img.onerror = () => resolve({ btn, ok: false, src });
      img.src = src;
    }));
    Promise.all(pending).then(results => {
      results.forEach(({ btn, ok }) => {
        if (!ok) btn.remove(); else valid.push(btn);
      });
      if (valid.length === 0) {
        const fallback = [
          { src: 'IMG/mapa.png', altBtn: 'Miniatura mapa de plantação', label: 'Mapa de plantação' },
          { src: 'IMG/BARCO.png', altBtn: 'Miniatura barco próximo à plantação', label: 'Barco próximo à plantação' },
        ];
        fallback.forEach((f, i) => {
          const b = document.createElement('button');
          b.className = 'plant-thumb' + (i === 0 ? ' is-active' : '');
          b.setAttribute('role', 'option');
          b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
          b.setAttribute('aria-label', f.label);
          b.setAttribute('data-src', f.src);
          b.innerHTML = `<img src="${f.src}" alt="${f.altBtn}" width="96" height="64" loading="lazy" />`;
          gallery.appendChild(b);
          valid.push(b);
        });
        active.src = fallback[0].src;
        active.alt = fallback[0].label;
      }
      bind(valid);
      startAuto(valid);
    });
  };

  const setActiveThumb = (btns, target) => {
    btns.forEach(t => { t.classList.remove('is-active'); t.setAttribute('aria-selected', 'false'); });
    target.classList.add('is-active');
    target.setAttribute('aria-selected', 'true');
  };

  const swapTo = (src, alt, btns, targetBtn) => {
    idle.src = src;
    idle.alt = alt || '';
    // força reflow para aplicar transição
    void idle.offsetWidth;
    idle.classList.add('is-active');
    active.classList.remove('is-active');
    [active, idle] = [idle, active];
    if (targetBtn) setActiveThumb(btns, targetBtn);
  };

  const bind = (btns) => {
    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        const src = btn.getAttribute('data-src');
        const alt = btn.getAttribute('aria-label') || '';
        if (!src || src === active.getAttribute('src')) return;
        stopAuto();
        preloadAndSwap(src, alt, btns, btn);
        startAuto(btns);
      });
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          btn.click();
        }
        const idx = btns.indexOf(btn);
        if (e.key === 'ArrowRight') btns[(idx + 1) % btns.length].focus();
        if (e.key === 'ArrowLeft') btns[(idx - 1 + btns.length) % btns.length].focus();
      });
    });
  };

  const preloadAndSwap = (src, alt, btns, targetBtn) => {
    const img = new Image();
    img.onload = () => swapTo(src, alt, btns, targetBtn);
    img.onerror = () => {/* ignora erros */};
    img.src = src;
  };

  let timer = null;
  const startAuto = (btns) => {
    if (!btns || btns.length <= 1) return;
    stopAuto();
    timer = setInterval(() => {
      const currentIdx = btns.findIndex(b => b.classList.contains('is-active'));
      const next = btns[(currentIdx + 1) % btns.length];
      const src = next.getAttribute('data-src');
      const alt = next.getAttribute('aria-label') || '';
      preloadAndSwap(src, alt, btns, next);
    }, 2000);
  };
  const stopAuto = () => { if (timer) { clearInterval(timer); timer = null; } };

  ensureValidThumbs();
}

document.addEventListener('DOMContentLoaded', setupPlantacaoGallery);

// ===== Ocultar textos do cabeçalho ao rolar =====
// removido: comportamento de esconder cabeçalho ao rolar

// removido: título dinâmico no scroll

function setupSobreSection() {
  const stage = document.querySelector('.sobre-stage');
  const dotsWrap = document.querySelector('.sobre-dots');
  if (!stage || !dotsWrap) return;

  const exts = ['jpg','jpeg','png','webp','avif'];
  const guesses = [];
  for (let i = 1; i <= 12; i++) exts.forEach(ext => guesses.push(`sobre/${i}.${ext}`));
  ['capa','historia','foto','imagem','mapa','barco','BARCO','MAPA']
    .forEach(n => exts.forEach(ext => guesses.push(`sobre/${n}.${ext}`)));

  const test = (src) => new Promise(r => { const i = new Image(); i.onload = () => r({ok:true,src}); i.onerror = () => r({ok:false,src}); i.src = src; });

  const ensureList = async () => {
    const results = await Promise.all(guesses.map(test));
    let list = results.filter(x => x.ok).map(x => x.src);
    // manter apenas imagens da pasta 'sobre' e garantir 3 itens duplicando se necessário
    if (list.length === 0) return [];
    while (list.length < 3) list = list.concat(list).slice(0, Math.max(3, list.length));
    return list.slice(0, 3);
  };

  ensureList().then((images) => {
    if (!images || images.length < 1) return;
    while (stage.firstChild) stage.removeChild(stage.firstChild);
    while (dotsWrap.firstChild) dotsWrap.removeChild(dotsWrap.firstChild);
    const cards = images.map((src, idx) => {
      const b = document.createElement('button');
      b.className = 'sobre-card' + (idx===1 ? ' is-center' : idx===0 ? ' is-left' : ' is-right');
      b.setAttribute('aria-label', 'Foto sobre');
      b.innerHTML = `<img src="${src}" alt="Foto sobre" loading="lazy" decoding="async" />`;
      stage.appendChild(b);
      return b;
    });
    const dots = images.map((_, i) => {
      const d = document.createElement('button');
      d.className = 'sobre-dot' + (i===1 ? ' is-active' : '');
      d.setAttribute('aria-label', 'Ir para imagem ' + (i+1));
      dotsWrap.appendChild(d);
      return d;
    });
    let idx = 1;
    const render = () => {
      const n = images.length;
      const L = (idx - 1 + n) % n;
      const C = idx % n;
      const R = (idx + 1) % n;
      cards.forEach((c,i)=>{ c.classList.remove('is-left','is-center','is-right'); });
      cards[L].classList.add('is-left');
      cards[C].classList.add('is-center');
      cards[R].classList.add('is-right');
      dots.forEach(d=>d.classList.remove('is-active'));
      dots[C].classList.add('is-active');
    };
    const next = () => { idx = (idx + 1) % images.length; render(); };
    const prev = () => { idx = (idx - 1 + images.length) % images.length; render(); };
    cards.forEach((c,i)=>{
      c.addEventListener('click',()=>{
        if (c.classList.contains('is-left')) prev();
        else if (c.classList.contains('is-right')) next();
      });
      c.addEventListener('keydown',(e)=>{
        if (e.key==='ArrowLeft') prev();
        if (e.key==='ArrowRight') next();
        if (e.key==='Enter' || e.key===' ') {
          e.preventDefault();
          if (c.classList.contains('is-left')) prev(); else if (c.classList.contains('is-right')) next();
        }
      });
      c.tabIndex = 0;
    });
    dots.forEach((d,i)=> d.addEventListener('click',()=>{ idx = i; render(); }));
    let timer = null;
    const start = () => { stop(); timer = setInterval(next, 2000); };
    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
    stage.addEventListener('mouseenter', stop);
    stage.addEventListener('mouseleave', start);
    render();
    start();
  });
}

document.addEventListener('DOMContentLoaded', setupSobreSection);
function setupSobreReveal() {
  const section = document.getElementById('sobre');
  if (!section) return;
  section.classList.add('is-armed');
  if (typeof IntersectionObserver === 'undefined') {
    section.classList.add('is-visible');
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        section.classList.add('is-visible');
        io.unobserve(section);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });
  io.observe(section);
}
document.addEventListener('DOMContentLoaded', setupSobreReveal);
function setupSobreCarousel() {
  const carousel = document.querySelector('.about-carousel');
  if (!carousel) return;
  let cards = Array.from(carousel.querySelectorAll('.about-card'));

  const preload = (src) => new Promise(resolve => { const i = new Image(); i.onload = () => resolve(true); i.onerror = () => resolve(false); i.src = src; });

  const ensure = async () => {
    const checks = await Promise.all(cards.map(c => preload(c.dataset.src)));
    cards.forEach((c, i) => { if (!checks[i]) c.remove(); });
    cards = Array.from(carousel.querySelectorAll('.about-card'));
    if (cards.length < 3) {
      const seed = [
        { src: 'plantacao/mapa.png', alt: 'Mapa de plantação' },
        { src: 'plantacao/BARCO.png', alt: 'Barco próximo à plantação' },
        { src: 'IMG/BARCO.png', alt: 'Barco' },
      ];
      for (let s of seed) {
        if (cards.length >= 3) break;
        const ok = await preload(s.src);
        if (ok) {
          const b = document.createElement('button');
          b.className = 'about-card';
          b.setAttribute('role', 'option');
          b.setAttribute('aria-selected', 'false');
          b.setAttribute('aria-label', s.alt);
          b.setAttribute('data-src', s.src);
          b.innerHTML = `<img src="${s.src}" alt="${s.alt}" loading="lazy" />`;
          carousel.appendChild(b);
          cards.push(b);
        }
      }
    }
    if (!cards.find(c => c.classList.contains('is-center')) && cards[1]) {
      cards[0].className = 'about-card is-left';
      cards[1].className = 'about-card is-center';
      cards[2].className = 'about-card is-right';
    }
    bind();
    start();
  };

  let idx = 1;
  const render = () => {
    const n = cards.length;
    const left = cards[(idx - 1 + n) % n];
    const center = cards[idx % n];
    const right = cards[(idx + 1) % n];
    cards.forEach(c => { c.classList.remove('is-left','is-center','is-right'); c.setAttribute('aria-selected','false'); });
    if (left) left.classList.add('is-left');
    if (center) { center.classList.add('is-center'); center.setAttribute('aria-selected','true'); }
    if (right) right.classList.add('is-right');
  };

  const next = () => { idx = (idx + 1) % cards.length; render(); };
  const prev = () => { idx = (idx - 1 + cards.length) % cards.length; render(); };

  let timer = null;
  const start = () => { stop(); timer = setInterval(next, 2000); };
  const stop = () => { if (timer) { clearInterval(timer); timer = null; } };

  const bind = () => {
    cards.forEach(c => {
      c.addEventListener('click', () => {
        if (c.classList.contains('is-left')) { stop(); prev(); start(); }
        else if (c.classList.contains('is-right')) { stop(); next(); start(); }
      });
      c.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          c.click();
        }
        if (e.key === 'ArrowRight') { stop(); next(); start(); }
        if (e.key === 'ArrowLeft') { stop(); prev(); start(); }
      });
    });
    carousel.addEventListener('mouseenter', stop);
    carousel.addEventListener('mouseleave', start);
  };

  ensure();
}

document.addEventListener('DOMContentLoaded', setupSobreCarousel);

// ===== Seção Depoimentos =====
function setupTestimonialsSection() {
  const stage = document.querySelector('.test-stage');
  const dotsWrap = document.querySelector('.test-dots');
  if (!stage || !dotsWrap) return;

  const CLIENTS = [
    { name: 'Ana Souza', role: 'Compradora', comment: 'Qualidade impecável e atendimento rápido. Recomendo sem pensar duas vezes!' , guesses: ['clientes/1.jpg','clientes/1.jpeg','clientes/1.png','clientes/ana.jpg'] },
    { name: 'Carlos Lima', role: 'Restaurante Porto', comment: 'Produto fresco e entrega no prazo. Parceria que dá orgulho.' , guesses: ['clientes/2.jpg','clientes/2.jpeg','clientes/2.png','clientes/carlos.jpg'] },
    { name: 'Marina Alves', role: 'Chef', comment: 'Sabor e consistência que fazem diferença no prato.' , guesses: ['clientes/3.jpg','clientes/3.jpeg','clientes/3.png','clientes/marina.jpg'] },
    { name: 'João Pedro', role: 'Distribuidor', comment: 'Confiabilidade total. Processo transparente do início ao fim.' , guesses: ['clientes/4.jpg','clientes/4.jpeg','clientes/4.png','clientes/joao.jpg'] },
    { name: 'Beatriz Rocha', role: 'Compradora', comment: 'Qualidade constante, o que é raro. Virou fornecedor principal.' , guesses: ['clientes/5.jpg','clientes/5.jpeg','clientes/5.png','clientes/beatriz.jpg'] },
  ];

  const testImg = (src) => new Promise(r => { const i = new Image(); i.onload = () => r({ok:true,src}); i.onerror = () => r({ok:false,src}); i.src = src; });
  const resolvePhoto = async (guesses) => {
    for (const g of guesses) { const r = await testImg(g); if (r.ok) return r.src; }
    return null;
  };

  const withPhotos = [];
  Promise.all(CLIENTS.map(c => resolvePhoto(c.guesses))).then(results => {
    results.forEach((src, i) => { withPhotos.push({ ...CLIENTS[i], photo: src }); });
    init(withPhotos.length ? withPhotos : CLIENTS);
  });

  function initials(name) {
    const parts = (name||'').trim().split(/\s+/);
    const a = (parts[0]||' ').charAt(0).toUpperCase();
    const b = (parts[1]||' ').charAt(0).toUpperCase();
    return a + b;
  }
  function colorFor(name) {
    let h = 0; for (let i=0;i<name.length;i++) h = (h*31 + name.charCodeAt(i)) % 360;
    const c1 = `hsl(${h}, 75%, 55%)`;
    const c2 = `hsl(${(h+40)%360}, 85%, 45%)`;
    return `linear-gradient(135deg, ${c1}, ${c2})`;
  }

  function createCard() {
    const b = document.createElement('button');
    b.className = 'test-card';
    b.setAttribute('aria-label', 'Depoimento');
    b.innerHTML = `
      <div class="test-img-wrap"><img class="test-img" alt="Foto do cliente" loading="lazy" decoding="async" /></div>
      <div class="test-body">
        <div class="test-name"></div>
        <div class="test-meta"></div>
        <div class="test-comment"></div>
      </div>
    `;
    stage.appendChild(b);
    return b;
  }

  function fillCard(el, data) {
    const im = el.querySelector('.test-img');
    const nm = el.querySelector('.test-name');
    const mt = el.querySelector('.test-meta');
    const cm = el.querySelector('.test-comment');
    if (im && data.photo) { im.src = data.photo; im.alt = data.name || 'Depoimento'; }
    if (im && !data.photo) { im.removeAttribute('src'); im.style.background = colorFor(data.name||''); }
    if (nm) nm.textContent = data.name || '';
    if (mt) mt.textContent = data.role || '';
    if (cm) cm.textContent = data.comment || '';
  }

  function init(list) {
    while (stage.firstChild) stage.removeChild(stage.firstChild);
    while (dotsWrap.firstChild) dotsWrap.removeChild(dotsWrap.firstChild);
    const cards = [createCard(), createCard(), createCard(), createCard(), createCard()];
    const dots = list.map((_, i) => {
      const d = document.createElement('button');
      d.className = 'test-dot' + (i===1 ? ' is-active' : '');
      d.setAttribute('aria-label', 'Ir para depoimento ' + (i+1));
      dotsWrap.appendChild(d);
      return d;
    });
    let idx = 1;
    const render = () => {
      const n = list.length;
      const L2 = (idx - 2 + n) % n;
      const L1 = (idx - 1 + n) % n;
      const C = idx % n;
      const R1 = (idx + 1) % n;
      const R2 = (idx + 2) % n;
      const order = [L2, L1, C, R1, R2];
      cards.forEach((c,i)=>{
        c.classList.remove('is-left2','is-left1','is-center','is-right1','is-right2');
        fillCard(c, list[order[i]]);
      });
      cards[0].classList.add('is-left2');
      cards[1].classList.add('is-left1');
      cards[2].classList.add('is-center');
      cards[3].classList.add('is-right1');
      cards[4].classList.add('is-right2');
      dots.forEach(d=>d.classList.remove('is-active'));
      dots[C]?.classList.add('is-active');
    };
    const next = () => { idx = (idx + 1) % list.length; render(); };
    const prev = () => { idx = (idx - 1 + list.length) % list.length; render(); };
    cards.forEach((c)=>{
      c.addEventListener('click',()=>{
        if (c.classList.contains('is-left1') || c.classList.contains('is-left2')) prev();
        else if (c.classList.contains('is-right1') || c.classList.contains('is-right2')) next();
      });
      c.addEventListener('keydown',(e)=>{
        if (e.key==='ArrowLeft') prev();
        if (e.key==='ArrowRight') next();
        if (e.key==='Enter' || e.key===' ') {
          e.preventDefault();
          if (c.classList.contains('is-left1') || c.classList.contains('is-left2')) prev(); else if (c.classList.contains('is-right1') || c.classList.contains('is-right2')) next();
        }
      });
      c.tabIndex = 0;
    });
    dots.forEach((d,i)=> d.addEventListener('click',()=>{ idx = i; render(); }));
    let timer = null;
    const start = () => { stop(); timer = setInterval(next, 2000); };
    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
    stage.addEventListener('mouseenter', stop);
    stage.addEventListener('mouseleave', start);
    render();
    start();
  }
}
document.addEventListener('DOMContentLoaded', setupTestimonialsSection);

function setupTestimonialsReveal() {
  const section = document.getElementById('depoimentos');
  if (!section) return;
  section.classList.add('is-armed');
  if (typeof IntersectionObserver === 'undefined') { section.classList.add('is-visible'); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { section.classList.add('is-visible'); io.unobserve(section); } });
  }, { threshold: 0.2, rootMargin: '0px 0px -10% 0px' });
  io.observe(section);
}
document.addEventListener('DOMContentLoaded', setupTestimonialsReveal);
// Efeitos surreais e parallax da seção de contato
function setupContactSurreal() {
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const visual = document.querySelector('.contact-visual');
  const card = document.querySelector('.contact-card');
  const floatCard = document.querySelector('.float-card');
  if (!visual) return;

  const items = visual.querySelectorAll('[data-depth]');
  if (!prefersReduced && items.length && window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
    let raf = null; let mx = 0, my = 0;
    const onMove = (e) => {
      const rect = visual.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mx = x; my = y;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const apply = () => {
      items.forEach(el => {
        const d = parseFloat(el.getAttribute('data-depth') || '0.08');
        el.style.transform = `translate(${mx * d * 40}px, ${my * d * 40}px)`;
      });
      if (floatCard) {
        floatCard.style.transform = `translate(calc(-50% + ${mx * 10}px), calc(-50% + ${my * 10}px))`;
      }
      raf = null;
    };
    visual.addEventListener('mousemove', onMove);
    visual.addEventListener('mouseleave', () => {
      items.forEach(el => { el.style.transform = ''; });
      if (floatCard) floatCard.style.transform = 'translate(-50%, -50%)';
    });
  }

  const attachTilt = (el) => {
    if (!el || prefersReduced) return;
    let raf = null; const maxTilt = 6;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      const rx = (-py * maxTilt).toFixed(2);
      const ry = (px * maxTilt).toFixed(2);
      if (!raf) raf = requestAnimationFrame(() => {
        el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        raf = null;
      });
    };
    const reset = () => { el.style.transform = ''; };
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', reset);
  };

  if (card && card.hasAttribute('data-tilt')) attachTilt(card);
  if (floatCard && floatCard.hasAttribute('data-tilt')) attachTilt(floatCard);
}
document.addEventListener('DOMContentLoaded', setupContactSurreal);

// ===== Seção Sobre: Carrossel com 3 imagens (centro 50% maior) =====
function setupSobreCarousel() {
  const track = document.getElementById('sobre-track');
  const prev = document.querySelector('.sobre-prev');
  const next = document.querySelector('.sobre-next');
  const viewport = document.querySelector('.sobre-viewport');
  if (!track || !prev || !next || !viewport) return;

  const exts = ['jpg','jpeg','png','webp','avif'];
  const guessList = [];
  for (let i = 1; i <= 12; i++) exts.forEach(ext => guessList.push(`sobre/${i}.${ext}`));
  // adições comuns
  ['mapa','historia','antiga','foto','image','sobre','1','2','3'].forEach(n => exts.forEach(ext => guessList.push(`sobre/${n}.${ext}`)));

  function altFromPath(p) {
    const name = p.split('/').pop() || '';
    return name.replace(/[-_]/g, ' ').replace(/\.[^.]+$/, '').trim() || 'Foto histórica';
  }

  function testSrc(src) {
    return new Promise(resolve => {
      const img = new Image();
      img.onload = () => resolve({ ok: true, src });
      img.onerror = () => resolve({ ok: false, src });
      img.src = src;
    });
  }

  async function collectImages() {
    // tenta manifest.json
    try {
      const res = await fetch('sobre/manifest.json', { cache: 'no-store' });
      if (res.ok) {
        const list = await res.json();
        if (Array.isArray(list) && list.length) return list.map(s => `sobre/${s}`);
      }
    } catch {}
    // tenta adivinhar
    const results = await Promise.all(guessList.map(testSrc));
    const uniq = [];
    const seen = new Set();
    results.forEach(r => {
      if (r.ok && !seen.has(r.src)) { seen.add(r.src); uniq.push(r.src); }
    });
    if (uniq.length) return uniq;
    // fallback
    return ['IMG/mapa.png','plantacao/BARCO.png'];
  }

  function createItem(src) {
    const li = document.createElement('li');
    li.className = 'sobre-item';
    const img = document.createElement('img');
    img.alt = altFromPath(src);
    img.decoding = 'async';
    img.loading = 'lazy';
    img.src = src;
    li.appendChild(img);
    return li;
  }

// ===== Seção de Contato =====
function setupContactForm() {
  const form = document.getElementById('contact-form');
  const nome = document.getElementById('contact-nome');
  const email = document.getElementById('contact-email');
  const assunto = document.getElementById('contact-assunto');
  const submit = document.getElementById('contact-submit');
  const feedback = document.getElementById('contact-feedback');
  if (!form || !nome || !email || !assunto || !submit) return;

  const setError = (el, msg, errId) => {
    el.classList.add('is-invalid');
    const err = document.getElementById(errId);
    if (err) err.textContent = msg || '';
  };
  const clearError = (el, errId) => {
    el.classList.remove('is-invalid');
    const err = document.getElementById(errId);
    if (err) err.textContent = '';
  };

  const isValidEmail = (val) => {
    if (!val) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
  };

  const encodeMsg = (text) => encodeURIComponent(text);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // limpa mensagens
    clearError(nome, 'err-nome');
    clearError(email, 'err-email');
    clearError(assunto, 'err-assunto');
    if (feedback) feedback.textContent = '';

    const vNome = (nome.value || '').trim();
    const vEmail = (email.value || '').trim();
    const vAssunto = (assunto.value || '').trim();

    let ok = true;
    if (!vNome) { setError(nome, 'Informe seu nome completo.', 'err-nome'); ok = false; }
    if (!vEmail) { setError(email, 'Informe seu email.', 'err-email'); ok = false; }
    else if (!isValidEmail(vEmail)) { setError(email, 'Digite um email válido (ex: nome@dominio.com).', 'err-email'); ok = false; }
    if (!vAssunto) { setError(assunto, 'Descreva o motivo do contato.', 'err-assunto'); ok = false; }

    if (!ok) {
      const first = form.querySelector('.is-invalid');
      if (first && typeof first.focus === 'function') first.focus();
      return;
    }

    const msg = `Nome: ${vNome}\nEmail: ${vEmail}\nAssunto: ${vAssunto}`;
    const url = `https://wa.me/5516993817699?text=${encodeMsg(msg)}`;

    submit.classList.add('is-loading');
    submit.setAttribute('aria-busy', 'true');
    submit.disabled = true;
    const oldText = submit.textContent;
    submit.textContent = 'Enviando...';
    if (feedback) feedback.textContent = 'Abrindo WhatsApp...';

    // Abre em nova aba para manter o site
    try {
      window.open(url, '_blank', 'noopener');
    } catch {}

    // Reabilita após breve intervalo para evitar múltiplos cliques
    setTimeout(() => {
      submit.classList.remove('is-loading');
      submit.removeAttribute('aria-busy');
      submit.disabled = false;
      submit.textContent = oldText || 'Enviar';
      if (feedback) feedback.textContent = 'Mensagem preparada. Se o WhatsApp não abrir, verifique o bloqueio de pop-ups.';
    }, 1200);
  });

  // Limpa erro ao digitar
  [nome, email, assunto].forEach((el) => {
    el.addEventListener('input', () => {
      if (el.classList.contains('is-invalid') && el.value.trim()) {
        clearError(el, el.id.replace('contact-', 'err-'));
      }
    });
  });
}
document.addEventListener('DOMContentLoaded', setupContactForm);

function setupContactReveal() {
  const section = document.getElementById('contato');
  if (!section) return;
  // arma a animação apenas após o DOM pronto
  section.classList.add('is-armed');
  // fallback: se IntersectionObserver não existir, mostra direto
  if (typeof IntersectionObserver === 'undefined') {
    section.classList.add('is-visible');
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        section.classList.add('is-visible');
        // após revelar uma vez, não precisa observar mais
        io.unobserve(section);
      }
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -10% 0px' });
  io.observe(section);
}
document.addEventListener('DOMContentLoaded', setupContactReveal);

  function render(items, index) {
    track.innerHTML = '';
    const L = items.length;
    if (!L) return;
    const left  = (index - 1 + L) % L;
    const center = index % L;
    const right = (index + 1) % L;
    const nodes = [createItem(items[left]), createItem(items[center]), createItem(items[right])];
    nodes[0].classList.add('is-left');
    nodes[1].classList.add('is-center');
    nodes[2].classList.add('is-right');
    nodes.forEach(n => track.appendChild(n));
  }

  collectImages().then((images) => {
    if (!images || !images.length) return;
    let idx = 0;
    render(images, idx);

    function go(delta) {
      idx = (idx + delta + images.length) % images.length;
      // pequena animação de rotação no viewport
      viewport.animate([
        { transform: 'rotate(0deg)' },
        { transform: 'rotate(' + (delta > 0 ? -0.6 : 0.6) + 'deg)' },
        { transform: 'rotate(0deg)' }
      ], { duration: 420, easing: 'ease-out' });
      render(images, idx);
    }

    prev.addEventListener('click', () => go(-1));
    next.addEventListener('click', () => go(1));
    // teclado
    viewport.tabIndex = 0;
    viewport.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    });

    // resize mantém proporções por CSS (center sempre com classe is-center)
  });
}

document.addEventListener('DOMContentLoaded', setupSobreCarousel);
