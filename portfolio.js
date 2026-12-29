"use strict";
const menu=document.querySelector(".menu-toggle");
const nav=document.querySelector("#navigation");
function closeMenu(){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Open navigation")}
menu.addEventListener("click",()=>{const expanded=menu.getAttribute("aria-expanded")==="true";if(expanded){closeMenu()}else{nav.classList.add("open");menu.setAttribute("aria-expanded","true");menu.setAttribute("aria-label","Close navigation")}});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){closeMenu();menu.focus()}});
document.querySelectorAll("[data-filter]").forEach(button=>button.addEventListener("click",()=>{
  document.querySelectorAll("[data-filter]").forEach(b=>b.setAttribute("aria-pressed",String(b===button)));
  document.querySelectorAll("[data-category]").forEach(project=>{project.hidden=button.dataset.filter!=="all"&&button.dataset.filter!==project.dataset.category});
}));
const copy=document.getElementById("copy-email"),status=document.getElementById("copy-status");
copy.addEventListener("click",async()=>{try{await navigator.clipboard.writeText("adityappatil171820@gmail.com");status.textContent="Email address copied.";}catch{status.textContent="Email: adityappatil171820@gmail.com";}});
document.getElementById("year").textContent=new Date().getFullYear();
if("IntersectionObserver"in window){const links=[...nav.querySelectorAll('a[href^="#"]')];const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){links.forEach(link=>{const active=link.hash==="#"+entry.target.id;link.classList.toggle("active",active);if(active){link.setAttribute("aria-current","location")}else{link.removeAttribute("aria-current")}})}})},{rootMargin:"-22% 0px -65% 0px"});document.querySelectorAll("#home,#work,#expertise,#education,#contact").forEach(section=>observer.observe(section));}
