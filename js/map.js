(function(){
 var svg=document.querySelector("#mapLink svg"),B=$("rtB"),H=$("rtH"),L=B.getTotalLength(),NS="http://www.w3.org/2000/svg";
 B.style.strokeDasharray=H.style.strokeDasharray=L+" "+L;
 var P=B.getPointAtLength(L),W=[[.34,$("w1")],[.67,$("w2")]];
 var cl=function(x){return Math.max(0,Math.min(1,x))},ez=function(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
 var back=function(x){var c=1.9,d=c+1;return 1+d*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
 W.forEach(function(w){w.push(B.getPointAtLength(w[0]*L))});
 /* lashes fanned around the pin head */
 var LS=[],lg=$("lashes");
 for(var j=0;j<7;j++){
  var a=(j-3)*21,len=13-Math.abs(j-3)*1.6,c=(j-3)*1.7,e=document.createElementNS(NS,"path");
  e.setAttribute("d","M0 0Q"+c+" "+(-len*.55)+" "+(c*1.9)+" "+(-len));
  lg.appendChild(e);LS.push({e:e,a:a,bx:20*Math.sin(a*Math.PI/180),by:-37-20*Math.cos(a*Math.PI/180)});
 }
 function lid(s){$("lid").setAttribute("transform","translate(0 -49) scale(1 "+s+") translate(0 49)")}
 function render(t){
  var d=t<4200?ez(t/4200):1,fade=1-cl((t-8300)/600);
  var off=t>8100?-cl((t-8100)/700)*L:L*(1-d);B.style.strokeDashoffset=H.style.strokeDashoffset=off;
  /* road labels */
  W.forEach(function(w){var s=cl((d*L-w[0]*L)/(L*.05));w[1].setAttribute("transform","translate("+w[2].x+" "+w[2].y+") scale("+(s>0?back(s):0)+")");w[1].setAttribute("opacity",s>0?fade:0)});
  /* pin drops in */
  var tp=cl((t-4300)/750),pe=t<4300?0:back(tp);
  $("pin").setAttribute("transform","translate("+P.x+" "+(P.y-(1-pe)*44)+") scale("+(.4+.6*pe)+")");
  $("pin").setAttribute("opacity",t<4300?0:Math.min(1,tp*3)*fade);$("glow").setAttribute("opacity",t<4300?0:Math.min(1,tp*2)*fade);
  /* eye opens, glances, blinks */
  var open=ez(cl((t-5100)/550)),blink=t>7000&&t<7350?Math.sin(Math.PI*(t-7000)/350):0,blink2=t>7650&&t<7950?Math.sin(Math.PI*(t-7650)/300):0;
  lid(Math.max(1-open,Math.max(blink,blink2)));
  var gx=-3.4*(1-ez(cl((t-5500)/700)))+(t>6500&&t<7000?Math.sin((t-6500)/500*Math.PI)*2.2:0);
  $("iris").setAttribute("transform","translate("+gx+" 0)");$("irisG").setAttribute("transform","translate("+gx+" 0)");
  /* lashes sprout, then flutter */
  LS.forEach(function(l,i){
   var g=cl((t-5350-i*95)/380),sc=g>0?back(g):0,fl=t>6200?Math.sin(t/160+i*.9)*(t<7900?5:2):0;
   l.e.setAttribute("transform","translate("+l.bx+" "+l.by+") rotate("+(l.a+fl)+") scale("+sc+")");
  });
  /* ripples + label */
  [["r1",0],["r2",700]].forEach(function(r){var ph=(((t-5300+r[1])%1400)+1400)%1400/1400,on=t>5300&&t<8200,c=$(r[0]);c.setAttribute("cx",P.x);c.setAttribute("cy",P.y);c.setAttribute("r",6+38*ph);c.setAttribute("opacity",on?.55*(1-ph)*fade:0)});
  var lb=cl((t-5000)/400)*fade;$("lb").setAttribute("opacity",lb);$("lb").setAttribute("transform","translate(0 "+6*(1-cl((t-5000)/400))+")");
 }
 svg.__render=render;
 var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
 if(reduce){render(6800);return}
 var t0=0,raf=0,run=false;
 function frame(now){if(!run)return;if(!svg.__freeze)render(((now-t0)*0.5)%9200);raf=requestAnimationFrame(frame)}
 render(0);
 new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting&&!run){run=true;t0=performance.now();raf=requestAnimationFrame(frame)}else if(!x.isIntersecting){run=false;cancelAnimationFrame(raf)}})},{threshold:.25}).observe(svg);
})();
