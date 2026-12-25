(() => {
  'use strict';
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const themeButton = document.querySelector('.theme-toggle');
  let savedTheme = null;
  try { savedTheme = localStorage.getItem('portfolio-theme'); } catch { /* storage optional */ }
  function setTheme(theme, persist = false) {
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'light' ? '#f4f7f3' : '#0c1016';
    const next = theme === 'light' ? 'dark' : 'light';
    themeButton.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    themeButton.querySelector('.theme-symbol').textContent = theme === 'light' ? '☾' : '☀';
    if (persist) { savedTheme = theme; try { localStorage.setItem('portfolio-theme', theme); } catch { /* optional */ } }
  }
  setTheme(savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark');
  themeButton.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true));

  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  const navLinks = [...nav.querySelectorAll('a')];
  // The noscript stylesheet keeps navigation visible if JavaScript is disabled.
  function closeMenu(returnFocus = false) {
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open menu');
    nav.classList.remove('open');
    if (returnFocus) menu.focus();
  }
  menu.addEventListener('click', () => {
    if (menu.getAttribute('aria-expanded') === 'true') { closeMenu(); return; }
    menu.setAttribute('aria-expanded', 'true');
    menu.setAttribute('aria-label', 'Close menu');
    nav.classList.add('open');
  });
  navLinks.forEach(link => link.addEventListener('click', () => closeMenu()));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') closeMenu(true);
  });
  document.addEventListener('pointerdown', event => {
    if (!nav.contains(event.target) && !menu.contains(event.target)) closeMenu();
  });
  const mobile = window.matchMedia('(max-width: 760px)');
  mobile.addEventListener?.('change', () => closeMenu());
  const sections = navLinks.map(a => document.querySelector(a.hash)).filter(Boolean);
  let scrollPending = false;
  function updateNavigation() {
    const offset = window.innerHeight * .28;
    let active = sections[0];
    for (const section of sections) if (section.getBoundingClientRect().top <= offset) active = section;
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 12) active = sections.at(-1);
    navLinks.forEach(link => {
      const selected = link.hash === '#' + active.id;
      link.classList.toggle('active', selected);
      if (selected) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
    });
    scrollPending = false;
  }
  window.addEventListener('scroll', () => { if (!scrollPending) { scrollPending = true; requestAnimationFrame(updateNavigation); } }, { passive:true });
  window.addEventListener('resize', updateNavigation);
  updateNavigation();

  const filters = [...document.querySelectorAll('.filter')];
  const cards = [...document.querySelectorAll('.project-card')];
  const count = document.querySelector('.project-count');
  document.querySelector('.filterbar').hidden = false;
  function filterProjects(category) {
    let visible = 0;
    for (const card of cards) {
      const show = category === 'all' || card.dataset.categories.split(' ').includes(category);
      card.hidden = !show;
      if (show) { visible++; card.classList.add('visible'); }
    }
    filters.forEach(btn => {
      const active = btn.dataset.filter === category;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    count.textContent = visible + (visible === 1 ? ' project' : ' projects');
  }
  filters.forEach(button => button.addEventListener('click', () => filterProjects(button.dataset.filter)));
  count.textContent = cards.length + ' projects';

  const revealEls = [...document.querySelectorAll('.reveal')];
  if ('IntersectionObserver' in window && !reduced.matches) {
    root.classList.add('js-motion');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
      }
    }, { threshold:.07 });
    revealEls.forEach(el => observer.observe(el));
    reduced.addEventListener?.('change', () => {
      if (reduced.matches) { observer.disconnect(); root.classList.remove('js-motion'); revealEls.forEach(el => el.classList.add('visible')); }
    });
  }
  document.getElementById('year').textContent = new Date().getFullYear();

  // The Signal System: three independent data routes moving toward a shared core.
  // Canvas is decorative and progressively enhanced. Reduced motion draws one still frame.
  const canvas = document.querySelector('#system-canvas');
  const panel = canvas.parentElement;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0, height = 0, frame = 0, inView = true, mouse = null, last = 0;
  const routes = [
    { start:[.22,.30], bend:[.36,.30], end:[.50,.51], color:'#92f6bb', phase:.1 },
    { start:[.79,.34], bend:[.64,.34], end:[.50,.51], color:'#a8b9ff', phase:.45 },
    { start:[.49,.77], bend:[.68,.66], end:[.50,.51], color:'#c6b6fb', phase:.72 }
  ];
  function draw(time = 0) {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);
    const t = reduced.matches ? 0 : time / 1000;
    const cx = width * .50, cy = height * .51;
    const radius = Math.min(width,height) * .365;
    ctx.lineWidth = 1;
    for (let i=0;i<36;i++) {
      const angle = i * Math.PI / 18;
      const x = cx + Math.cos(angle) * radius, y = cy + Math.sin(angle) * radius;
      ctx.fillStyle = i % 6 === 0 ? '#92f6bb77' : '#8babaa25';
      ctx.fillRect(x-1,y-1,i%6===0?3:2,i%6===0?3:2);
    }
    routes.forEach(route => {
      const [sx,sy] = route.start.map((p,i) => p*(i?height:width));
      const [bx,by] = route.bend.map((p,i) => p*(i?height:width));
      const [ex,ey] = route.end.map((p,i) => p*(i?height:width));
      ctx.strokeStyle = route.color + '55';
      ctx.beginPath(); ctx.moveTo(sx,sy); ctx.lineTo(bx,by); ctx.lineTo(ex,ey); ctx.stroke();
      const a = Math.hypot(bx-sx,by-sy), b = Math.hypot(ex-bx,ey-by);
      for (let i=0;i<3;i++) {
        const progress = ((t*.24 + route.phase + i*.33)%1)*(a+b);
        const onFirst = progress < a;
        const q = onFirst ? progress/a : (progress-a)/b;
        const x = onFirst ? sx+(bx-sx)*q : bx+(ex-bx)*q;
        const y = onFirst ? sy+(by-sy)*q : by+(ey-by)*q;
        ctx.fillStyle = route.color;
        ctx.shadowBlur = 14; ctx.shadowColor = route.color;
        ctx.beginPath(); ctx.arc(x,y,2.5,0,Math.PI*2); ctx.fill(); ctx.shadowBlur=0;
      }
    });
    if (mouse && !reduced.matches) {
      const glow = ctx.createRadialGradient(mouse.x,mouse.y,0,mouse.x,mouse.y,100);
      glow.addColorStop(0,'#92f6bb17'); glow.addColorStop(1,'#92f6bb00');
      ctx.fillStyle=glow; ctx.fillRect(0,0,width,height);
    }
  }
  function tick(time) {
    frame = 0;
    if (time-last > 30) { draw(time); last=time; }
    start();
  }
  function start() {
    if (!frame && inView && !document.hidden && !reduced.matches) frame=requestAnimationFrame(tick);
  }
  function stop() { if (frame) cancelAnimationFrame(frame); frame=0; }
  function resize() {
    const rect = panel.getBoundingClientRect();
    width = rect.width; height=rect.height;
    const dpr=Math.min(window.devicePixelRatio || 1,2);
    canvas.width=Math.round(width*dpr); canvas.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0); draw(performance.now());
  }
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(panel);
  else window.addEventListener('resize',resize);
  panel.addEventListener('pointermove', event => { const r=panel.getBoundingClientRect(); mouse={x:event.clientX-r.left,y:event.clientY-r.top}; });
  panel.addEventListener('pointerleave', () => { mouse=null; });
  if ('IntersectionObserver' in window) new IntersectionObserver(([entry]) => { inView=entry.isIntersecting; if(inView) start(); else stop(); }).observe(panel);
  document.addEventListener('visibilitychange', () => { if(document.hidden) stop(); else start(); });
  reduced.addEventListener?.('change', () => { if(reduced.matches){stop();draw(0);}else start(); });
  resize(); start();
})();
