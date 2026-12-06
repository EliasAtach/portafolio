/* Ébano & Sal — carrito de la versión estática (muestra). Guarda el carrito en el navegador. */
(function () {
  var KEY = 'eys-cart-v1';
  var ROOT = (document.currentScript && document.currentScript.dataset.root) || './';
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function save(c) { localStorage.setItem(KEY, JSON.stringify(c)); paintCount(); }
  function money(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
  function count(c) { return c.reduce(function (s, i) { return s + i.qty; }, 0); }
  function total(c) { return c.reduce(function (s, i) { return s + i.qty * i.price; }, 0); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]; }); }
  function paintCount() { var n = count(load()); document.querySelectorAll('[data-eys-count]').forEach(function (e) { e.textContent = n; }); }

  function toast(item) {
    var t = document.createElement('div'); t.className = 'eys-toast';
    t.innerHTML = (item.img ? '<img src="' + esc(item.img) + '" alt="">' : '') + '<div><strong>' + esc(item.name) + '</strong><br><span style="opacity:.8">' + esc(item.size) + ' · ' + money(item.price) + '</span><br><a href="' + ROOT + 'carrito/">Ver carrito</a></div>';
    document.body.appendChild(t); requestAnimationFrame(function () { t.classList.add('is-on'); });
    setTimeout(function () { t.classList.remove('is-on'); setTimeout(function () { t.remove(); }, 400); }, 3600);
  }

  // Ficha de producto: interceptar "Añadir al carrito".
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f.classList || !f.classList.contains('cart')) return;
    e.preventDefault();
    var vid = (f.querySelector('input[name="variation_id"]') || {}).value;
    var vars = JSON.parse(f.getAttribute('data-product_variations') || '[]');
    var v = vars.find(function (x) { return String(x.variation_id) === String(vid); });
    if (!v) { alert('Elige un tamaño.'); return; }
    var qty = Math.max(1, parseInt((f.querySelector('input.qty') || {}).value || '1', 10));
    var name = (document.querySelector('.product_title') || {}).textContent || 'Perfume';
    var size = Object.values(v.attributes)[0] || '';
    size = size.replace('-ml', '\u00a0ml');
    var gi = document.querySelector('.woocommerce-product-gallery__image img'); var img = gi ? gi.src : '';
    var c = load(); var key = vid;
    var ex = c.find(function (i) { return i.key === key; });
    if (ex) ex.qty += qty; else c.push({ key: key, name: name.trim(), size: size, price: v.display_price, qty: qty, img: img, url: location.pathname });
    save(c); toast({ name: name.trim(), size: size, price: v.display_price, img: img });
  }, true);

  // Página de carrito.
  function renderCart(el) {
    var c = load();
    if (!c.length) {
      el.innerHTML = '<div class="eys-empty"><p class="eys-lede">Tu carrito está vacío.</p><p><a class="button" href="' + ROOT + 'tienda/">Ver la colección</a></p></div>';
      return;
    }
    var rows = c.map(function (i, k) {
      return '<tr><td class="product-remove"><a href="#" class="remove" data-k="' + k + '" aria-label="Quitar">×</a></td>' +
        '<td class="product-thumbnail"><img src="' + esc(i.img) + '" alt=""></td>' +
        '<td class="product-name"><a href="' + esc(i.url) + '">' + esc(i.name) + ' – ' + esc(i.size) + '</a></td>' +
        '<td class="product-price">' + money(i.price) + '</td>' +
        '<td class="product-quantity"><div class="quantity"><input class="qty" type="number" min="1" value="' + i.qty + '" data-k="' + k + '"></div></td>' +
        '<td class="product-subtotal">' + money(i.price * i.qty) + '</td></tr>';
    }).join('');
    var t = total(c), envio = t >= 1500 ? 0 : 150;
    el.innerHTML = '<div class="woocommerce"><table class="shop_table cart" cellspacing="0"><thead><tr><th class="product-remove"></th><th class="product-thumbnail"></th><th>Producto</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<div class="cart-collaterals"><div class="cart_totals"><h2>Total del carrito</h2><table class="shop_table"><tr><th>Subtotal</th><td>' + money(t) + '</td></tr><tr><th>Envío</th><td>' + (envio ? money(envio) + ' <small>(gratis desde $1,500)</small>' : 'Gratis') + '</td></tr><tr class="order-total"><th>Total</th><td><strong>' + money(t + envio) + '</strong></td></tr></table>' +
      '<div class="wc-proceed-to-checkout"><a href="' + ROOT + 'finalizar-compra/" class="checkout-button button">Finalizar compra</a></div></div></div></div>';
    el.querySelectorAll('a.remove').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); var c = load(); c.splice(+a.dataset.k, 1); save(c); renderCart(el); }); });
    el.querySelectorAll('input.qty').forEach(function (q) { q.addEventListener('change', function () { var c = load(); c[+q.dataset.k].qty = Math.max(1, parseInt(q.value || '1', 10)); save(c); renderCart(el); }); });
  }

  // Página de pago.
  function renderCheckout(el) {
    var c = load();
    if (!c.length) { renderCart(el); return; }
    var t = total(c), envio = t >= 1500 ? 0 : 150;
    var items = c.map(function (i) { return '<tr><td>' + esc(i.name) + ' – ' + esc(i.size) + ' <strong>× ' + i.qty + '</strong></td><td>' + money(i.price * i.qty) + '</td></tr>'; }).join('');
    var field = function (id, label, type, ph, half) { return '<p class="form-row ' + (half ? 'form-row-half' : 'form-row-wide') + '"><label for="' + id + '">' + label + ' <abbr class="required">*</abbr></label><input class="input-text" id="' + id + '" type="' + (type || 'text') + '" required placeholder="' + (ph || '') + '"></p>'; };
    el.innerHTML = '<div class="woocommerce"><form class="checkout woocommerce-checkout eys-static-checkout">' +
      '<div class="col2-set"><div class="col-1"><h3>Detalles de envío</h3><div class="eys-grid2">' + field('n', 'Nombre', 'text', '', 1) + field('a', 'Apellidos', 'text', '', 1) + '</div>' +
      field('d', 'Dirección', 'text', 'Calle, número y colonia') + '<div class="eys-grid2">' + field('c', 'Ciudad', 'text', 'Ciudad de México', 1) + field('cp', 'Código postal', 'text', '06700', 1) + '</div>' +
      field('e', 'Correo electrónico', 'email', 'tu@correo.example') + field('t', 'Teléfono', 'tel', '55 0000 0000') + '</div></div>' +
      '<h3 id="order_review_heading">Tu pedido</h3><div id="order_review"><table class="shop_table woocommerce-checkout-review-order-table"><thead><tr><th>Producto</th><th>Subtotal</th></tr></thead><tbody>' + items + '</tbody><tfoot><tr><th>Envío</th><td>' + (envio ? money(envio) : 'Gratis') + '</td></tr><tr class="order-total"><th>Total</th><td><strong>' + money(t + envio) + '</strong></td></tr></tfoot></table>' +
      '<div id="payment"><ul class="payment_methods"><li><label><input type="radio" name="pm" checked> Tarjeta de crédito o débito</label></li><li><label><input type="radio" name="pm"> Transferencia o depósito</label></li><li><label><input type="radio" name="pm"> Pago en OXXO</label></li></ul>' +
      '<p class="eys-nota-small">Muestra de diseño: no se procesan pagos ni se guardan tus datos.</p><button type="submit" class="button" id="place_order">Realizar el pedido</button></div></div></form></div>';
    el.querySelectorAll('input[required]').forEach(function (inp) {
      inp.addEventListener('invalid', function () { inp.setCustomValidity(inp.validity.typeMismatch ? 'Escribe un correo válido.' : 'Completa este campo.'); });
      inp.addEventListener('input', function () { inp.setCustomValidity(''); });
    });
    el.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault(); var n = el.querySelector('#n').value;
      var pm = (el.querySelector('input[name=pm]:checked') || {}).parentNode; pm = pm ? pm.textContent.trim() : '';
      var resumen = '<table class="shop_table eys-thanks-table"><tbody>' + c.map(function (i) { return '<tr><td>' + esc(i.name) + ' – ' + esc(i.size) + ' × ' + i.qty + '</td><td>' + money(i.price * i.qty) + '</td></tr>'; }).join('') + '</tbody><tfoot><tr><th>Envío</th><td>' + (envio ? money(envio) : 'Gratis') + '</td></tr><tr><th>Total</th><td><strong>' + money(t + envio) + '</strong></td></tr><tr><th>Pago</th><td>' + esc(pm) + '</td></tr></tfoot></table>';
      var h1 = document.querySelector('main h1'); if (h1) h1.textContent = 'Pedido recibido';
      localStorage.removeItem(KEY); paintCount();
      el.innerHTML = '<div class="eys-thanks"><h2>¡Gracias' + (n ? ', ' + esc(n) : '') + '!</h2><p class="eys-lede">Tu pedido <strong>#EYS-' + (1040 + Math.floor(Math.random() * 900)) + '</strong> está confirmado. Te enviamos el detalle por correo y tu perfume sale en 24–48 h, con una muestra de regalo.</p>' + resumen + '<p class="eys-nota-small">(Muestra de diseño: no se realizó ningún cobro.)</p><p><a class="button eys-btn" href="' + ROOT + 'tienda/">Seguir comprando</a></p></div>';
      window.scrollTo(0, 0);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    paintCount();
    var cart = document.getElementById('eys-static-cart'); if (cart) renderCart(cart);
    var co = document.getElementById('eys-static-checkout'); if (co) renderCheckout(co);
  });
})();
/* Formulario de contacto (estático) */
document.addEventListener('submit', function (e) {
  var f = e.target; if (!f.classList || !f.classList.contains('eys-form')) return;
  e.preventDefault(); var n = (f.querySelector('[name=nombre]') || {}).value || '';
  var d = document.createElement('div'); d.className = 'eys-ok';
  d.innerHTML = '<strong>¡Gracias' + (n ? ', ' + n.replace(/[<>&]/g, '') : '') + '!</strong><br>Te respondemos en menos de 24 horas. <em>(Muestra: este formulario no envía datos.)</em>';
  f.replaceWith(d);
});
