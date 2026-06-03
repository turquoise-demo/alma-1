/* Hair Doctor ALMA — shared site behaviour */
(function () {
  /* header solidify on scroll */
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 40) header.classList.add('solid');
    else header.classList.remove('solid');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* nav drawer */
  var toggle = document.querySelector('.menu-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      document.body.classList.toggle('nav-open');
    });
  }
  document.querySelectorAll('.nav-list a').forEach(function (a) {
    a.addEventListener('click', function () { document.body.classList.remove('nav-open'); });
  });

  /* scroll reveal */
  var reveals = document.querySelectorAll('.reveal');
  var ioFired = false;
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { ioFired = true; e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
    /* safety: if the observer never fires (atypical viewport / no scroll
       container / paused compositor), force content visible so nothing
       is ever permanently hidden */
    setTimeout(function () {
      if (!ioFired) reveals.forEach(function (el) {
        el.classList.add('in');
        el.style.opacity = '1';
        el.style.transform = 'none';
        el.style.animation = 'none';
      });
    }, 1400);
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* hero slider */
  var slider = document.querySelector('[data-slider]');
  if (slider) {
    var slides = slider.querySelectorAll('.hslide');
    var dotsWrap = document.querySelector('[data-slider-dots]');
    var i = 0, timer;
    var dots = [];
    slides.forEach(function (_, k) {
      var d = document.createElement('button');
      d.className = 'hdot' + (k === 0 ? ' on' : '');
      d.addEventListener('click', function () { go(k); reset(); });
      if (dotsWrap) dotsWrap.appendChild(d);
      dots.push(d);
    });
    function go(n) {
      slides[i].classList.remove('on');
      if (dots[i]) dots[i].classList.remove('on');
      i = (n + slides.length) % slides.length;
      slides[i].classList.add('on');
      if (dots[i]) dots[i].classList.add('on');
    }
    function next() { go(i + 1); }
    function reset() { clearInterval(timer); timer = setInterval(next, 5200); }
    reset();
  }

  /* year */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
