/* Phần dùng chung: đầu trang, chân trang, giỏ hàng, thẻ sản phẩm. */
(function () {
  var S = window.SHOP, CATS = window.CATS, P = window.PRODUCTS;
  var TINTS = ['#FEE2E2', '#FEF3C7', '#DCFCE7', '#DBEAFE', '#F3E8FF', '#FCE7F3'];
  var ICON_BAG = '<svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#71717A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 7h12l-1 13H7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>';
  var ICON_CART = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6"/></svg>';
  var SOON = 'Trang này sẽ hoàn thiện ở bản chính thức';
  var CART_KEY = 'shop_cart';

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function money(n) { return n.toLocaleString('vi-VN') + 'đ'; }
  function byId(id) { for (var i = 0; i < P.length; i++) if (P[i].id === +id) return P[i]; return null; }
  function cat(slug) { for (var i = 0; i < CATS.length; i++) if (CATS[i].slug === slug) return CATS[i]; return null; }
  function final(p) { return p.sale || p.price; }
  function off(p) { return p.sale ? Math.round((1 - p.sale / p.price) * 100) : 0; }
  function param(k) { return new URLSearchParams(location.search).get(k); }

  /* Khung ảnh sản phẩm 1:1. Khi có ảnh thật: thêm thuộc tính image vào sản phẩm. */
  function pic(p, opts) {
    opts = opts || {};
    var tint = TINTS[(p.id + (opts.shift || 0)) % TINTS.length];
    var inner = p.image && !opts.shift ? '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy" width="500" height="500">'
      : ICON_BAG + '<span class="size">' + (opts.label || 'Ảnh 1000 × 1000') + '</span>';
    return '<div class="pic ph" style="background:' + tint + '">' + inner +
      (opts.badge && off(p) ? '<span class="off">-' + off(p) + '%</span>' : '') + '</div>';
  }

  function card(p) {
    return '<div class="prod"><a href="san-pham.html?id=' + p.id + '">' + pic(p, { badge: true }) +
      '<span class="name">' + esc(p.name) + '</span></a>' +
      '<div><span class="price">' + money(final(p)) + '</span>' + (p.sale ? '<s>' + money(p.price) + '</s>' : '') + '</div>' +
      '<span class="meta">★ ' + p.rating + ' · Đã bán ' + p.sold + '</span>' +
      '<button type="button" data-add="' + p.id + '">Thêm vào giỏ</button></div>';
  }

  /* ----- Giỏ hàng (lưu trên trình duyệt) ----- */
  function getCart() { try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch (e) { return {}; } }
  function setCart(c) { localStorage.setItem(CART_KEY, JSON.stringify(c)); updateCount(); }
  function cartCount() { var c = getCart(), n = 0; for (var k in c) n += c[k]; return n; }
  function cartItems() {
    var c = getCart(), out = [];
    for (var k in c) { var p = byId(k); if (p && c[k] > 0) out.push({ p: p, q: c[k] }); }
    return out;
  }
  function addCart(id, q) { var c = getCart(); c[id] = (c[id] || 0) + (q || 1); setCart(c); toast('Đã thêm vào giỏ hàng'); }
  function updateCount() {
    var n = cartCount();
    document.querySelectorAll('[data-count]').forEach(function (el) { el.textContent = n; el.style.display = n ? '' : 'none'; });
  }

  var tt;
  function toast(m) {
    var t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = m; t.classList.add('show'); clearTimeout(tt);
    tt = setTimeout(function () { t.classList.remove('show'); }, 1800);
  }

  /* ----- Đầu trang & chân trang ----- */
  function renderHeader(page) {
    var el = document.getElementById('site-header'); if (!el) return;
    var menu = window.MENU.map(function (m) {
      return '<a href="' + m.href + '"' + (m.key === page ? ' class="on"' : '') + (m.soon ? ' data-soon' : '') + '>' + m.label + '</a>';
    }).join('');
    var drop = CATS.map(function (c) { return '<a href="danh-muc.html?cat=' + c.slug + '">' + c.name + '</a>'; }).join('');
    el.outerHTML =
      '<div class="topbar"><div class="wrap"><span>' + S.welcome + ' · Hotline: ' + S.phone + '</span>' +
      '<div><a href="#" data-soon>Theo dõi đơn hàng</a><a href="#" data-soon>Đăng nhập</a><a href="#" data-soon>Đăng ký</a></div></div></div>' +
      '<header class="site"><div class="wrap head">' +
      '<a href="index.html" class="logo">' + S.name + '</a>' +
      '<form class="search" action="danh-muc.html" method="get" role="search"><label for="q" class="sr">Tìm sản phẩm</label>' +
      '<input id="q" name="q" placeholder="' + S.searchHint + '" value="' + esc(param('q') || '') + '"><button type="submit">Tìm</button></form>' +
      '<a href="gio-hang.html" class="cart" aria-label="Giỏ hàng"><span style="color:var(--red);display:flex">' + ICON_CART + '</span><span class="label">Giỏ hàng</span><span class="badge" data-count>0</span></a>' +
      '</div><nav class="main" aria-label="Menu chính"><div class="wrap">' +
      '<div class="cat-btn" tabindex="0">☰ Danh mục sản phẩm<div class="cat-drop">' + drop + '</div></div>' + menu +
      '</div></nav></header>';
  }

  function renderFooter(page) {
    var el = document.getElementById('site-footer'); if (!el) return;
    el.outerHTML =
      '<footer class="site"><div class="wrap">' +
      '<div class="col"><strong class="brand">' + S.name + '</strong><span>Địa chỉ: ' + S.address + '</span><span>Hotline: ' + S.phone + '</span><span>Email: ' + S.email + '</span><span>Fanpage / Zalo: ' + S.social + '</span></div>' +
      '<div class="col"><strong>Hỗ trợ khách hàng</strong><a href="#" data-soon>Hướng dẫn mua hàng</a><a href="#" data-soon>Chính sách đổi trả</a><a href="#" data-soon>Chính sách vận chuyển</a></div>' +
      '<div class="col"><strong>Về chúng tôi</strong><a href="#" data-soon>Giới thiệu</a><a href="#" data-soon>Tin tức</a><a href="lien-he.html">Liên hệ</a></div>' +
      '<div class="col"><strong>Thanh toán</strong><div class="pay"><span>COD (thanh toán khi nhận hàng)</span><span>Chuyển khoản</span></div></div>' +
      '</div></footer>' +
      '<nav class="bottom-nav" aria-label="Điều hướng nhanh">' +
      '<a href="index.html"' + (page === 'home' ? ' class="on"' : '') + '><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 11l9-8 9 8v10H3z"/></svg>Trang chủ</a>' +
      '<a href="danh-muc.html"' + (page === 'shop' ? ' class="on"' : '') + '><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>Danh mục</a>' +
      '<a href="gio-hang.html"' + (page === 'cart' ? ' class="on"' : '') + '>' + ICON_CART + '<span class="dot" data-count>0</span>Giỏ hàng</a>' +
      '<a href="#" data-soon><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>Tài khoản</a>' +
      '</nav>';
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-add]');
    if (a) { addCart(+a.getAttribute('data-add'), 1); return; }
    var s = e.target.closest('[data-soon]');
    if (s) { e.preventDefault(); toast(SOON); }
  });

  var page = document.body.getAttribute('data-page');
  renderHeader(page);
  renderFooter(page);
  updateCount();

  window.Shop = { esc: esc, money: money, byId: byId, cat: cat, final: final, off: off, param: param, pic: pic, card: card,
    getCart: getCart, setCart: setCart, cartItems: cartItems, addCart: addCart, toast: toast, TINTS: TINTS };
})();
