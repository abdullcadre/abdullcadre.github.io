// Demonstração: a mesma disposição da aplicação (PostRenderer.bas), desenhada num canvas.
(function () {
  var demo = document.querySelector('.demo');
  if (!demo) return;
  var S = 1080, CARD = 950.4, ACCENT = '#FF7A45', MARK = '#FFD43B', SANS = 'Onest, sans-serif', SERIF = 'Georgia, "Times New Roman", serif';
  var canvas = demo.querySelector('canvas'), c = canvas.getContext('2d');
  var text = demo.querySelector('#frase'), box = demo.querySelector('.words');
  var seal = new Image(), here = document.currentScript.src;
  var on = demo.dataset.hi.split(',').map(Number);

  function value(name) { return demo.querySelector('[name=' + name + ']:checked').value; }
  function words() { return text.value.split(/\s+/).filter(Boolean); }
  // A pontuação do fim não é destacada, como na aplicação
  function core(w) { return w.replace(/[.,;:!?)\]}]+$/, '') || w; }

  function buildWords() {
    var list = words();
    on = on.filter(function (i) { return i < list.length; });
    box.textContent = '';
    list.forEach(function (w, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = core(w);
      b.setAttribute('aria-pressed', on.indexOf(i) >= 0);
      b.addEventListener('click', function () {
        var p = on.indexOf(i);
        if (p >= 0) on.splice(p, 1); else on.push(i);
        b.setAttribute('aria-pressed', p < 0);
        draw();
      });
      box.appendChild(b);
    });
  }

  function font(px, weight, family) { c.font = weight + ' ' + px + 'px ' + (family || SANS); }

  // Linhas de palavras: {t: texto, i: índice, x: posição}
  function layout(px, weight, family, max) {
    font(px, weight, family);
    var space = c.measureText(' ').width, lines = [], line = [], w = 0, i = 0;
    text.value.split('\n').forEach(function (para) {
      para.split(/\s+/).filter(Boolean).forEach(function (word) {
        var parts = [word], ww = c.measureText(word).width;
        if (ww > max) { // palavra maior do que a linha
          parts = []; var part = '';
          Array.from(word).forEach(function (ch) {
            if (part && c.measureText(part + ch).width > max) { parts.push(part); part = ''; }
            part += ch;
          });
          parts.push(part);
        }
        parts.forEach(function (p) {
          var pw = c.measureText(p).width;
          if (line.length && w + space + pw > max) { lines.push({ p: line, w: w }); line = []; w = 0; }
          var x = line.length ? w + space : 0;
          line.push({ t: p, i: i, x: x, w: pw });
          w = x + pw;
        });
        i++;
      });
      lines.push({ p: line, w: w }); line = []; w = 0;
    });
    return lines;
  }

  function label(t, x, y, px, weight, color, align, max) {
    font(px, weight);
    c.textAlign = align || 'left';
    c.fillStyle = color;
    if (max && c.measureText(t).width > max) {
      while (t && c.measureText(t + '…').width > max) t = t.slice(0, -1);
      t += '…';
    }
    c.fillText(t, x, y);
    var w = c.measureText(t).width;
    c.textAlign = 'left';
    return w;
  }

  // Selo: ícone badge-check do Lucide (ISC)
  function badge(x, y, r) {
    if (seal.complete && seal.naturalWidth) c.drawImage(seal, x - r * 1.27, y - r * 1.27, r * 2.54, r * 2.54);
  }

  function round(x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }

  function draw() {
    var style = +value('estilo'), g = c.createLinearGradient(0, 0, S, S), cols = value('fundo').split(',');
    cols.forEach(function (k, i) { g.addColorStop(i / (cols.length - 1), k); });
    c.fillStyle = g; c.fillRect(0, 0, S, S);

    var pad = [48, 72, 76][style], extra = [238, 330, 196][style], lead = style === 2 ? 1.2 : 1.38;
    var px = [52, 60, 96][style], weight = style === 2 ? 700 : 400, family = style === 1 ? SERIF : SANS;
    var lines, h;
    do {
      lines = layout(px, weight, family, CARD - 2 * pad);
      h = extra + lines.length * px * lead;
      if (h <= S * .96 || px <= 14) break;
      px = Math.max(14, px * .93);
    } while (true);

    var L = (S - CARD) / 2, T = (S - h) / 2, light = style === 1;
    var ink = light ? '#14171C' : '#fff', soft = light ? 'rgba(20,23,28,.67)' : 'rgba(255,255,255,.67)';
    round(L, T, CARD, h, style === 2 ? 0 : 36);
    c.fillStyle = ['rgba(23,33,45,.92)', '#FFF4E0', 'rgba(0,0,0,.55)'][style];
    c.fill();

    var name = demo.querySelector('#nome').value.trim(), user = demo.querySelector('#utilizador').value.trim(), top, w;
    if (style === 0) {
      c.fillStyle = ACCENT; c.beginPath(); c.arc(L + 102, T + 102, 54, 0, 7); c.fill();
      c.strokeStyle = '#fff'; c.lineWidth = 3.8; c.stroke();
      var ini = name.split(/\s+/).filter(Boolean).slice(0, 2).map(function (n) { return Array.from(n)[0]; }).join('').toUpperCase() || 'Q';
      label(ini, L + 102, T + 117, 43, 700, '#20110A', 'center');
      w = label(name, L + 182, T + 94, 40, 700, ink, 'left', CARD - 282);
      if (name) badge(L + 182 + w + 30, T + 80, 17);
      label(user, L + 182, T + 140, 32, 400, soft, 'left', CARD - 230);
      top = T + 190;
    } else if (style === 1) {
      c.textAlign = 'center'; c.fillStyle = ACCENT; c.font = '700 210px ' + SERIF; c.fillText('\u201C', S / 2, T + 196); c.textAlign = 'left';
      var y = T + h - 146;
      c.fillStyle = ACCENT; c.fillRect(S / 2 - 36, y - 2.5, 72, 5);
      w = label(name, S / 2, y + 58, 36, 700, ink, 'center', CARD - 200);
      if (name) badge(S / 2 + w / 2 + 28, y + 45, 15);
      label(user, S / 2, y + 100, 28, 400, soft, 'center', CARD - 144);
      top = T + 140;
    } else {
      c.fillStyle = ACCENT; c.fillRect(L + 40, T + 60, 10, h - 120);
      label(user, L + 76, T + h - 66, 32, 700, ACCENT, 'left', CARD - 152);
      top = T + 56;
    }

    lines.forEach(function (line, n) {
      var x0 = L + pad + (style === 1 ? (CARD - 2 * pad - line.w) / 2 : 0);
      var mid = top + (n + .5) * px * lead, base = mid + px * .35;
      font(px, weight, family);
      line.p.forEach(function (p, k) {
        var hot = on.indexOf(p.i) >= 0, x = x0 + p.x, t = p.t, cut = hot ? core(t) : t;
        c.fillStyle = ink;
        if (!hot) { c.fillText(t, x, base); return; }
        var cw = c.measureText(cut).width, next = line.p[k + 1];
        // duas palavras destacadas seguidas ficam unidas
        var join = cut === t && next && on.indexOf(next.i) >= 0 ? next.x - p.x : cw;
        if (light) {
          c.fillStyle = MARK;
          var first = !(k && on.indexOf(line.p[k - 1].i) >= 0 && core(line.p[k - 1].t) === line.p[k - 1].t);
          c.fillRect(first ? x - px * .12 : x - 1, mid - px * .6, (join > cw ? join + 1 : cw + px * .12) + (first ? px * .12 : 1), px * 1.22);
          c.fillStyle = '#14171C';
        } else c.fillStyle = style === 2 ? MARK : ACCENT;
        c.fillText(cut, x, base);
        c.fillStyle = ink;
        if (cut !== t) c.fillText(t.slice(cut.length), x + cw, base);
      });
    });
  }

  demo.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); });
  text.addEventListener('input', function () { buildWords(); draw(); });
  demo.querySelectorAll('input').forEach(function (i) { i.addEventListener('input', draw); });
  demo.querySelector('#descarregar').addEventListener('click', function () {
    canvas.toBlob(function (blob) {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'quotey.png';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
    }, 'image/png');
  });

  buildWords();
  draw();
  seal.onload = draw;
  seal.src = new URL('img/badge.svg', here).href;
  if (document.fonts) Promise.all([document.fonts.load('400 40px Onest'), document.fonts.load('700 40px Onest')]).then(draw);
})();
