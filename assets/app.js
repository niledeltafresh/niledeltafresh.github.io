(function () {
  'use strict';

  // sticky header state
  var head = document.getElementById('site-head');
  var onScroll = function () {
    if (!head) return;
    head.classList.toggle('stuck', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // menu panel + language panel
  var navBtn = document.getElementById('navBtn');
  var navPanel = document.getElementById('navPanel');
  var langBtn = document.getElementById('langBtn');
  var langPanel = document.getElementById('langPanel');

  function setOpen(btn, panel, open) {
    if (!btn || !panel) return;
    btn.setAttribute('aria-expanded', String(open));
    if (open) { panel.removeAttribute('hidden'); } else { panel.setAttribute('hidden', ''); }
  }
  function isOpen(btn) { return !!btn && btn.getAttribute('aria-expanded') === 'true'; }
  function closeAll() { setOpen(navBtn, navPanel, false); setOpen(langBtn, langPanel, false); }

  if (navBtn && navPanel) {
    navBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = isOpen(navBtn);
      closeAll();
      setOpen(navBtn, navPanel, !open);
    });
    navPanel.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeAll();
    });
  }
  if (langBtn && langPanel) {
    langBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = isOpen(langBtn);
      closeAll();
      setOpen(langBtn, langPanel, !open);
    });
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('.nav-panel') || e.target.closest('.lang-panel') || e.target.closest('#navBtn') || e.target.closest('#langBtn')) return;
    closeAll();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var wasOpen = isOpen(navBtn) || isOpen(langBtn);
    closeAll();
    if (wasOpen && document.activeElement && document.activeElement.blur) document.activeElement.blur();
  });

  // reveal on scroll (content stays visible if this script never runs)
  var items = document.querySelectorAll('.reveal');
  window.__revReady = true;
  if ('IntersectionObserver' in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // contact form -> WhatsApp
  var form = document.querySelector('.cform');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var phone = form.getAttribute('data-wa');
      var labels = {};
      try { labels = JSON.parse(form.getAttribute('data-labels') || '{}'); } catch (err) { labels = {}; }
      var order = ['name', 'company', 'country', 'product', 'volume', 'message'];
      var lines = [];
      order.forEach(function (k) {
        var field = form.elements[k];
        if (!field || !field.value.trim()) return;
        lines.push((labels[k] || k) + ': ' + field.value.trim());
      });
      var url = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(lines.join('\n'));
      var win = null;
      try { win = window.open(url, '_blank', 'noopener'); } catch (err) { win = null; }
      if (!win) { window.location.href = url; }
    });
  }
})();
