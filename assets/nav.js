/* Culture submenu: on touch screens the first tap opens the panel, the second tap follows the link. */
(function () {
  var groups = document.querySelectorAll('#main-nav .group');
  function close() {
    groups.forEach(function (g) {
      g.classList.remove('open');
      g.firstElementChild.setAttribute('aria-expanded', 'false');
    });
  }
  groups.forEach(function (g) {
    var link = g.firstElementChild;
    link.setAttribute('aria-expanded', 'false');
    link.addEventListener('click', function (e) {
      var touch = e.pointerType === 'touch' || window.matchMedia('(hover: none)').matches;
      if (!touch || g.classList.contains('open')) return;
      e.preventDefault();
      g.classList.add('open');
      link.setAttribute('aria-expanded', 'true');
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('#main-nav .group')) close();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
