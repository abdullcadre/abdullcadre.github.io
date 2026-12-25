// Demonstração: o que se escreve na lista aparece no documento.
(function () {
  var demo = document.querySelector('.demo');
  if (!demo) return;
  var rows = [].slice.call(demo.querySelectorAll('tbody tr'));
  var certs = [].slice.call(demo.querySelectorAll('.cert'));

  function current() {
    return rows.filter(function (r) { return r.querySelector('[type=radio]').checked; })[0];
  }

  function draw() {
    var row = current();
    var text = row.querySelectorAll('[type=text]');
    var name = text[0].value.trim(), course = text[1].value.trim();
    rows.forEach(function (r) { r.classList.toggle('on', r === row); });
    demo.querySelectorAll('[data-f=name]').forEach(function (e) { e.textContent = name || '{{nome}}'; });
    demo.querySelectorAll('[data-f=course]').forEach(function (e) { e.textContent = course || '{{curso}}'; });
    demo.querySelectorAll('[data-f=number]').forEach(function (e) { e.textContent = '2026-00' + (rows.indexOf(row) + 1); });
    demo.querySelector('[data-f=file]').textContent =
      [name, course].filter(Boolean).join('_').replace(/[\\/:*?"<>|]/g, '').replace(/\s+/g, '_') + '.pdf';
  }

  rows.forEach(function (r) {
    r.addEventListener('focusin', function (e) {
      if (e.target.type === 'text') { r.querySelector('[type=radio]').checked = true; draw(); }
    });
    r.addEventListener('input', draw);
  });
  demo.querySelectorAll('[name=modelo]').forEach(function (i) {
    i.addEventListener('change', function () {
      certs.forEach(function (c) { c.hidden = c.dataset.t !== i.value; });
    });
    if (i.checked) i.dispatchEvent(new Event('change'));
  });
  draw();
})();
