/* Light / dark switch, shared by every page. The choice is remembered in the browser. */
(function () {
  var root = document.documentElement, KEY = 'nb-theme', t = null;
  try { t = localStorage.getItem(KEY); } catch (e) {}
  if (t !== 'dark' && t !== 'light') {
    t = (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }
  root.setAttribute('data-theme', t);

  document.addEventListener('DOMContentLoaded', function () {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'theme';
    function paint() {
      var dark = root.getAttribute('data-theme') === 'dark';
      b.setAttribute('aria-pressed', dark ? 'true' : 'false');
      b.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      b.innerHTML = '<span class="dot" aria-hidden="true"></span>' + (dark ? 'light' : 'dark');
    }
    b.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
      paint();
    });
    paint();
    document.body.appendChild(b);
  });
})();
