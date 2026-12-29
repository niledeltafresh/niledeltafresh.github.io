(function () {
  var f = document.querySelector('form[data-wa]');
  if (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(f);
      var L = JSON.parse(f.getAttribute('data-labels') || '{}');
      var out = [];
      ['name', 'company', 'country', 'product', 'volume', 'message'].forEach(function (k) {
        var v = (d.get(k) || '').toString().trim();
        if (v) out.push(L[k] + ': ' + v);
      });
      var text = out.join('\n');
      window.open('https://wa.me/' + f.getAttribute('data-wa') + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }
  document.addEventListener('click', function (e) {
    document.querySelectorAll('details.lang[open]').forEach(function (d) {
      if (!d.contains(e.target)) d.removeAttribute('open');
    });
  });
})();
