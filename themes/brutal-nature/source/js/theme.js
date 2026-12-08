(function () {
  var root = document.documentElement;
  var btn = document.getElementById('toggle');
  var label = document.getElementById('toggle-label');

  function sync() {
    if (label) label.textContent = root.getAttribute('data-theme') === 'dark' ? '浅色' : '深色';
  }
  sync();

  if (btn) {
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('bn-theme', next); } catch (e) {}
      sync();
    });
  }

  // 目录高亮当前所在章节
  var links = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  if (!links.length) return;

  var targets = links.map(function (a) {
    return document.getElementById(a.getAttribute('href').slice(1));
  });
  var items = links.map(function (a) { return a.parentNode; });
  var header = document.querySelector('header.top');
  var ticking = false;

  function update() {
    ticking = false;
    var offset = (header ? header.getBoundingClientRect().bottom : 0) + 24;
    var current = 0;
    for (var i = 0; i < targets.length; i++) {
      if (targets[i] && targets[i].getBoundingClientRect().top <= offset) current = i;
    }
    for (var j = 0; j < items.length; j++) {
      if (j === current) items[j].classList.add('on');
      else items[j].classList.remove('on');
    }
  }

  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });

  update();
})();
