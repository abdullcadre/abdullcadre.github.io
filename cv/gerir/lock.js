/* Entrada do gestor. A chave não está aqui: só o resultado de PBKDF2-SHA256 com sal, que não se desfaz. */
(function(){var SALT='a05c37b3228533c325f676bada0eeb44',N=900000,HASH='07aaf51f6c02efa97f4931b7ccf0e6858d99b9906a492a96de03ac7a047dd8b9',K='cv-open',$=function(i){return document.getElementById(i)},
T={pt:{t:'Gerir CV',k:'Chave',b:'Entrar',w:'A verificar',e:'Chave errada. Tente outra vez.',s:'Mostrar a chave',h:'Esconder a chave',x:'Bloquear'},en:{t:'Manage CV',k:'Key',b:'Open',w:'Checking',e:'Wrong key. Try again.',s:'Show the key',h:'Hide the key',x:'Lock'}},fails=0,busy=false;
function t(){return T[document.documentElement.lang==='pt'?'pt':'en']}
function open(){$('lock').hidden=true;$('g').hidden=false;window.startCV()}
function hash(p){var e=new TextEncoder(),s=new Uint8Array(SALT.match(/../g).map(function(x){return parseInt(x,16)}));
return crypto.subtle.importKey('raw',e.encode(p),'PBKDF2',false,['deriveBits']).then(function(k){return crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:s,iterations:N},k,256)}).then(function(b){return Array.from(new Uint8Array(b),function(x){return x.toString(16).padStart(2,'0')}).join('')})}
$('lock-f').addEventListener('submit',function(ev){ev.preventDefault();if(busy)return;var i=$('lock-k');if(!i.value){i.focus();return}busy=true;$('lock-b').textContent=t().w;$('lock-e').hidden=true;
hash(i.value).then(function(h){var ok=h===HASH;return new Promise(function(r){setTimeout(function(){r(ok)},ok?0:Math.min(8000,500*Math.pow(2,fails++)))})}).then(function(ok){busy=false;$('lock-b').textContent=t().b;
if(ok){try{sessionStorage.setItem(K,'1')}catch(e){}i.value='';open()}else{$('lock-e').textContent=t().e;$('lock-e').hidden=false;i.setAttribute('aria-invalid','true');i.select()}},function(){busy=false;$('lock-b').textContent=t().b})});
$('lock-s').addEventListener('click',function(){var i=$('lock-k'),v=i.type==='password';i.type=v?'text':'password';this.setAttribute('aria-pressed',v);this.setAttribute('aria-label',v?t().h:t().s);this.querySelector('[data-e=on]').hidden=v;this.querySelector('[data-e=off]').hidden=!v;i.focus()});
$('g-lock').addEventListener('click',function(){try{sessionStorage.removeItem(K)}catch(e){}location.reload()});
CVShell.onLang(function(){document.title=t().t+' | Abdul Cadre';$('lock-t').textContent=t().t;$('lock-l').textContent=t().k;$('lock-b').textContent=t().b;$('lock-s').setAttribute('aria-label',t().s);$('g-lock').setAttribute('aria-label',t().x);$('g-lock').title=t().x;if(!$('lock-e').hidden)$('lock-e').textContent=t().e});
if(window.lucide)lucide.createIcons();var o=null;try{o=sessionStorage.getItem(K)}catch(e){}if(o)open();else{$('lock').hidden=false;$('lock-k').focus()}})();
