(function () {
  'use strict';
  var topo = document.getElementById('topo');
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');

  /* cabeçalho sólido ao rolar */
  function onScroll() { topo.classList.toggle('solido', window.scrollY > 60); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* menu mobile (a rolagem suave é feita pelo CSS: scroll-behavior) */
  function setMenu(open) {
    nav.classList.toggle('aberto', open);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  btn.addEventListener('click', function () { setMenu(!nav.classList.contains('aberto')); });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });

  /* galeria com ampliação */
  var fotos = Array.prototype.slice.call(document.querySelectorAll('.foto'));
  var lb = document.querySelector('.lightbox');
  var lbImg = lb.querySelector('img');
  var atual = 0;

  function mostrar(i) {
    atual = (i + fotos.length) % fotos.length;
    lbImg.src = fotos[atual].dataset.src;
    lbImg.alt = fotos[atual].dataset.alt;
  }
  function abrir(i) { mostrar(i); lb.hidden = false; document.body.style.overflow = 'hidden'; lb.querySelector('.lb-fechar').focus(); }
  function fechar() { lb.hidden = true; document.body.style.overflow = ''; fotos[atual].focus(); }

  fotos.forEach(function (f, i) { f.addEventListener('click', function () { abrir(i); }); });
  lb.querySelector('.lb-fechar').addEventListener('click', fechar);
  lb.querySelector('.lb-ant').addEventListener('click', function () { mostrar(atual - 1); });
  lb.querySelector('.lb-prox').addEventListener('click', function () { mostrar(atual + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) fechar(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (!lb.hidden) fechar(); else setMenu(false); }
    if (!lb.hidden && e.key === 'ArrowLeft') mostrar(atual - 1);
    if (!lb.hidden && e.key === 'ArrowRight') mostrar(atual + 1);
  });

  document.getElementById("ano").textContent = new Date().getFullYear();
})();
