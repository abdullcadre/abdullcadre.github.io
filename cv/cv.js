/* Página pública do CV */
(function(){var box=document.getElementById('cv-doc'),frame;
function print(){var l=document.documentElement.lang,old=document.title;document.title='Abdul-Cadre-CV-'+l.toUpperCase();if(frame)frame.remove();
frame=document.createElement('iframe');frame.setAttribute('aria-hidden','true');frame.tabIndex=-1;frame.style.cssText='position:fixed;left:-9999px;top:0;width:900px;height:1200px;border:0';frame.src='a4.html?print&lang='+l;document.body.appendChild(frame);
setTimeout(function(){document.title=old},4000)}
CVShell.onLang(function(l){box.lang=l;box.innerHTML=CV.screen(CV_DATA,l,{base:'../'});if(window.lucide)lucide.createIcons();document.getElementById('cv-print').addEventListener('click',print)});
// Ctrl+P imprime as folhas A4, não a página
addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&!e.shiftKey&&!e.altKey&&e.key.toLowerCase()==='p'){e.preventDefault();print()}})})();
