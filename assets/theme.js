// Horizon navy/gold theme: dark-mode toggle, saved on this device only.
(function(){var KEY='horizon_theme';
function apply(v){document.documentElement.dataset.theme=v;try{localStorage.setItem(KEY,v)}catch(e){}
 var b=document.getElementById('themeToggle');if(b){b.textContent=(v==='dark'?'☀':'☾');b.setAttribute('aria-label',v==='dark'?'الوضع الفاتح':'الوضع الليلي');b.title=b.getAttribute('aria-label');}}
var saved='light';try{saved=localStorage.getItem(KEY)||'light'}catch(e){}
document.documentElement.dataset.theme=saved;
function init(){if(document.getElementById('themeToggle'))return;
 var b=document.createElement('button');b.id='themeToggle';b.className='theme-toggle';b.type='button';
 b.onclick=function(){apply(document.documentElement.dataset.theme==='dark'?'light':'dark')};
 var h=document.querySelector('header');
 if(h){h.appendChild(b)}else{b.style.cssText='position:fixed;top:14px;inset-inline-end:14px;z-index:50;background:#071a33';document.body.appendChild(b)}
 apply(saved);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();
