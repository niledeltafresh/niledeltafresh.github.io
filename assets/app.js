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

  // mobile panel
  var burger = document.querySelector('.burger');
  var panel = document.getElementById('mpanel');
  if (burger && panel) {
    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      if (open) { panel.setAttribute('hidden', ''); }
      else { panel.removeAttribute('hidden'); }
    });
    panel.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        burger.setAttribute('aria-expanded', 'false');
        panel.setAttribute('hidden', '');
      }
    });
  }

  // reveal on scroll
  var items = document.querySelectorAll('.reveal');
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
      var labels = JSON.parse(form.getAttribute('data-labels') || '{}');
      var order = ['name', 'company', 'country', 'product', 'volume', 'message'];
      var lines = [];
      order.forEach(function (k) {
        var field = form.elements[k];
        if (!field || !field.value.trim()) return;
        lines.push((labels[k] || k) + ': ' + field.value.trim());
      });
      var text = lines.join('\n');
      window.open('https://wa.me/' + phone + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }
})();
