/* Página pública do CV: mostra as folhas A4 do gestor. No telemóvel, os mesmos dados num formato que se lê sem ampliar. */
(function(){var box=document.getElementById('cv-doc'),frame,sheet,lang='pt',wide=matchMedia('(min-width:761px)');
function print(){var old=document.title;document.title='Abdul-Cadre-CV-'+lang.toUpperCase();if(frame)frame.remove();
frame=document.createElement('iframe');frame.setAttribute('aria-hidden','true');frame.tabIndex=-1;frame.style.cssText='position:fixed;left:-9999px;top:0;width:900px;height:1200px;border:0';frame.src='a4.html?print&lang='+lang;document.body.appendChild(frame);
setTimeout(function(){document.title=old},4000)}
function fit(){var b=document.getElementById('cv-sheets');if(!b||!sheet||!sheet.contentDocument)return;var a=sheet.contentDocument.getElementById('a4');if(!a)return;
var h=Math.ceil(a.getBoundingClientRect().height),z=b.clientWidth/794;sheet.style.height=h+'px';sheet.style.transform='scale('+z+')';b.style.height=Math.round(h*z)+'px'}
function paint(){var w=sheet&&sheet.contentWindow;if(w&&w.draw)w.draw(CV_DATA,lang,false).then(fit)}
function show(){box.lang=lang;
if(wide.matches){box.innerHTML='<div class="cv-panel cv-bar">'+CV.top(lang)+'</div><div id="cv-sheets"></div>';sheet=document.createElement('iframe');sheet.title='Curriculum Vitae, Abdul Cadre Hassamo';sheet.onload=paint;sheet.src='a4.html?manual';document.getElementById('cv-sheets').appendChild(sheet)}
else{sheet=null;box.innerHTML=CV.screen(CV_DATA,lang,{base:'../'})}
if(window.lucide)lucide.createIcons();document.getElementById('cv-print').addEventListener('click',print)}
CVShell.onLang(function(l){lang=l;show()});wide.addEventListener('change',show);addEventListener('resize',fit);
// Ctrl+P imprime as folhas A4, não a página
addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&!e.shiftKey&&!e.altKey&&e.key.toLowerCase()==='p'){e.preventDefault();print()}})})();
