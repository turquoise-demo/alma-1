/* Hair Doctor ALMA — shared chrome (header / nav / footer) injector */
(function () {
  var RES = 'https://beauty.hotpepper.jp/CSP/bt/reserve/?storeId=H000561752';
  var HPB = 'https://beauty.hotpepper.jp/slnH000561752/';
  var IG  = 'https://www.instagram.com/owner.alma/';
  var page = document.body.getAttribute('data-page') || '';

  var nav = [
    { key: 'concept', en: 'Concept', jp: 'コンセプト', href: 'index.html#concept' },
    { key: 'style',   en: 'Style',   jp: 'スタイル',   href: 'style.html' },
    { key: 'menu',    en: 'Menu',    jp: 'メニュー',   href: 'menu.html' },
    { key: 'staff',   en: 'Staff',   jp: 'スタッフ',   href: 'staff.html' },
    { key: 'salon',   en: 'Salon',   jp: '店舗情報',   href: 'salon.html' },
    { key: 'recruit', en: 'Recruit', jp: '採用情報',   href: 'recruit.html' }
  ];

  /* ---- header ---- */
  var header = document.createElement('header');
  header.className = 'site-header';
  header.setAttribute('data-screen-label', 'ヘッダー');
  header.innerHTML =
    '<a class="brand" href="index.html">' +
      '<span class="mark"><span>A</span></span>' +
      '<span class="name">ALMA<small>HAIR DOCTOR</small></span>' +
    '</a>' +
    '<div class="header-right">' +
      '<a class="head-reserve" href="' + RES + '" target="_blank" rel="noopener">RESERVE</a>' +
      '<button class="menu-toggle" aria-label="メニュー"><span></span><span></span><span></span></button>' +
    '</div>';

  /* ---- nav overlay ---- */
  var navEl = document.createElement('nav');
  navEl.className = 'nav-overlay';
  navEl.setAttribute('aria-label', 'グローバルナビ');
  var items = nav.map(function (n, i) {
    var idx = ('0' + (i + 1)).slice(-2);
    var on = (n.key === page) ? ' aria-current="page"' : '';
    return '<li><a' + on + ' href="' + n.href + '"><span class="idx">' + idx + '</span>' +
           n.en + '<span class="jp">' + n.jp + '</span></a></li>';
  }).join('');
  navEl.innerHTML =
    '<ul class="nav-list">' + items + '</ul>' +
    '<div class="nav-foot">' +
      '<span>滋賀県大津市際川4-14-20 B ／ JR唐崎駅 徒歩7分</span>' +
      '<span class="sns">' +
        '<a href="' + IG + '" target="_blank" rel="noopener">Instagram</a>' +
        '<a href="' + HPB + '" target="_blank" rel="noopener">HOT PEPPER</a>' +
      '</span>' +
    '</div>';

  document.body.insertBefore(navEl, document.body.firstChild);
  document.body.insertBefore(header, document.body.firstChild);

  /* ---- footer ---- */
  var footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML =
    '<div class="wrap">' +
      '<div class="foot-top">' +
        '<div class="foot-brand">' +
          '<div class="name"><span class="grad">ALMA</span></div>' +
          '<p>Hair Doctor ALMA ／ ヘアドクターアルマ<br>滋賀県大津市際川4丁目14番20号B<br>JR唐崎駅 徒歩7分・駐車場あり</p>' +
        '</div>' +
        '<nav class="foot-nav">' +
          '<div class="foot-col"><h4>MENU</h4>' +
            '<a href="index.html#concept">Concept</a><a href="style.html">Style</a>' +
            '<a href="menu.html">Menu</a><a href="staff.html">Staff</a></div>' +
          '<div class="foot-col"><h4>INFO</h4>' +
            '<a href="salon.html">Salon / Access</a><a href="index.html#reviews">Reviews</a><a href="recruit.html">Recruit</a>' +
            '<a href="' + HPB + '" target="_blank" rel="noopener">HOT PEPPER</a>' +
            '<a href="' + RES + '" target="_blank" rel="noopener">WEB予約</a></div>' +
        '</nav>' +
      '</div>' +
      '<div class="foot-bottom">' +
        '<span>© <span data-year></span> Hair Doctor ALMA. All rights reserved.</span>' +
        '<span class="foot-sns">' +
          '<a href="' + IG + '" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg></a>' +
          '<a href="' + HPB + '" target="_blank" rel="noopener" aria-label="HOT PEPPER"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7h16M4 12h16M4 17h10"/></svg></a>' +
        '</span>' +
      '</div>' +
    '</div>';
  document.body.appendChild(footer);

  /* ---- mobile sticky action bar (電話 / WEB予約) ---- */
  var bar = document.createElement('div');
  bar.className = 'mobile-bar';
  bar.innerHTML =
    '<a class="mb-tel" href="tel:0775780081"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg><span>電話する</span></a>' +
    '<a class="mb-res" href="' + RES + '" target="_blank" rel="noopener"><span>WEB予約</span><span class="ar">→</span></a>';
  document.body.appendChild(bar);
})();
