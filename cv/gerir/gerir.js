/* Gestor do CV. Guarda o rascunho neste navegador; "Guardar no site" escreve cv/cv-data.js na pasta do portfólio. */
window.startCV = function () {
  const { tx, on, esc, period } = window.CV, KEY = 'cv-draft', $ = s => document.querySelector(s);
  const U = {
    pt: { title: 'Gerir CV', same: 'Igual ao publicado', dirty: 'Rascunho guardado neste navegador, por publicar', save: 'Guardar no site', print: 'Imprimir', wm: 'Marca de água', edit: 'Editar', see: 'Ver folha', add: 'Adicionar', up: 'Subir', down: 'Descer', hide: 'Esconder do CV', show: 'Mostrar no CV', del: 'Apagar', gone: 'Apagado.', undo: 'Desfazer', empty: 'Ainda não há nada aqui.', miss: 'Falta em português', hidden: 'Escondido', pages: n => n === 1 ? '1 folha A4' : n + ' folhas A4', pick: 'Escolher imagem', untitled: 'Sem título',
      lang: 'Está a editar o CV em português. Para o inglês, use o botão de idioma no topo.', missAll: n => n === 1 ? 'Falta 1 tradução para inglês.' : `Faltam ${n} traduções para inglês.`,
      connected: 'Pasta ligada. Escolha outra vez a imagem.', saved: 'Guardado em cv/cv-data.js. Siga para Publicar.', dl: 'Descarregado: ponha cv-data.js na pasta cv do portfólio.', bad: 'Essa pasta não é a do portfólio. Escolha abdullcadre.github.io.', fail: 'Não foi possível guardar. Tente outra vez.', nofs: 'Este navegador não grava em pastas. Use o Chrome ou o Edge no computador.', img: 'Imagem gravada em certificates.', copied: 'Comando copiado.', reset: 'Voltou ao CV publicado.' },
    en: { title: 'Manage CV', same: 'Same as the published CV', dirty: 'Draft saved in this browser, not published yet', save: 'Save to site', print: 'Print', wm: 'Watermark', edit: 'Edit', see: 'View sheet', add: 'Add', up: 'Move up', down: 'Move down', hide: 'Hide from CV', show: 'Show in CV', del: 'Delete', gone: 'Deleted.', undo: 'Undo', empty: 'Nothing here yet.', miss: 'Missing in English', hidden: 'Hidden', pages: n => n === 1 ? '1 A4 sheet' : n + ' A4 sheets', pick: 'Choose image', untitled: 'Untitled',
      lang: 'You are editing the CV in English. For Portuguese, use the language button at the top.', missAll: n => n === 1 ? '1 text has no Portuguese version.' : `${n} texts have no Portuguese version.`,
      connected: 'Folder connected. Choose the image again.', saved: 'Saved to cv/cv-data.js. Continue in Publish.', dl: 'Downloaded: put cv-data.js in the cv folder of the portfolio.', bad: 'That is not the portfolio folder. Choose abdullcadre.github.io.', fail: 'Could not save. Try again.', nofs: 'This browser cannot write to folders. Use Chrome or Edge on a computer.', img: 'Image saved in certificates.', copied: 'Command copied.', reset: 'Back to the published CV.' }
  };
  const f = (k, pt, en, o) => Object.assign({ k, l: { pt, en } }, o), T = 1; // t: tem português e inglês; w: largura toda
  const S = [
    { id: 'profile', icon: 'user', n: ['Perfil', 'Profile'], one: T, fields: [f('name', 'Nome', 'Name', { w: 1 }), f('role', 'Profissão, uma por linha', 'Role, one per line', { t: 1, w: 1, area: 1 }), f('about', 'Sobre mim', 'About me', { t: 1, w: 1, area: 1 })] },
    { id: 'contacts', icon: 'contact', n: ['Contactos', 'Contact'], ti: x => [x.value], fields: [f('type', 'Tipo', 'Type', { opt: { place: ['Local', 'Place'], phone: ['Telefone', 'Phone'], email: ['Email', 'Email'], site: ['Site', 'Website'], linkedin: ['LinkedIn', 'LinkedIn'], github: ['GitHub', 'GitHub'] } }), f('value', 'Contacto', 'Contact', { t: 1, same: 1 })], blank: () => ({ type: 'phone', value: { pt: '', en: '' } }) },
    { id: 'skills', icon: 'layers', n: ['Habilidades', 'Skills'], ti: x => [x.name, x.items], fields: [f('name', 'Área', 'Area', { t: 1, same: 1, w: 1 }), f('items', 'Habilidades, separadas por vírgulas', 'Skills, separated by commas', { t: 1, same: 1, w: 1 })], blank: () => ({ name: { pt: '', en: '' }, items: { pt: '', en: '' } }) },
    { id: 'software', icon: 'monitor-smartphone', n: ['Softwares', 'Software'], ti: x => [x.name], fields: [f('name', 'Nome', 'Name', { w: 1 })], blank: () => ({ name: '' }) },
    { id: 'certificates', icon: 'award', n: ['Certificados', 'Certificates'], ti: x => [x.name, [x.issuer, x.date].filter(Boolean).join(', ')], fields: [f('name', 'Certificado', 'Certificate', { t: 1, same: 1, w: 1 }), f('issuer', 'Entidade', 'Issuer'), f('date', 'Ano', 'Year'), f('url', 'Link ou imagem', 'Link or image', { w: 1, file: 1 })], blank: () => ({ name: { pt: '', en: '' }, issuer: '', date: String(new Date().getFullYear()), url: '' }) },
    { id: 'awards', icon: 'trophy', n: ['Prémios', 'Awards'], ti: x => [x.name, x.place], fields: [f('name', 'Prémio', 'Award', { t: 1, w: 1 }), f('place', 'Local e ano', 'Place and year', { t: 1, same: 1, w: 1 }), f('url', 'Link', 'Link', { w: 1 })], blank: () => ({ name: { pt: '', en: '' }, place: { pt: '', en: '' }, url: '' }) },
    { id: 'languages', icon: 'languages', n: ['Idiomas', 'Languages'], ti: x => [x.name], fields: [f('name', 'Idioma', 'Language', { t: 1, w: 1 })], blank: () => ({ name: { pt: '', en: '' } }) },
    { id: 'projects', icon: 'app-window', n: ['Projectos', 'Projects'], ti: x => [x.name, x.platform], fields: [f('name', 'Nome', 'Name'), f('platform', 'Plataforma', 'Platform', { t: 1, same: 1 }), f('text', 'Descrição', 'Description', { t: 1, w: 1, area: 1 }), f('url', 'Link', 'Link', { t: 1, same: 1, w: 1 })], blank: () => ({ name: '', platform: { pt: '', en: '' }, text: { pt: '', en: '' }, url: { pt: '', en: '' } }) },
    { id: 'experience', icon: 'briefcase', n: ['Experiência', 'Experience'], ti: (x, l) => [x.role, [tx(x.org, l), period(x, l)].filter(Boolean).join(' · ')], fields: [f('role', 'Cargo', 'Role', { t: 1, w: 1 }), f('org', 'Empresa e local', 'Company and place', { t: 1, same: 1, w: 1 }), f('start', 'Início', 'Start', { month: 1 }), f('end', 'Fim', 'End', { month: 1, now: 1 }), f('points', 'O que fez, um ponto por linha', 'What you did, one point per line', { t: 1, w: 1, area: 1 })], blank: () => ({ role: { pt: '', en: '' }, org: { pt: '', en: '' }, start: '', end: '', points: { pt: '', en: '' } }) },
    { id: 'education', icon: 'graduation-cap', n: ['Formação', 'Education'], ti: x => [x.title, x.date], fields: [f('title', 'Curso', 'Course', { t: 1, w: 1 }), f('place', 'Instituição', 'Institution', { t: 1, same: 1 }), f('date', 'Ano', 'Year'), f('note', 'Nota', 'Note', { t: 1, w: 1, area: 1 })], blank: () => ({ title: { pt: '', en: '' }, place: { pt: '', en: '' }, date: '', note: { pt: '', en: '' } }) },
    { id: 'references', icon: 'users', n: ['Referências', 'References'], ti: x => [x.name, x.role], fields: [f('name', 'Nome', 'Name', { w: 1 }), f('role', 'Cargo e instituição', 'Role and institution', { t: 1, w: 1 }), f('email', 'Email', 'Email'), f('phone', 'Telefone', 'Phone')], blank: () => ({ name: '', role: { pt: '', en: '' }, email: '', phone: '' }) },
    { id: 'declaration', icon: 'file-check', n: ['Declaração', 'Declaration'], one: T, fields: [f('show', 'Mostrar a declaração', 'Show the declaration', { ck: 1, w: 1 }), f('signature', 'Incluir a assinatura', 'Include the signature', { ck: 1, w: 1 }), f('text', 'Texto', 'Text', { t: 1, w: 1, area: 1 })] },
    { id: 'publish', icon: 'upload', n: ['Publicar', 'Publish'], pub: 1 }
  ];
  const clone = x => JSON.parse(JSON.stringify(x));
  const same = (a, b) => { a = clone(a); b = clone(b); delete a.updated; delete b.updated; return JSON.stringify(a) === JSON.stringify(b); };
  let base = clone(window.CV_DATA), data = base, lang = 'pt', cur = 'profile', openI = -1, dir = null, timer, undo = null;
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && d.profile && d.updated > base.updated) data = d; } catch (e) { }
  data = clone(data);
  const t = () => U[lang], sec = () => S.find(s => s.id === cur), nm = s => s.n[lang === 'pt' ? 0 : 1], ic = n => `<i data-lucide="${n}" aria-hidden="true"></i>`, icons = () => window.lucide && lucide.createIcons();
  const other = () => lang === 'pt' ? 'en' : 'pt';

  // Só conta como falta o texto que não pode ficar igual nas duas línguas
  function missing(l) {
    let n = 0; const o = l === 'pt' ? 'en' : 'pt';
    S.forEach(s => s.fields && [].concat(data[s.id]).forEach(x => !x.hidden && s.fields.forEach(k => { if (k.t && !k.same && x[k.k] && x[k.k][o] && !x[k.k][l]) n++; })));
    return n;
  }
  function changed() {
    data.updated = new Date().toISOString();
    try { same(data, base) ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { }
    status(); clearTimeout(timer); timer = setTimeout(preview, 250);
  }
  function status() { const d = !same(data, base); $('#g-st').className = 'g-st' + (d ? ' dirty' : ''); $('#g-stt').textContent = d ? t().dirty : t().same; }

  // ---------- Pré-visualização ----------
  const frame = $('#g-frame');
  async function preview() {
    const w = frame.contentWindow; if (!w || !w.draw) return;
    const n = await w.draw(clone(data), lang, $('#g-wm').checked);
    $('#g-n').textContent = t().pages(n); fit();
  }
  function fit() {
    const b = $('#g-sz'), d = frame.contentDocument; if (!d || !d.body || !b.clientWidth) return;
    const h = Math.ceil(d.getElementById('a4').getBoundingClientRect().height) + 2, z = b.clientWidth / 794;
    frame.style.height = h + 'px'; frame.style.transform = `scale(${z})`; b.style.height = Math.round(h * z) + 'px';
  }
  async function print(l, wm, name) {
    const w = frame.contentWindow, old = document.title;
    await w.draw(clone(data), l, wm); await w.ready();
    document.title = w.document.title = name; w.focus(); w.print();
    setTimeout(() => { document.title = old; preview(); }, 1000);
  }

  // ---------- Formulário ----------
  function field(k, x, id) {
    const v = x[k.k], lb = k.l[lang], w = k.w ? ' w' : '';
    if (k.ck) return `<div class="g-fd${w}"><label class="g-ck"><input type="checkbox" data-k="${k.k}"${v ? ' checked' : ''}>${lb}</label></div>`;
    if (k.opt) return `<div class="g-fd${w}"><label for="${id}">${lb}</label><select id="${id}" data-k="${k.k}">${Object.keys(k.opt).map(o => `<option value="${o}"${o === v ? ' selected' : ''}>${k.opt[o][lang === 'pt' ? 0 : 1]}</option>`).join('')}</select></div>`;
    const val = k.t ? (v && v[lang]) || '' : v || '', alt = k.t ? (v && v[other()]) || '' : '', miss = k.t && !k.same && alt && !val;
    const at = `id="${id}" data-k="${k.k}"${k.t ? ' data-t' : ''}${alt && !val ? ` placeholder="${esc(alt)}"` : ''}`;
    const inp = k.area ? `<textarea ${at} rows="${k.k === 'about' || k.k === 'points' ? 4 : 3}">${esc(val)}</textarea>` : `<input ${at} type="${k.month ? 'month' : 'text'}" value="${esc(val)}"${k.now && !val ? ' disabled' : ''}>`;
    return `<div class="g-fd${w}"><label for="${id}">${lb}</label>${k.file ? `<div class="g-file">${inp}<button type="button" class="cv-btn" data-a="img">${ic('image')}${t().pick}</button></div>` : inp}${k.now ? `<label class="g-ck"><input type="checkbox" data-now${val ? '' : ' checked'}>${lang === 'pt' ? 'Trabalho actual' : 'Current job'}</label>` : ''}<span class="g-miss"${miss ? '' : ' hidden'}>${t().miss}</span></div>`;
  }
  function render() {
    const s = sec(), E = $('#g-form');
    $('#g-tabs').innerHTML = S.map(x => `<button type="button" role="tab" class="g-tab${x.pub ? ' pub' : ''}" data-s="${x.id}" aria-selected="${x.id === cur}" aria-controls="g-form">${ic(x.icon)}${nm(x)}</button>`).join('');
    if (s.pub) E.innerHTML = publish();
    else if (s.one) E.innerHTML = `<div class="g-h"><h2>${nm(s)}</h2></div><p class="g-hint">${t().lang}</p><div class="g-f solo" data-i="-1">${s.fields.map(k => field(k, data[s.id], 'f-' + k.k)).join('')}</div>`;
    else {
      const L = data[s.id];
      E.innerHTML = `<div class="g-h"><h2>${nm(s)}</h2><button type="button" class="cv-btn" data-a="add">${ic('plus')}${t().add}</button></div><p class="g-hint">${t().lang}</p>` + (L.length ? `<ul class="g-list">${L.map((x, i) => {
        const h = s.ti(x, lang), op = i === openI, ti = tx(h[0], lang) || t().untitled, sub = [x.hidden && t().hidden, tx(h[1], lang)].filter(Boolean).join(' · ');
        const b = (a, n, lb, dis, c) => `<button type="button" class="g-ib${c || ''}" data-a="${a}" aria-label="${lb}: ${esc(ti)}" title="${lb}"${dis ? ' disabled' : ''}>${ic(n)}</button>`;
        return `<li class="g-it${op ? ' open' : ''}${x.hidden ? ' off' : ''}" data-i="${i}"><div class="g-row"><button type="button" class="g-ti" data-a="open" aria-expanded="${op}">${ic('chevron-right')}<span><b>${esc(ti)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span></button>${b('up', 'arrow-up', t().up, !i)}${b('down', 'arrow-down', t().down, i === L.length - 1)}${b('hide', x.hidden ? 'eye-off' : 'eye', x.hidden ? t().show : t().hide)}${b('del', 'trash-2', t().del, 0, ' del')}</div>${op ? `<div class="g-f">${s.fields.map(k => field(k, x, `f-${i}-${k.k}`)).join('')}</div>` : ''}</li>`;
      }).join('')}</ul>` : `<div class="g-empty">${t().empty}</div>`);
    }
    icons();
  }
  const CMD = 'cd C:\\Users\\abdul.cadre\\Downloads\\abdullcadre.github.io\ngit add cv certificates\ngit commit -m "chore: actualiza o CV"\ngit pull --rebase --autostash\ngit push';
  function publish() {
    const pt = lang === 'pt', n = missing(other()) + missing(lang), m = missing('en') ? U.pt.missAll(missing('en')) : '', m2 = missing('pt') ? U.en.missAll(missing('pt')) : '';
    const b = (a, i, x, c) => `<button type="button" class="cv-btn${c || ''}" data-a="${a}">${ic(i)}${x}</button>`;
    return `<div class="g-h"><h2>${pt ? 'Publicar' : 'Publish'}</h2></div>${n ? `<p class="g-hint">${pt ? m || 'Há textos só em inglês.' : m2 || 'Some texts are only in Portuguese.'}</p>` : ''}<ol class="g-steps">
<li><div><h3>${pt ? 'Guardar no site' : 'Save to the site'}</h3><p>${pt ? 'Na primeira vez, escolha a pasta abdullcadre.github.io do seu computador.' : 'The first time, choose the abdullcadre.github.io folder on your computer.'}</p><div class="g-bt">${b('save', 'save', t().save, ' pri')}</div></div></li>
<li><div><h3>${pt ? 'Guardar os dois PDF' : 'Save both PDFs'}</h3><p>${pt ? 'Na janela de impressão, escolha “Guardar como PDF” e grave por cima do ficheiro com o mesmo nome, na pasta cv.' : 'In the print window, choose “Save as PDF” and replace the file with the same name in the cv folder.'}</p><div class="g-bt">${b('pdf-pt', 'file-down', pt ? 'PDF em português' : 'Portuguese PDF')}${b('pdf-en', 'file-down', pt ? 'PDF em inglês' : 'English PDF')}</div></div></li>
<li><div><h3>${pt ? 'Enviar para o GitHub' : 'Push to GitHub'}</h3><p>${pt ? 'O site muda um ou dois minutos depois.' : 'The site changes a minute or two later.'}</p><pre>${esc(CMD)}</pre><div class="g-bt">${b('copy', 'copy', pt ? 'Copiar comando' : 'Copy command')}</div></div></li></ol>
<p class="g-note">${pt ? 'Quem abrir esta página pode mexer só na sua própria cópia. O site só muda com o seu push.' : 'Anyone who opens this page only changes their own copy. The site changes only when you push.'}</p>${same(data, base) ? '' : `<div class="g-bt" style="margin-top:12px">${b('reset', 'rotate-ccw', pt ? 'Voltar ao CV publicado' : 'Go back to the published CV')}</div>`}`;
  }

  // ---------- Pasta do site ----------
  const db = (m, fn) => new Promise((ok, no) => { const r = indexedDB.open('cv-gestor', 1); r.onupgradeneeded = () => r.result.createObjectStore('h'); r.onerror = () => no(r.error); r.onsuccess = () => { const q = fn(r.result.transaction('h', m).objectStore('h')); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); }; });
  if (window.showDirectoryPicker) db('readonly', s => s.get('dir')).then(h => { dir = h || null; }).catch(() => { });
  async function folder() {
    if (dir && await dir.queryPermission({ mode: 'readwrite' }) !== 'granted' && await dir.requestPermission({ mode: 'readwrite' }) !== 'granted') dir = null;
    if (!dir) {
      const h = await showDirectoryPicker({ id: 'portfolio', mode: 'readwrite' });
      try { await (await h.getDirectoryHandle('cv')).getFileHandle('cv-render.js'); } catch (e) { toast(t().bad); return null; }
      dir = h; db('readwrite', s => s.put(h, 'dir')).catch(() => { });
    }
    return dir;
  }
  async function write(d, name, content) { const w = await (await d.getFileHandle(name, { create: true })).createWritable(); await w.write(content); await w.close(); }
  async function save() {
    data.updated = new Date().toISOString(); // mais recente que o publicado, para o rascunho prevalecer até ao push
    const txt = 'window.CV_DATA = ' + JSON.stringify(data, null, 2) + ';\n';
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { }
    if (!window.showDirectoryPicker) {
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/javascript' })); a.download = 'cv-data.js'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); toast(t().dl); return;
    }
    try { const r = await folder(); if (!r) return; await write(await r.getDirectoryHandle('cv'), 'cv-data.js', txt); toast(t().saved); if (cur !== 'publish') { cur = 'publish'; render(); } }
    catch (e) { if (e.name !== 'AbortError') { dir = null; toast(t().fail); } }
  }
  async function image(i) {
    if (!window.showDirectoryPicker) return toast(t().nofs);
    try {
      const had = !!dir, r = await folder(); if (!r) return;
      if (!had) return toast(t().connected);
      const p = document.createElement('input'); p.type = 'file'; p.accept = 'image/*,.pdf';
      p.onchange = async () => {
        const g = p.files[0]; if (!g) return;
        const e = g.name.split('.').pop().toLowerCase(), n = g.name.replace(/\.[^.]+$/, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.' + e;
        try { await write(await r.getDirectoryHandle('certificates', { create: true }), n, g); data.certificates[i].url = 'certificates/' + n; render(); changed(); toast(t().img); } catch (x) { toast(t().fail); }
      };
      p.click();
    } catch (e) { if (e.name !== 'AbortError') toast(t().fail); }
  }

  let tt;
  function toast(m, u) { undo = u || null; $('#g-tm').textContent = m; $('#g-undo').hidden = !u; $('#g-undo').textContent = t().undo; $('#g-toast').hidden = false; clearTimeout(tt); tt = setTimeout(() => { $('#g-toast').hidden = true; }, u ? 8000 : 5000); }
  $('#g-undo').onclick = () => { if (undo) undo(); $('#g-toast').hidden = true; };

  // ---------- Acções ----------
  $('#g-tabs').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (!b) return; cur = b.dataset.s; openI = -1; render(); const n = $(`[data-s="${cur}"]`); n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest', inline: 'center' }); });
  $('#g-tabs').addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; const i = S.findIndex(s => s.id === cur); $(`[data-s="${S[(i + d + S.length) % S.length].id}"]`).click(); });
  $('#g-form').addEventListener('input', e => {
    const x = e.target, w = x.closest('[data-i]'); if (!w) return;
    const i = +w.dataset.i, o = i < 0 ? data[cur] : data[cur][i], k = x.dataset.k;
    if ('now' in x.dataset) { const m = x.closest('.g-fd').querySelector('[data-k]'); m.disabled = x.checked; if (x.checked) { m.value = ''; o.end = ''; } else { const d = new Date(); m.value = o.end = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; } }
    else if (!k) return;
    else if (x.type === 'checkbox') o[k] = x.checked;
    else if ('t' in x.dataset) { o[k] = Object.assign({ pt: '', en: '' }, typeof o[k] === 'object' ? o[k] : {}); o[k][lang] = x.value; const fd = sec().fields.find(q => q.k === k); x.closest('.g-fd').querySelector('.g-miss').hidden = !(!fd.same && o[k][other()] && !x.value); }
    else o[k] = x.value;
    if (i >= 0) { const h = sec().ti(o, lang), b = w.querySelector('.g-ti b'), s = w.querySelector('.g-ti small'); b.textContent = tx(h[0], lang) || t().untitled; if (s) s.textContent = tx(h[1], lang); }
    changed();
  });
  $('#g-form').addEventListener('click', e => {
    const b = e.target.closest('[data-a]'); if (!b) return;
    const a = b.dataset.a, w = b.closest('[data-i]'), i = w ? +w.dataset.i : -1, L = data[cur];
    const again = (j, act) => { const n = $(`#g-form [data-i="${j}"] [data-a="${act}"]`); if (n) (n.disabled ? $(`#g-form [data-i="${j}"] .g-ti`) : n).focus(); };
    if (a === 'open') { openI = openI === i ? -1 : i; render(); again(i, 'open'); return; }
    if (a === 'add') { L.unshift(sec().blank()); openI = 0; render(); $('#g-form [data-i="0"] [data-k]').focus(); return changed(); }
    if (a === 'up' || a === 'down') { const j = i + (a === 'up' ? -1 : 1); L.splice(j, 0, L.splice(i, 1)[0]); openI = openI === i ? j : openI === j ? i : openI; render(); again(j, a); return changed(); }
    if (a === 'hide') { if (L[i].hidden) delete L[i].hidden; else L[i].hidden = true; render(); again(i, a); return changed(); }
    if (a === 'del') { const x = L.splice(i, 1)[0], c = cur; openI = -1; render(); changed(); return toast(t().gone, () => { data[c].splice(i, 0, x); cur = c; render(); changed(); }); }
    if (a === 'img') return image(i);
    if (a === 'save') return save();
    if (a === 'pdf-pt' || a === 'pdf-en') { const l = a.slice(4); return print(l, true, 'Abdul-Cadre-CV-' + l.toUpperCase()); }
    if (a === 'copy') return navigator.clipboard.writeText(CMD).then(() => toast(t().copied), () => toast(t().fail));
    if (a === 'reset') { const old = data; data = clone(base); render(); changed(); return toast(t().reset, () => { data = old; render(); changed(); }); }
  });
  $('#g-save').onclick = save;
  const doPrint = () => print(lang, $('#g-wm').checked, 'Abdul-Cadre-CV-' + lang.toUpperCase());
  $('#g-print').onclick = doPrint;
  addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey) { const k = e.key.toLowerCase(); if (k === 'p') { e.preventDefault(); doPrint(); } if (k === 's') { e.preventDefault(); save(); } } });
  $('#g-wm').onchange = preview;
  document.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { $('#g').dataset.view = b.dataset.v; document.querySelectorAll('[data-v]').forEach(x => x.setAttribute('aria-pressed', x === b)); fit(); });
  addEventListener('resize', fit);
  frame.addEventListener('load', preview);
  CVShell.onLang(l => { lang = l; $('#g-t').textContent = t().title; document.title = t().title + ' | Abdul Cadre'; $('#g-savet').textContent = t().save; $('#g-printt').textContent = t().print; $('#g-wmt').textContent = t().wm; $('[data-v=edit]').textContent = t().edit; $('[data-v=see]').textContent = t().see; status(); render(); preview(); });
};
