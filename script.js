document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Scroll progress rule ---------- */
  const progressBar = document.getElementById('issueProgress');
  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* ---------- Mobile TOC toggle ---------- */
  const toc = document.getElementById('toc');
  const tocToggle = document.getElementById('tocToggle');
  const backdrop = document.createElement('div');
  backdrop.className = 'toc-backdrop';
  document.body.appendChild(backdrop);

  function closeToc() {
    toc.classList.remove('open');
    backdrop.classList.remove('visible');
    tocToggle.setAttribute('aria-expanded', 'false');
  }
  function openToc() {
    toc.classList.add('open');
    backdrop.classList.add('visible');
    tocToggle.setAttribute('aria-expanded', 'true');
  }
  tocToggle.addEventListener('click', () => {
    toc.classList.contains('open') ? closeToc() : openToc();
  });
  backdrop.addEventListener('click', closeToc);

  toc.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeToc);
  });

  /* ---------- Active TOC highlighting via IntersectionObserver ---------- */
  const sections = document.querySelectorAll('[data-toc]');
  const tocLinks = document.querySelectorAll('.toc-list a');

  const tocObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.getAttribute('data-toc');
      const link = document.querySelector(`.toc-list a[data-target="${id}"]`);
      if (!link) return;
      if (entry.isIntersecting) {
        tocLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }, { rootMargin: '-15% 0px -70% 0px', threshold: 0 });

  sections.forEach(section => tocObserver.observe(section));

  /* ---------- Scroll reveal for articles ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.article, .colophon').forEach(el => revealObserver.observe(el));

});