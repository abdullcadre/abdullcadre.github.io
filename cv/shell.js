/* Cabeçalho, idioma e tema: os mesmos do portfólio (mesmas chaves em localStorage). */
(function(){var H=document.documentElement,D=window.PORTFOLIO_DATA,subs=[];
function get(k,d){try{return localStorage.getItem(k)||d}catch(e){return d}}function put(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function txt(id,v){var e=document.getElementById(id);if(e&&v)e.textContent=v}
function theme(t){H.classList.toggle('dark',t==='dark');H.classList.toggle('light',t!=='dark');document.getElementById('theme-btn').setAttribute('aria-label',H.lang==='pt'?(t==='dark'?'Tema claro':'Tema escuro'):(t==='dark'?'Light theme':'Dark theme'));
document.querySelectorAll('#theme-btn [data-t]').forEach(function(s){s.style.display=s.getAttribute('data-t')===(t==='dark'?'sun':'moon')?'block':'none'})}
function lang(l){H.lang=l;var t=D[l];txt('lang-label',l.toUpperCase());txt('brand-name',t.brandName);txt('brand-location',t.brandLocation);txt('footer-rights',t.footer.rights);txt('footer-tag',t.footer.tag);
t.nav.forEach(function(n){document.querySelectorAll('[data-nav="'+n.id+'"]').forEach(function(a){if(a.closest('.mobile-nav'))a.setAttribute('aria-label',n.label);else a.textContent=n.label})});
document.getElementById('lang-btn').setAttribute('aria-label',l==='pt'?'Mudar para inglês':'Switch to Portuguese');theme(get('theme','dark'));subs.forEach(function(f){f(l)})}
document.getElementById('lang-btn').addEventListener('click',function(){var l=H.lang==='pt'?'en':'pt';put('lang',l);lang(l)});
document.getElementById('theme-btn').addEventListener('click',function(){var t=H.classList.contains('dark')?'light':'dark';put('theme',t);theme(t)});
window.CVShell={onLang:function(f){subs.push(f);f(H.lang)}};
lang(get('lang','en')==='pt'?'pt':'en')})();
