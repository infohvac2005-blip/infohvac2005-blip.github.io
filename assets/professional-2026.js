/* Horizon professional layer 2026-12-27: speed, mobile, accessibility. No tracking, no fake engagement. */
(function(){
"use strict";
var d=document;
function ready(fn){if(d.readyState!=="loading")fn();else d.addEventListener("DOMContentLoaded",fn)}
ready(function(){
  // Images: first image eager/high priority, rest lazy + async decode (CLS/speed)
  var imgs=d.querySelectorAll("img");
  imgs.forEach(function(img,i){
    img.decoding="async";
    if(i===0){img.loading="eager";img.setAttribute("fetchpriority","high");}
    else if(!img.loading){img.loading="lazy";}
    if(!img.getAttribute("alt"))img.setAttribute("alt","");
  });
  // External links: safe rel
  d.querySelectorAll('a[target="_blank"]').forEach(function(a){
    var rel=(a.getAttribute("rel")||"").split(/\s+/);
    ["noopener","noreferrer"].forEach(function(t){if(rel.indexOf(t)<0)rel.push(t)});
    a.setAttribute("rel",rel.join(" ").trim());
  });
  // Reveal on scroll (skipped for reduced motion)
  var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!reduce&&"IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("pro-in");io.unobserve(e.target)}})},{rootMargin:"60px"});
    d.querySelectorAll(".card,.eng-card,section").forEach(function(el,i){if(i<80){el.classList.add("pro-reveal");io.observe(el)}});
  }
  // Reading progress + back to top
  var bar=d.createElement("div");bar.id="pro-progress";bar.setAttribute("aria-hidden","true");d.body.appendChild(bar);
  var top=d.createElement("button");top.id="pro-top";top.type="button";top.textContent="↑";
  top.setAttribute("aria-label","العودة للأعلى Back to top");
  top.addEventListener("click",function(){window.scrollTo({top:0,behavior:reduce?"auto":"smooth"})});
  d.body.appendChild(top);
  var ticking=false;
  function onScroll(){
    if(ticking)return;ticking=true;
    requestAnimationFrame(function(){
      var h=d.documentElement,max=h.scrollHeight-h.clientHeight;
      bar.style.width=(max>0?(h.scrollTop/max*100):0)+"%";
      top.classList.toggle("pro-show",h.scrollTop>600);
      ticking=false;
    });
  }
  window.addEventListener("scroll",onScroll,{passive:true});onScroll();
});
})();
