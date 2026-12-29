/* Desenha o CV a partir de cv-data.js: no ecrã (screen) e em folhas A4 (a4). */
(function () {
  const L = {
    pt: { about: 'Sobre mim', projects: 'Projectos', experience: 'Experiência profissional', education: 'Formação académica', references: 'Referências', declaration: 'Declaração', contacts: 'Contactos', skills: 'Habilidades', software: 'Softwares', certificates: 'Certificados', awards: 'Prémios', languages: 'Idiomas', cont: '(continuação)', now: 'actual', and: ' e ', open: 'Abrir página', print: 'Imprimir', pdf: 'Descarregar PDF', m: ['Jan.', 'Fev.', 'Mar.', 'Abr.', 'Mai.', 'Jun.', 'Jul.', 'Ago.', 'Set.', 'Out.', 'Nov.', 'Dez.'] },
    en: { about: 'About me', projects: 'Projects', experience: 'Work experience', education: 'Education', references: 'References', declaration: 'Declaration', contacts: 'Contact', skills: 'Skills', software: 'Software', certificates: 'Certificates', awards: 'Awards', languages: 'Languages', cont: '(continued)', now: 'present', and: ' and ', open: 'Open Page', print: 'Print', pdf: 'Download PDF', m: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] }
  };
  const ICON = { about: 'user', projects: 'app-window', experience: 'briefcase', education: 'graduation-cap', references: 'users', declaration: 'file-check', contacts: 'contact', skills: 'layers', software: 'monitor-smartphone', certificates: 'award', awards: 'trophy', languages: 'languages' };
  const CT = { place: 'map-pin', phone: 'phone', email: 'mail', site: 'globe', linkedin: 'briefcase-business', github: 'code-xml' };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Texto na língua pedida; se faltar a tradução, usa a outra
  const tx = (v, l) => v && typeof v === 'object' ? (v[l] || v[l === 'pt' ? 'en' : 'pt'] || '') : (v || '');
  const lines = s => String(s).split('\n').map(x => x.trim()).filter(Boolean);
  const on = list => (list || []).filter(x => !x.hidden);
  const icon = n => `<i data-lucide="${n}" aria-hidden="true"></i>`;
  function url(u, base) {
    u = String(u || '').trim();
    if (!u) return '';
    if (/^(https?:|mailto:|tel:)/i.test(u)) return u;
    if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return '';
    return base + u.replace(/^\/+/, '');
  }
  const link = (u, t) => u ? `<a href="${esc(u)}"${/^http/.test(u) ? ' target="_blank" rel="noopener"' : ''}>${esc(t)}</a>` : esc(t);
  const tel = p => 'tel:' + String(p).replace(/[^\d+]/g, '');
  function contact(c, l) {
    const v = tx(c.value, l);
    const u = { phone: tel(v), email: 'mailto:' + v, site: 'https://' + v.replace(/^https?:\/\//, ''), linkedin: 'https://www.' + v.replace(/^https?:\/\/(www\.)?|^www\./, ''), github: 'https://' + v.replace(/^https?:\/\//, '') }[c.type];
    return `<li>${icon(CT[c.type] || 'link')}<span>${link(u, v)}</span></li>`;
  }
  function period(e, l) {
    const f = s => { const p = String(s || '').split('-'); return p.length > 1 ? [L[l].m[p[1] - 1] || '', p[0]] : ['', p[0]]; };
    if (!e.start) return e.end ? f(e.end).join(' ').trim() : '';
    const a = f(e.start), b = e.end ? f(e.end) : null;
    if (!b) return a.join(' ').trim() + ' – ' + L[l].now;
    if (e.start === e.end) return a.join(' ').trim();
    return (a[1] === b[1] ? a[0] : a.join(' ').trim()) + ' – ' + b.join(' ').trim();
  }
  function langs(d, l) {
    const n = on(d.languages).map(x => tx(x.name, l)).filter(Boolean);
    const s = n.length > 1 ? n.slice(0, -1).join(', ') + L[l].and + n[n.length - 1] : (n[0] || '');
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  const certMeta = c => [c.issuer, c.date].filter(Boolean).join(', ');
  const shortUrl = u => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

  // ---------- Ecrã: o CV dentro do portfólio ----------
  const top = l => `<div class="cv-top"><h1>Curriculum Vitae</h1><div class="cv-act"><button type="button" class="cv-btn" id="cv-print">${icon('printer')}${L[l].print}</button><a class="cv-btn pri" href="Abdul-Cadre-CV-${l.toUpperCase()}.pdf" download>${icon('download')}${L[l].pdf}</a></div></div>`;
  function screen(d, l, o) {
    const t = L[l], b = o.base, h = k => `<h2><span class="cv-ic">${icon(ICON[k])}</span>${t[k]}</h2>`;
    const sec = (k, has, html) => has ? `<section>${h(k)}${html}</section>` : '';
    const kv = a => `<div class="cv-kv cv-in">${a.join('')}</div>`;
    const tl = (title, sub, date, now, pts, note) => `<li${now ? ' class="now"' : ''}><div class="cv-jh"><h3>${esc(title)}</h3><span class="cv-d">${esc(date)}</span></div><p class="cv-m">${esc(sub)}</p>${pts.length ? `<ul class="cv-bl">${pts.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}${note ? `<p>${esc(note)}</p>` : ''}</li>`;
    const S = on(d.skills), W = on(d.software), C = on(d.certificates), A = on(d.awards), G = on(d.languages), P = on(d.projects), X = on(d.experience), E = on(d.education), R = on(d.references), dec = d.declaration;
    const left2 = sec('certificates', C.length, kv(C.map(c => `<div><b>${link(url(c.url, b), tx(c.name, l))}</b><span>${esc(certMeta(c))}</span></div>`))) + sec('awards', A.length, kv(A.map(a => `<div><b>${esc(tx(a.name, l))}</b><span>${esc(tx(a.place, l))}</span></div>`))) + sec('languages', G.length, `<p class="cv-in">${esc(langs(d, l))}</p>`);
    return `<article class="cv-panel">${top(l)}
<div class="cv-grid"><div class="cv-left"><aside class="cv-side"><div class="cv-id"><img src="photo.jpg" width="136" height="136" alt="${esc(d.profile.name)}"><p>${esc(d.profile.name)}</p><p>${lines(tx(d.profile.role, l)).map(esc).join('<br>')}</p></div>
${sec('contacts', on(d.contacts).length, `<ul class="cv-ct">${on(d.contacts).map(c => contact(c, l)).join('')}</ul>`)}${sec('skills', S.length, kv(S.map(s => `<div><b>${esc(tx(s.name, l))}</b><span>${esc(tx(s.items, l))}</span></div>`)))}${sec('software', W.length, `<ul class="cv-chips cv-in">${W.map(s => `<li>${esc(tx(s.name, l))}</li>`).join('')}</ul>`)}</aside>${left2 ? `<aside class="cv-side b">${left2}</aside>` : ''}</div>
<div>${sec('about', tx(d.profile.about, l), `<p class="cv-in">${esc(tx(d.profile.about, l))}</p>`)}${sec('projects', P.length, `<div class="cv-pr cv-in">${P.map(p => { const u = url(tx(p.url, l), b); return `<div><h3>${esc(p.name)}</h3><p class="cv-m">${esc(tx(p.platform, l))}</p><p>${esc(tx(p.text, l))}</p>${u ? `<p>${link(u, t.open).replace(' target="_blank" rel="noopener"', '')}</p>` : ''}</div>`; }).join('')}</div>`)}
${sec('experience', X.length, `<ul class="cv-tl">${X.map(e => tl(tx(e.role, l), tx(e.org, l), period(e, l), e.start && !e.end, lines(tx(e.points, l)))).join('')}</ul>`)}${sec('education', E.length, `<ul class="cv-tl">${E.map(e => tl(tx(e.title, l), tx(e.place, l), e.date || '', false, [], tx(e.note, l))).join('')}</ul>`)}
${sec('references', R.length, `<div class="cv-pr cv-rf cv-in">${R.map(r => `<div><h3>${esc(r.name)}</h3><p class="cv-m">${esc(tx(r.role, l))}</p>${r.email ? `<p>${link('mailto:' + r.email, r.email)}</p>` : ''}${r.phone ? `<p>${link(tel(r.phone), r.phone)}</p>` : ''}</div>`).join('')}</div>`)}${sec('declaration', dec.show, `<div class="cv-in"><p>${esc(tx(dec.text, l))}</p>${dec.signature ? `<img class="cv-sg" src="sig.png" alt="${esc(d.profile.name)}">` : ''}</div>`)}</div></div></article>`;
  }

  // ---------- A4: reparte o conteúdo pelas folhas que forem precisas ----------
  const el = h => { const x = document.createElement('template'); x.innerHTML = h.trim(); return x.content.firstElementChild; };
  function a4(d, l, o) {
    // Se o CV não couber em menos folhas, tenta primeiro apertar os espaços e só depois mudar as referências de coluna
    let best = null;
    for (const v of [{}, { tight: 1 }, { tight: 1, refs: 1 }]) { const n = sheets(d, l, o, v); if (!best || n < best.n) best = { n, v }; if (n < 2) break; }
    return sheets(d, l, o, best.v);
  }
  function sheets(d, l, o, v) {
    const t = L[l], b = o.site, root = o.root, base = o.base;
    root.textContent = ''; root.className = v.tight ? 'tight' : '';
    const head = (k, c) => `<h2${c ? ' class="again"' : ''}><div class="ic">${icon(ICON[k])}</div><span>${t[k]}${c ? ` <small>${t.cont}</small>` : ''}</span></h2>`;
    const sideB = [], mainB = [], refsMain = [], add = (to, k, wrap, items) => { if (items.length) to.push({ k, wrap, items }); };
    const kvi = (a, c) => `<div><b>${a}</b><span>${esc(c)}</span></div>`;
    add(sideB, 'contacts', '<ul class="ct"></ul>', on(d.contacts).map(c => contact(c, l)));
    add(sideB, 'skills', '<div class="kv in"></div>', on(d.skills).map(s => kvi(esc(tx(s.name, l)), tx(s.items, l))));
    add(sideB, 'software', '<ul class="chips in"></ul>', on(d.software).map(s => `<li>${esc(tx(s.name, l))}</li>`));
    add(sideB, 'certificates', '<div class="kv in"></div>', on(d.certificates).map(c => kvi(link(url(c.url, b), tx(c.name, l)), certMeta(c))));
    add(sideB, 'awards', '<div class="kv in"></div>', on(d.awards).map(a => kvi(esc(tx(a.name, l)), tx(a.place, l))));
    if (on(d.languages).length) add(sideB, 'languages', '<div class="in"></div>', [`<p>${esc(langs(d, l))}</p>`]);
    add(v.refs ? refsMain : sideB, 'references', '<div class="rf in"></div>', on(d.references).map(r => `<div><h3>${esc(r.name)}</h3><p class="o">${esc(tx(r.role, l))}</p><p class="o">${[r.email && link('mailto:' + r.email, r.email), r.phone && link(tel(r.phone), r.phone)].filter(Boolean).join('<br>')}</p></div>`));
    const li = (a, s, dt, now, pts, note) => `<li${now ? ' class="now"' : ''}><h3>${esc(a)}</h3><p class="o">${esc(s)}</p>${dt ? `<p class="d">${esc(dt)}</p>` : ''}${pts.length ? `<ul class="bl">${pts.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}${note ? `<p>${esc(note)}</p>` : ''}</li>`;
    if (tx(d.profile.about, l)) add(mainB, 'about', '<div class="in"></div>', [`<p>${esc(tx(d.profile.about, l))}</p>`]);
    add(mainB, 'projects', '<div class="pr in"></div>', on(d.projects).map(p => { const u = url(tx(p.url, l), b), pf = tx(p.platform, l); return `<div><h3>${esc(p.name)}</h3>${pf ? ` <span class="o">· ${esc(pf)}</span>` : ''}<p>${esc(tx(p.text, l))}</p>${u ? `<p class="u">${link(u, shortUrl(u))}</p>` : ''}</div>`; }));
    add(mainB, 'experience', '<ul class="tl"></ul>', on(d.experience).map(e => li(tx(e.role, l), tx(e.org, l), period(e, l), e.start && !e.end, lines(tx(e.points, l)))));
    add(mainB, 'education', '<ul class="tl"></ul>', on(d.education).map(e => li(tx(e.title, l), tx(e.place, l), e.date, false, [], tx(e.note, l))));
    mainB.push(...refsMain);
    if (d.declaration.show) add(mainB, 'declaration', '<div class="in"></div>', [`<div><p>${esc(tx(d.declaration.text, l))}</p>${d.declaration.signature ? `<img class="sg" src="${base}sig.png" alt="${esc(d.profile.name)}">` : ''}</div>`]);

    const pages = [];
    function pg(n) {
      while (pages.length <= n) {
        const p = el(`<div class="pg${pages.length ? ' p2' : ''}"><aside>${pages.length ? '' : `<div class="id"><img src="${base}photo.jpg" alt=""><h1>${esc(d.profile.name)}</h1><p>${lines(tx(d.profile.role, l)).map(esc).join('<br>')}</p></div>`}<div class="sb"></div></aside><main></main>${o.wm ? '<div class="wm" aria-hidden="true">' + '<b>abdullcadre.github.io</b>'.repeat(3) + '</div>' : ''}</div>`);
        root.appendChild(p); pages.push({ p, side: p.querySelector('.sb'), main: p.querySelector('main') });
      }
      return pages[n];
    }
    function flow(blocks, col, pad) {
      let n = 0; pg(0);
      const over = x => x.getBoundingClientRect().bottom > pages[n].p.getBoundingClientRect().bottom - pad;
      const icons = x => { if (window.lucide) lucide.createIcons({ root: x }); };
      for (const B of blocks) {
        let sec = null, box = null, count = 0;
        const open = c => { sec = el(`<section>${head(B.k, c)}</section>`); box = el(B.wrap); sec.appendChild(box); pg(n)[col].appendChild(sec); count = 0; };
        open(false);
        for (const it of B.items) {
          let x = el(it); box.appendChild(x);
          if (over(x) && (count || sec.previousElementSibling || (n === 0 && col === 'side'))) {
            x.remove();
            const split = count > 0;
            if (split) { if (B.wrap.includes('class="tl"')) box.classList.add('more'); } else sec.remove();
            n++; pg(n); open(split); box.appendChild(x);
          }
          count++;
        }
      }
    }
    flow(sideB, 'side', 34 + 18); flow(mainB, 'main', 34);
    pages.forEach(q => { if (!q.side.children.length && !q.p.querySelector('.id')) q.p.classList.add('noside'); });
    if (window.lucide) lucide.createIcons();
    return pages.length;
  }
  window.CV = { L, tx, on, period, lines, top, screen, a4, esc };
})();
