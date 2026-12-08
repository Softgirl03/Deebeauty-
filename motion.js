(function(){
 var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
 var nav=document.querySelector("nav"),img=document.querySelector(".hero-img img"),tk=0;
 var bar=document.createElement("div");bar.className="sbar";bar.setAttribute("aria-hidden","true");document.body.appendChild(bar);
 function tick(){tk=0;var y=window.scrollY||0,h=document.documentElement.scrollHeight-innerHeight;
  bar.style.transform="scaleX("+(h>0?Math.min(1,y/h):0)+")";
  nav.classList.toggle("scrolled",y>10);
  if(img&&!reduce)img.style.transform="translate3d(0,"+(Math.min(y,400)*.07)+"px,0) scale(1.12)"}
 addEventListener("scroll",function(){if(!tk)tk=requestAnimationFrame(tick)},{passive:true});
 addEventListener("hashchange",function(){setTimeout(tick,50)});tick();
 if(reduce||!("IntersectionObserver" in window))return;
 var els=document.querySelectorAll("section>h2,.pg-h h2,.sub,.gh,.chips,.card,.svc,.grp,.pl,.hrs4,.map,.dir,.addr,.rv-card,.rv-cta,.pick,#bkForm,.more,.fbrand,.fcol,.fbottom,.back");
 var seen=new Map();
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;io.unobserve(t);
  t.classList.remove("anim-pre");t.classList.add("anim-in");t.addEventListener("animationend",function(){t.classList.remove("anim-in")},{once:true})})},{threshold:.12,rootMargin:"0px 0px -6% 0px"});
 [].forEach.call(els,function(el){
  var p=el.parentNode,n=seen.get(p)||0;seen.set(p,n+1);
  el.style.setProperty("--d",Math.min(n,5)*90+"ms");
  var c=el.classList;
  if(c.contains("map")||c.contains("rv-card")||c.contains("hrs4")||el.id==="bkForm")c.add("a-pop");
  else if(c.contains("card")||c.contains("svc"))c.add(n%2?"a-right":"a-left");
  c.add("anim-pre");io.observe(el)})
})();
