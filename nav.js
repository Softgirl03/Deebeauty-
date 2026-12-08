(function(){var n=document.querySelector("nav"),t=document.getElementById("navTg");
 function set(o){n.classList.toggle("open",o);t.setAttribute("aria-expanded",o)}
 t.onclick=function(e){e.stopPropagation();set(!n.classList.contains("open"))};
 n.addEventListener("click",function(e){if(e.target.closest(".nav-links a"))set(false)});
 document.addEventListener("click",function(e){if(!n.contains(e.target))set(false)});
 document.addEventListener("keydown",function(e){if(e.key==="Escape")set(false)});
 addEventListener("scroll",function(){if(n.classList.contains("open"))set(false)},{passive:true})})();
