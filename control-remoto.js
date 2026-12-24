/* Control remoto: flechas, OK y Atrás. */
(function () {
  var inicio = location.href;
  var SELECTOR = 'a[href],button,input,select,textarea,[tabindex],[onclick]';

  function visibles() {
    var todos = document.querySelectorAll(SELECTOR), lista = [], i, c;
    for (i = 0; i < todos.length; i++) {
      c = todos[i].getBoundingClientRect();
      if (c.width && c.height && !todos[i].disabled && todos[i].getAttribute('tabindex') !== '-1') lista.push(todos[i]);
    }
    return lista;
  }
  function enfocar(el) {
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
    el.focus();
  }
  function centro(el) {
    var c = el.getBoundingClientRect();
    return { x: c.left + c.width / 2, y: c.top + c.height / 2 };
  }
  function mover(dx, dy) {
    var lista = visibles(), actual = document.activeElement, mejor = null, menor = Infinity, i, a, b, avance, desvio;
    if (!lista.length) return;
    if (lista.indexOf(actual) < 0) { enfocar(lista[0]); return; }
    a = centro(actual);
    for (i = 0; i < lista.length; i++) {
      if (lista[i] === actual) continue;
      b = centro(lista[i]);
      avance = (b.x - a.x) * dx + (b.y - a.y) * dy;
      desvio = Math.abs(dx ? b.y - a.y : b.x - a.x);
      if (avance > 1 && avance + desvio * 2 < menor) { menor = avance + desvio * 2; mejor = lista[i]; }
    }
    if (mejor) enfocar(mejor);
  }
  function volver() {
    if (window.alVolver && window.alVolver()) return;
    if (location.href !== inicio) history.back();
    else window.close();
  }

  document.addEventListener('keydown', function (e) {
    var k = e.keyCode, el = document.activeElement;
    var escribe = el && /^(INPUT|TEXTAREA)$/.test(el.tagName);
    if (escribe && (k === 37 || k === 39 || (k === 8 && el.value))) return;
    if (k === 37) mover(-1, 0);
    else if (k === 39) mover(1, 0);
    else if (k === 38) mover(0, -1);
    else if (k === 40) mover(0, 1);
    else if (k === 13 && el && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA|BODY)$/.test(el.tagName)) el.click();
    else if (k === 8 || k === 27) volver(); /* 27 (Esc) sirve para probar en la PC */
    else return;
    e.preventDefault();
  });
  window.addEventListener('load', function () {
    var lista = visibles();
    if (lista.length) enfocar(lista[0]);
  });
})();
