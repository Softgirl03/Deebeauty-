/* ====== EDIT THESE ====== */
var CFG={
  currency:"NGN", sym:"₦",
  opay:{bank:"OPay",number:"",name:""},  // clients send their payment here. Dee sets the real account in the admin (Payment)
  depositPct:0.5,  // 50% deposit
  whatsapp:atob("MjM0NzAxNjYxNDkxNQ=="), email:atob("QWthZGlyaWFkZXRvd3VubWlAZ21haWwuY29t"),
  instagram:"https://instagram.com/clusters.bydee", tiktok:"https://www.tiktok.com/@deebeauty",
  address:"Iyana School, Iba, Ojo, Lagos",
  days:60,
  hours:{0:null,1:[8,19],2:[8,19],3:[8,19],4:[8,19],5:[8,19],6:[8,19]}, // 0=Sun, null = closed. Mon-Sat 8am-7pm
  starts:[480,600,750,900,1050], // fixed start times, minutes after midnight: 8am, 10am, 12:30pm, 3pm, 5:30pm. Keep them on a 30-minute mark
  dur:{lash:[30,45],nails:[120,180],toes:[45,90]}, // [shortest, longest] minutes. Clients see the range; the calendar holds the longest
  booked:[]                        // taken slots, e.g. "2026-11-14 10:00"
};
var SERVICES=[
 {g:"Lashes",items:[["Classic set",120,5000,"classic"],["Hybrid set",120,6000,"hybrid"],["Volume set",150,7000,"volume"],["Cateye",0,1500,"cateye",1],["Wispy effect",0,2000,"wispy",1],["Bottom lash",0,2000,"bottom",1],["Lash removal",30,0,"removal",1]]},
];
var LASHIMG={ // reference photo for each lash service. Paste a file path or data URI; empty shows a placeholder
 classic:"/images/site-08.jpg",
 hybrid:"/images/site-09.jpg",
 volume:"/images/site-10.jpg",
 cateye:"",
 wispy:"",
 bottom:"",
 // add-on photos that match each set. Shown when that set is picked. Fill in as you get them:
 "classic-cateye":"/images/site-11.jpg","hybrid-cateye":"/images/site-12.jpg","volume-cateye":"/images/site-10.jpg",
 "classic-wispy":"","hybrid-wispy":"/images/site-13.jpg","volume-wispy":"/images/site-10.jpg",
 "classic-bottom":"","hybrid-bottom":"/images/site-14.jpg","volume-bottom":"/images/site-10.jpg"};
// fallbacks: the plain add-on thumbnails reuse the hybrid photos; volume cateye reuses the volume wispy cateye photo
LASHIMG.cateye=LASHIMG["hybrid-cateye"];LASHIMG.wispy=LASHIMG["hybrid-wispy"];LASHIMG.bottom=LASHIMG["hybrid-bottom"];LASHIMG["volume-cateye"]=LASHIMG["volume-wispy"];
var DISC=[]; // empty on purpose: if the live settings can't be loaded, no discount is shown. The dashboard Discounts page fills this list // discount rules (the dashboard replaces these). target: "nails" or "lashes". scope: "all", a nail type name (Gel, Acrylic) or a lash set key (classic, hybrid, volume). price: fixed price, only used when lower than the normal one. on:false switches a rule off
var NAILS={ // edit nail prices, durations and photos here. Photos: file path or data URI; empty shows a drawing
 flat:[], // other nail services [name,minutes,price], e.g. overlay, refill
 inspoMin:1, // inspo photos required for a nail booking (0 = optional, max is always 2)
 types:[{n:"Gel",d:"Soft, flexible and glossy",img:"/images/site-15.jpg",p:{short:5000,medium:7000,long:10000},t:{short:60,medium:75,long:90}},
        {n:"Acrylic",d:"Strong, sculpted and long-lasting",img:"/images/site-16.jpg",p:{short:8000,medium:10000,long:15000},t:{short:90,medium:105,long:120}}],
 shapes:[{n:"Square",img:"/images/site-17.jpg"},{n:"Almond",img:"/images/site-18.jpg",minLen:1},{n:"Stiletto",img:"/images/site-19.jpg",minLen:1},{n:"Coffin",img:"/images/site-15.jpg"}], // minLen:1 = short is not offered for this shape
 lengths:[{k:"short",n:"Short",img:"/images/site-20.jpg"},{k:"medium",n:"Medium",img:"/images/site-21.jpg"},{k:"long",n:"Long",img:"/images/site-22.jpg"}],
 addons:[["French Tip",15,3000],["Chrome",15,3000],["Cat Eye",15,3000],["3D Lines",20,3000],["3D Flowers",30,3000]],toes:[["Plain gel toes",30,3000],["Plain acrylic toes",45,5000]]};
var POLICIES=[
 ["Deposit","A 50% deposit is required to secure and validate your booking. Appointments without deposit payment will not be confirmed. The balance is due at your appointment.","wallet"],
 ["Rescheduling","You can reschedule up to 24 hours before. Changes within 24 hours may attract a fee.","calendar"],
 ["Cancellation","If you need to cancel, please let Dee know at least 24 hours before your appointment.","cancel"],
 ["Late fee","Clients who arrive 15 minutes late to their appointment will attract an extra lateness fee.","clock"],
 ["Late arrival","If lateness exceeds the allowed time, the appointment may be cancelled or rescheduled depending on availability.","hourglass"],
 ["No plus ones","No plus ones are allowed at appointments unless previously approved.","nopeople"],
 ["Be on time","Please come on time to ensure smooth service for all clients.","check"]];
var POLICY_ICONS={
 wallet:'<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3"/><path d="M4 7.5V17a2 2 0 0 0 2 2h12.5a1.5 1.5 0 0 0 1.5-1.5v-8A1.5 1.5 0 0 0 18.5 8H6.5A2.5 2.5 0 0 1 4 5.5"/><circle cx="16" cy="13.5" r="1.1"/>',
 percent:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-7 7"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="15" r="1.2"/>',
 calendar:'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><circle cx="15.5" cy="15" r="2.6"/><path d="M15.5 13.8v1.3l.9.6"/>',
 cancel:'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M10 13.2l4 4M14 13.2l-4 4"/>',
 clock:'<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.6 1.6M4 5.5l3-2.2M20 5.5l-3-2.2"/>',
 hourglass:'<path d="M7 3.5h10M7 20.5h10"/><path d="M8 3.5c0 4 3 5.2 4 8.5-1 3.3-4 4.5-4 8.5M16 3.5c0 4-3 5.2-4 8.5 1 3.3 4 4.5 4 8.5"/>',
 nopeople:'<circle cx="9.5" cy="8.5" r="3.4"/><path d="M3.5 19.5c0-3.3 2.7-5.5 6-5.5 1.3 0 2.5.3 3.4.9"/><circle cx="17.5" cy="17.5" r="4"/><path d="M14.7 14.7l5.6 5.6"/>',
 check:'<circle cx="12" cy="12" r="9"/><path d="M8 12.4l2.6 2.6L16 9.4"/>'};
var REVIEWS=[]; // approved client reviews. Each: {name:"Amaka O.",stars:5,service:"Lashes" or "Nails" or "",text:"...",photo:""}
var GALLERY=[
{src:"/images/site-23.jpg",cat:"lashes",best:true,pos:"50% 50%"},
{src:"/images/site-24.jpg",cat:"lashes",best:true,pos:"50% 36%"},
{src:"/images/site-25.jpg",cat:"nails",best:true,pos:"50% 50%"},
{src:"/images/site-26.jpg",cat:"lashes",best:true,pos:"50% 38%"},
{src:"/images/site-27.jpg",cat:"nails",best:true,pos:"50% 45%"},
{src:"/images/site-28.jpg",cat:"lashes",best:false,pos:"50% 33%"},
{src:"/images/site-29.jpg",cat:"nails",best:true,pos:"50% 62%"},
{src:"/images/site-30.jpg",cat:"lashes",best:false,pos:"50% 38%"},
{src:"/images/site-31.jpg",cat:"nails",best:false,pos:"50% 30%"},
{src:"/images/site-32.jpg",cat:"lashes",best:false,pos:"50% 38%"},
{src:"/images/site-33.jpg",cat:"nails",best:false,pos:"50% 35%"},
{src:"/images/site-34.jpg",cat:"lashes",best:false,pos:"50% 38%"},
{src:"/images/site-35.jpg",cat:"nails",best:false,pos:"50% 38%"},
{src:"/images/site-36.jpg",cat:"lashes",best:false,pos:"50% 42%"},
{src:"/images/site-37.jpg",cat:"nails",best:false,pos:"50% 50%"},
{src:"/images/site-38.jpg",cat:"lashes",best:false,pos:"50% 50%"},
{src:"/images/site-39.jpg",cat:"lashes",best:false,pos:"50% 38%"},
{src:"/images/site-40.jpg",cat:"lashes",best:false,pos:"50% 38%"},
{src:"/images/site-41.jpg",cat:"lashes",best:false,pos:"50% 38%"},
{src:"/images/site-42.jpg",cat:"nails",best:false,pos:"50% 50%"},
{src:"/images/site-43.jpg",cat:"nails",best:false,pos:"50% 50%"}
]; // bundled photos; photos uploaded in the admin are added in front of these and never replace them
/* ======================== */
/* discount rules. mode: "price" (fixed price), "percent", "off" (₦ off) or "list" (own price per service). A rule never raises a price; the lowest result wins */
function dRules(t){var T=new Date(Date.now()+36e5).toISOString().slice(0,10);return DISC.filter(function(r){return r&&r.on&&(r.target===t||(r.target==="prices"&&r[t]))&&(!r.until||String(r.until)>=T)&&(!r.from||String(r.from)<=T)})}
function rv(r,normal,key,len){var m=r.mode||"price",p=null;
 if(m==="percent"){var c=+r.pct;if(c>0&&c<100)p=Math.round(normal*(100-c)/100)}
 else if(m==="off"){var o=+r.off;if(o>0)p=Math.max(0,normal-o)}
 else if(m==="list"){var L=r.list||{},v=L[len?key+":"+len:key];if(v!==""&&v!=null&&!isNaN(+v))p=+v}
 else{var q=+r.price;if(r.price!==""&&r.price!=null&&q>0)p=q}
 return p!==null&&p<normal?p:null}
function rShow(r){var m=r.mode||"price";return m==="percent"?(+r.pct)+"% off":m==="off"?money(+r.off)+" off":m==="list"?"":money(+r.price)}
function rLine(r,subj){var m=r.mode||"price",v=rShow(r),vb=/^All /.test(subj)?"are":"is";return esc(r.text||(m==="list"?"New prices on "+subj.charAt(0).toLowerCase()+subj.slice(1):subj+" "+vb+(m==="price"?" just":"")))+(v?" <b>"+v+"</b>":"")}
function nailRuleObj(ti,normal,lk){var T=NAILS.types[ti],best=null,o=null;dRules("nails").forEach(function(r){if(r.scope==="all"||r.scope===T.n){var p=rv(r,normal,T.n,lk);if(p!==null&&(best===null||p<best)){best=p;o=r}}});return o}
function nailRule(ti,normal,lk){var T=NAILS.types[ti],best=null;dRules("nails").forEach(function(r){if(r.scope==="all"||r.scope===T.n){var p=rv(r,normal,T.n,lk);if(p!==null&&(best===null||p<best))best=p}});return best}
function applyDisc(){SERVICES[0].items.forEach(function(it){if(it[4]){if(it[2]>0){var ep=extraPrice("ladd:"+it[3],it[2],"lashes");if(ep!==null){it.was=it[2];it[2]=ep}}return}var best=it[2],rl=null;dRules("lashes").forEach(function(r){if(r.scope==="all"||r.scope===it[3]){var p=rv(r,it[2],it[3]);if(p!==null&&p<best){best=p;rl=r}}});if(best<it[2]){it.was=it[2];it[2]=best;it.rule=rl}})}
applyDisc();
function extraPrice(key,normal,t){var best=null;dRules(t||"nails").forEach(function(r){if(r.target!=="prices")return;var p=rv(r,normal,key);if(p!==null&&(best===null||p<best))best=p});return best}

var $=function(i){return document.getElementById(i)};
var sel={},day=null,time=null,paid=false;
var money=function(n){return CFG.sym+n.toLocaleString("en")};
var fmtT=function(m){var h=Math.floor(m/60),mm=m%60,ap=h>=12?"pm":"am";h=h%12||12;return h+":"+(mm<10?"0":"")+mm+ap};
var DN=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
var key=function(d,m){var p=function(n){return(n<10?"0":"")+n};return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())+" "+p(Math.floor(m/60))+":"+p(m%60)};

var MAPQ="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(CFG.address);
$("mapLink").href=MAPQ;$("bDir").href=MAPQ;
$("bWA").href="https://wa.me/"+CFG.whatsapp+"?text="+encodeURIComponent("Hi DeeBeauty, I’d like to ask about a booking.");
$("bCall").href="tel:+"+CFG.whatsapp;$("bMail").href="mailto:"+CFG.email;
$("bIG").href=CFG.instagram;$("bTT").href=CFG.tiktok;
$("bCall").textContent="+"+CFG.whatsapp.replace(/(\d{3})(\d{3})(\d{3})(\d+)/,"$1 $2 $3 $4");$("bMail").textContent=CFG.email;

SERVICES.forEach(function(g,gi){var box=$(gi?"svcN":"svcL"),mn=1e9,lastTy="";
 g.items.forEach(function(it,ii){var k=gi+"-"+ii,b=document.createElement("button"),ty=it[4]?"a":(it[3]?"s":"o");if(!it[4])mn=Math.min(mn,it[2]);
  if(gi===0&&ty!==lastTy){var hh=document.createElement("h3");hh.className="grp";hh.textContent={s:"Lash sets",a:"Add-ons · on top of any lash set",o:"Other lash services"}[ty];box.appendChild(hh);lastTy=ty}
  b.type="button";b.className="svc";b.setAttribute("aria-pressed","false");
  var im=gi===0?'<span class="svc-im">'+(LASHIMG[it[3]]?'<img src="'+LASHIMG[it[3]]+'" alt="'+it[0]+' reference" loading="lazy">':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 13c3.2-4.2 15.8-4.2 19 0-3.2 4.2-15.8 4.2-19 0z"/><circle cx="12" cy="13" r="2.6"/><path d="M5 8.5 3.6 6.5M9 7l-.8-2.4M12 6.5V4M15 7l.8-2.4M19 8.5l1.4-2"/></svg>')+'</span>':"";
  b.innerHTML=im+'<span class="n">'+it[0]+'<small>'+(it[4]?"Add-on":durText(CFG.dur.lash))+'</small></span><b>'+(it[4]?(it[2]?(it.was?"<s>+"+money(it.was)+"</s> ":"")+"+"+money(it[2]):"Free"):(it.was?'<s>'+money(it.was)+'</s>':'')+money(it[2]))+'</b><span class="tick">✓</span>';if(it[4])b.setAttribute("data-add",it[3]);
  b.onclick=function(){if(sel[k])delete sel[k];else sel[k]=it;b.setAttribute("aria-pressed",!!sel[k]);time=null;update()};box.appendChild(b)});
 $(gi?"cardN":"cardL").textContent=g.items.filter(function(x){return!x[4]}).length+" services · from "+money(mn)});
dRules("lashes").forEach(function(r){if(!r.text)return;var hit=SERVICES[0].items.some(function(it){return!it[4]&&it.was!=null&&(r.scope==="all"||r.scope===it[3])&&rv(r,it.was,it[3])!==null});if(!hit)return;var pr=document.createElement("div");pr.className="nb-promo";pr.style.marginBottom="10px";pr.innerHTML='<span class="tag">Discount</span><span class="t">'+rLine(r,"Every lash set")+(ruleNote(r)?'<small style="display:block;font-size:.8rem;opacity:.8;margin-top:4px">'+esc(ruleNote(r))+'</small>':'')+'</span>';var bx=$("svcL");bx.insertBefore(pr,bx.firstChild)});bundleBanners($("svcL"));totalBanners($("svcL"));(function(){var bx=document.createElement("div");bx.id="bxL";bx.className="bx";bx.hidden=true;$("svcL").appendChild(bx)})();

var PH=[];for(var q=0;q<12;q++)PH.push({cat:q%2?"nails":"lashes",best:q<6,pic:q===0?"lash":q===1?"nails":""});
var G=GALLERY.length?GALLERY:PH;
var LASH='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 13c3.2-4.2 15.8-4.2 19 0-3.2 4.2-15.8 4.2-19 0z"/><circle cx="12" cy="13" r="2.6"/><path d="M5 8.5 3.6 6.5M9 7l-.8-2.4M12 6.5V4M15 7l.8-2.4M19 8.5l1.4-2"/></svg>',
 NAIL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 21V10a4 4 0 0 1 8 0v11z"/><path d="M10.6 9.5v4"/><path d="M5 21h14"/></svg>';
function openGalleryImage(src,kind,label){
 if(!src)return;
 var box=document.getElementById("galleryLightbox");
 if(!box){box=document.createElement("div");box.id="galleryLightbox";box.className="gallery-lightbox";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-label","Expanded gallery picture");
  box.innerHTML='<button type="button" class="gl-close" aria-label="Close picture">×</button><div class="gl-stage"></div><div class="gl-caption"></div>';document.body.appendChild(box);
  box.addEventListener("click",function(e){if(e.target===box||e.target.classList.contains("gl-close"))closeGalleryImage()});
  box.querySelector(".gl-close").addEventListener("click",closeGalleryImage);
 }
 var stage=box.querySelector(".gl-stage");stage.innerHTML="";
 var media=document.createElement(kind==="video"?"video":"img");media.src=src;
 if(kind==="video"){media.controls=true;media.autoplay=true;media.playsInline=true}
 else {media.alt=label||"DeeBeauty gallery picture"}
 stage.appendChild(media);box.querySelector(".gl-caption").textContent=label||"DeeBeauty · Our work";
 box.classList.add("open");document.body.classList.add("gallery-lock");box.querySelector(".gl-close").focus();
}
function closeGalleryImage(){var box=document.getElementById("galleryLightbox");if(!box)return;box.classList.remove("open");document.body.classList.remove("gallery-lock");var v=box.querySelector("video");if(v)v.pause()}
 document.addEventListener("keydown",function(e){if(e.key==="Escape")closeGalleryImage()});
function tile(g,i){var d=document.createElement("div"),lash=g.cat!=="nails",ic=lash?LASH:NAIL;
 d.className="tile v"+(i%4)+(g.pic?" pic pic-"+g.pic:"")+(g.src?" hasimg":"");
 d.setAttribute("role","button");d.setAttribute("tabindex","0");d.setAttribute("aria-label","Open "+(lash?"lashes":"nails")+" picture");
 d.innerHTML=(g.src?(g.video?'<video src="'+g.src+'" autoplay muted loop playsinline preload="metadata"></video>':'<img src="'+g.src+'" alt="'+(g.cat==="lashes"?"Cluster lashes":"Custom nails")+' by DeeBeauty, Ojo, Lagos" loading="lazy"'+(g.pos?' style="object-position:'+g.pos+'"':'')+'>'):(g.pic?'':'<span class="ph-ic">'+ic+'</span>'))+'<span class="tg">'+ic+(lash?"Lashes":"Nails")+'</span>';
 d.addEventListener("click",function(){var media=d.querySelector("img,video"),src=g.src||(media&&media.currentSrc)||"";if(!src&&g.pic){var bg=getComputedStyle(d,"::before").backgroundImage;var m=bg.match(/^url\(["']?(.*?)["']?\)$/);if(m)src=m[1]}
  if(!src&&g.pic){var css=getComputedStyle(document.documentElement).getPropertyValue(g.pic==="lash"?"--img-lash":"--img-nails");var m=css.match(/url\(["']?(.*?)["']?\)/);if(m)src=m[1]}
  openGalleryImage(src,g.video?"video":"image","DeeBeauty · "+(lash?"Lashes":"Nails"));});
 d.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();d.click()}});
 return d}
function fill(id,list){var b=$(id);b.innerHTML="";list.forEach(function(g,i){var t=tile(g,i);t.style.setProperty("--i",i);b.appendChild(t)})}
var best=G.filter(function(g){return g.best});if(!best.length)best=G.slice(0,6);
fill("gal",best.slice(0,6));
[["lashes","galLashes","gwL"],["nails","galNails","gwN"]].forEach(function(c){var l=G.filter(function(g){return g.cat===c[0]});$(c[2]).hidden=!l.length;fill(c[1],l)});
var fl="all";
function drawAll(){fill("galAll",G.filter(function(g){return fl==="all"||g.cat===fl}));
 document.querySelectorAll(".chip").forEach(function(c){c.setAttribute("aria-pressed",c.getAttribute("data-f")===fl)})}
document.querySelectorAll(".chip").forEach(function(c){c.onclick=function(){fl=c.getAttribute("data-f");drawAll()}});
drawAll();
(function(){var els=document.querySelectorAll(".gal");
 if("IntersectionObserver" in window){var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");o.unobserve(e.target)}})},{threshold:.08});[].forEach.call(els,function(g){o.observe(g)})}
 else [].forEach.call(els,function(g){g.classList.add("in")})})();

var VIEWS=["home","lashes","nails","gallery"],prevV="home",SITE="https://deebeautystudio.com.ng";
var META={home:["Dee Beauty | Cluster Lashes & Custom Nails in Iba, Ojo, Lagos","Book cluster lashes, gel and acrylic nails at Dee Beauty in Iba, Ojo, Lagos. See prices, browse our work, pick a time and book online in minutes.","/"],
 lashes:["Cluster Lashes in Iba, Ojo, Lagos | Dee Beauty","See cluster lash styles and prices at Dee Beauty in Iba, Ojo, Lagos, then pick a time and book your set online.","/lashes/"],
 nails:["Gel & Acrylic Nails in Iba, Ojo, Lagos | Dee Beauty","Choose gel or acrylic, your shape and length, add your inspo photos and book your nails online at Dee Beauty in Iba, Ojo, Lagos.","/nails/"],
 gallery:["Cluster Lash & Nail Gallery | Dee Beauty, Ojo, Lagos","Browse cluster lash and nail sets by Dee Beauty in Iba, Ojo, Lagos. Find your look, then book online.","/gallery/"]};
function seoSet(v){var m=META[v];document.title=m[0];
 [["meta[name=description]","content",m[1]],["link[rel=canonical]","href",SITE+m[2]],["meta[property='og:url']","content",SITE+m[2]],["meta[property='og:title']","content",m[0]],["meta[property='og:description']","content",m[1]],["meta[name='twitter:title']","content",m[0]],["meta[name='twitter:description']","content",m[1]]].forEach(function(x){var e=document.querySelector(x[0]);if(e)e.setAttribute(x[1],x[2])})}
function route(x){
 var u=typeof x==="string"?x:location.pathname+location.hash,i=u.indexOf("#"),p=i<0?u:u.slice(0,i),h=i<0?"":u.slice(i);
 if(u.charAt(0)==="#")p="/";
 var m=p.match(/^\/(lashes|nails|gallery)(\/|\/index\.html)?$/),v=m?m[1]:"home";
 VIEWS.forEach(function(x){$("view-"+x).hidden=(x!==v)});
 document.body.setAttribute("data-view",v);seoSet(v);
 if(v!=="home"){window.scrollTo({top:0,behavior:"instant"})}
 else{var el=h.length>1?document.getElementById(h.slice(1)):null;
  if(el){requestAnimationFrame(function(){el.scrollIntoView()})}
  else if(prevV!=="home"){window.scrollTo({top:0,behavior:"instant"})}}
 prevV=v;update()}
function nav(h){var t=h.charAt(0)==="#"?"/"+h:h;try{history.pushState(null,"",t)}catch(_){}route(t)}
window.addEventListener("hashchange",route);
window.addEventListener("popstate",function(){route()});
/* real URLs (/lashes/, /nails/, /gallery/) switch views without a reload; other in-page links are handled here too, even inside an iframe */
document.addEventListener("click",function(e){
 var a=e.target.closest&&e.target.closest('a[href^="#"],a[href^="/#"],a[href="/"],a[href="/lashes/"],a[href="/nails/"],a[href="/gallery/"]');
 if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target==="_blank")return;
 var h=a.getAttribute("href");if(!h||h==="#")return;
 e.preventDefault();nav(h)});

(function(){
 function mk(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
 function stars(n){var w=mk("span","stars");w.setAttribute("role","img");w.setAttribute("aria-label",n+" out of 5 stars");for(var i=1;i<=5;i++){w.appendChild(mk("i",i<=n?"on":"","★"))}return w}
 function ini(n){var p=n.trim().split(/\s+/);return ((p[0]||"?")[0]+(p[1]?p[1][0]:"")).toUpperCase()}
 function card(r,pend,i){var c=mk("article","rv");c.style.setProperty("--i",i||0);
  var media=r.media&&r.media.length?r.media:(r.photo?[{url:r.photo,type:"image"}]:[]);if(media.length){var mg=mk("div","rv-media-grid");media.slice(0,2).forEach(function(m){var ph=mk("div","rv-ph");if(m.type&&m.type.indexOf("video/")===0||m.type==="video"){var vd=document.createElement("video");vd.src=m.url;vd.controls=true;vd.playsInline=true;vd.preload="metadata";vd.setAttribute("aria-label",r.name+"’s video review");ph.appendChild(vd)}else{var im=document.createElement("img");im.src=m.url;im.alt=r.name+"’s set";im.loading="lazy";ph.appendChild(im)}mg.appendChild(ph)});c.appendChild(mg)}
  var hd=mk("div","rv-hd");hd.appendChild(stars(r.stars));var qm=mk("span","rv-qm","\u201C");qm.setAttribute("aria-hidden","true");hd.appendChild(qm);c.appendChild(hd);
  c.appendChild(mk("p","",r.text));
  var top=mk("div","rv-top"),who=mk("div");who.appendChild(mk("b","",r.name));
  var av=mk("span","rv-av");av.innerHTML='<svg class="crown" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8.5l4.6 3.9L12 5l4.4 7.4L21 8.5 19.3 18H4.7z" fill="currentColor"/><rect x="5" y="19" width="14" height="1.8" rx=".9" fill="currentColor"/></svg>';av.appendChild(document.createTextNode(ini(r.name)));top.appendChild(av);top.appendChild(who);
  if(r.service){var sv=mk("span","rv-svc");sv.innerHTML=(r.service==="Nails"?NAIL:LASH);sv.appendChild(document.createTextNode(r.service));top.appendChild(sv)}
  c.appendChild(top);
  if(pend)c.appendChild(mk("span","rv-pend","Pending approval · only you can see this"));
  return c}
 // Two full-width gallery-image lanes form the moving background.
 var bgItems=G.filter(function(g){return g&&((g.src&&!g.video)||g.pic)}).slice(0,14);
 if(!bgItems.length)bgItems=G.filter(function(g){return g&&g.src&&!g.video}).slice(0,14);
 function bgSrc(g){
  if(g.src)return g.src;
  if(g.pic){var key=g.pic==="lash"?"--img-lash":"--img-nails",v=getComputedStyle(document.documentElement).getPropertyValue(key),m=v.match(/url\(["']?(.*?)["']?\)/);return m?m[1]:""}
  return "";
 }
 function fillBgTrack(id,reverse){var track=$(id);if(!track)return;var items=reverse?bgItems.slice().reverse():bgItems.slice();items.concat(items).forEach(function(g,i){var src=bgSrc(g);if(!src)return;var im=document.createElement("img");im.src=src;im.alt="";im.loading=i<items.length?"eager":"lazy";im.decoding="async";track.appendChild(im)});}
 fillBgTrack("rvBgTrack",false);fillBgTrack("rvBgTrackTwo",true);
 var box=$("rev"),previewLimit=8,viewAll=$("rvViewAll"),allOverlay=$("rvAllOverlay"),allGrid=$("rvAllGrid"),allFilter="all";
 REVIEWS.slice(0,previewLimit).forEach(function(r,i){box.appendChild(card(r,false,i))});
 if(!REVIEWS.length)box.appendChild(mk("p","rv-empty","No reviews yet. Be the first to share your experience."));
 if(REVIEWS.length>previewLimit){viewAll.hidden=false;viewAll.textContent="View all "+REVIEWS.length+" reviews  ↗";}
 function renderAllReviews(){allGrid.innerHTML="";var rows=REVIEWS.filter(function(r){return allFilter==="all"||r.service===allFilter});rows.forEach(function(r,i){allGrid.appendChild(card(r,false,i))});$("rvAllCount").textContent=rows.length+" "+(rows.length===1?"review":"reviews")+(allFilter==="all"?"":" · "+allFilter.toLowerCase());$("rvAllIntro").textContent=allFilter==="all"?"Every visit has a story. Here are some of theirs.":"A closer look at the love for our "+allFilter.toLowerCase()+" services.";}
 function closeAllReviews(){allOverlay.hidden=true;allOverlay.setAttribute("aria-hidden","true");document.body.classList.remove("rv-all-open");}
 viewAll.onclick=function(){allFilter="all";[].forEach.call(allOverlay.querySelectorAll("[data-rv-filter]"),function(b){var on=b.dataset.rvFilter==="all";b.classList.toggle("on",on);b.setAttribute("aria-pressed",String(on))});renderAllReviews();allOverlay.hidden=false;allOverlay.setAttribute("aria-hidden","false");document.body.classList.add("rv-all-open");$("rvAllClose").focus();};
 $("rvAllClose").onclick=closeAllReviews;$("rvAllBack").onclick=closeAllReviews;
 allOverlay.addEventListener("click",function(e){if(e.target===allOverlay)closeAllReviews()});
 allOverlay.querySelectorAll("[data-rv-filter]").forEach(function(b){b.onclick=function(){allFilter=b.dataset.rvFilter;allOverlay.querySelectorAll("[data-rv-filter]").forEach(function(x){var on=x===b;x.classList.toggle("on",on);x.setAttribute("aria-pressed",String(on))});renderAllReviews()}});
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!allOverlay.hidden)closeAllReviews()});
 if("IntersectionObserver" in window){var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();box.classList.add("in")}},{threshold:.15});o.observe(box)}else{box.classList.add("in")}
 var nav=$("rvNav"),dots=$("rvDots"),prv=$("rvPrev"),nxt=$("rvNext"),hold=false,holdT=0,vis=false,raf=0;
 function cs(){return box.querySelectorAll(".rv")}
 function step(){var c=cs();return c.length>1?c[1].offsetLeft-c[0].offsetLeft:0}
 function over(){return box.scrollWidth>box.clientWidth+6}
 function atEnd(){return box.scrollLeft+box.clientWidth>=box.scrollWidth-4}
 function sync(){var o2=over();nav.hidden=!o2;if(!o2)return;var d=dots.children,i=Math.round(box.scrollLeft/(step()||1));if(atEnd())i=d.length-1;i=Math.max(0,Math.min(d.length-1,i));
  [].forEach.call(d,function(x,j){x.classList.toggle("on",j===i)});prv.disabled=box.scrollLeft<4;nxt.disabled=atEnd()}
 function goTo(i){var c=cs();box.scrollTo({left:c[i].offsetLeft-c[0].offsetLeft,behavior:"smooth"})}
 function build(){dots.innerHTML="";[].forEach.call(cs(),function(x,i){var b=document.createElement("button");b.type="button";b.setAttribute("aria-label","Go to review "+(i+1));b.onclick=function(){pause(9000);goTo(i)};dots.appendChild(b)});sync()}
 function pause(ms){hold=true;clearTimeout(holdT);holdT=setTimeout(function(){hold=false},ms)}
 prv.onclick=function(){pause(9000);box.scrollBy({left:-step(),behavior:"smooth"})};
 nxt.onclick=function(){pause(9000);box.scrollBy({left:step(),behavior:"smooth"})};
 box.addEventListener("scroll",function(){if(!raf)raf=requestAnimationFrame(function(){raf=0;sync()})},{passive:true});
 ["touchstart","wheel","keydown","focusin"].forEach(function(ev){box.addEventListener(ev,function(){pause(9000)},{passive:true})});
 box.addEventListener("mouseenter",function(){hold=true;clearTimeout(holdT)});box.addEventListener("mouseleave",function(){pause(1500)});
 window.addEventListener("resize",sync);window.addEventListener("load",sync);
 if("IntersectionObserver" in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting},{threshold:.3}).observe(box);else vis=true;
 if(!(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches)){setInterval(function(){if(hold||document.hidden||!vis||!over())return;if(atEnd())box.scrollTo({left:0,behavior:"smooth"});else box.scrollBy({left:step(),behavior:"smooth"})},5500)}
 build();

 var w=$("rvW"),btn=$("rvOpen"),rate=0,svc="",form=$("rvForm"),ok=$("rvOk"),file=$("rvFile"),mediaPreview=$("rvMediaPreview"),mediaFiles=[],mediaUrls=[];
 function revokeMedia(){mediaUrls.forEach(function(u){URL.revokeObjectURL(u)});mediaUrls=[]}
 function renderMedia(){mediaPreview.innerHTML="";mediaFiles.forEach(function(f,i){var item=mk("div","rvf-media-item"),u=mediaUrls[i];if(f.type.indexOf("video/")===0){var v=document.createElement("video");v.src=u;v.muted=true;v.playsInline=true;v.preload="metadata";item.appendChild(v)}else{var im=document.createElement("img");im.src=u;im.alt="Selected review media";item.appendChild(im)}var rm=mk("button","","×");rm.type="button";rm.setAttribute("aria-label","Remove media "+(i+1));rm.onclick=function(){mediaFiles.splice(i,1);revokeMedia();mediaUrls=mediaFiles.map(function(x){return URL.createObjectURL(x)});renderMedia()};item.appendChild(rm);mediaPreview.appendChild(item)});$("rvMediaCount").textContent=mediaFiles.length+" of 2 selected";$("rvMediaLabel").style.display=mediaFiles.length>=2?"none":"flex"}
 file.onchange=function(){var incoming=[].slice.call(file.files||[]);file.value="";if(mediaFiles.length+incoming.length>2){$("rvMsg").textContent="You can add a maximum of 2 photos or videos.";incoming=incoming.slice(0,Math.max(0,2-mediaFiles.length))}for(var i=0;i<incoming.length;i++){var f=incoming[i];if(!(/^image\//.test(f.type)||/^video\//.test(f.type))){$("rvMsg").textContent="Please choose an image or video file.";continue}if(f.size>30*1024*1024){$("rvMsg").textContent="Each file must be under 30 MB.";continue}mediaFiles.push(f)}revokeMedia();mediaUrls=mediaFiles.map(function(x){return URL.createObjectURL(x)});renderMedia()};
 function reset(){form.reset();rate=0;svc="";sb.forEach(function(x){x.classList.remove("on");x.setAttribute("aria-checked","false")});[].forEach.call(pills,function(x){x.setAttribute("aria-pressed","false")});$("rvCount").textContent="0/400";$("rvMsg").textContent="";mediaFiles=[];revokeMedia();renderMedia()}
 /* the form's open/close, star rating, service pills and character counter */
 var sbox=$("rvStars"),sb=[],pills=$("rvPills").querySelectorAll("button");
 function paint(){sb.forEach(function(x,i){x.classList.toggle("on",i<rate);x.setAttribute("aria-checked",i+1===rate?"true":"false");x.tabIndex=(rate?i+1===rate:i===0)?0:-1})}
 for(var q=1;q<=5;q++)(function(n){var b=document.createElement("button");b.type="button";b.setAttribute("role","radio");b.setAttribute("aria-checked","false");b.setAttribute("aria-label",n+(n>1?" stars":" star"));b.textContent="★";
  b.onclick=function(){rate=n;paint();b.classList.remove("pop");void b.offsetWidth;b.classList.add("pop")};
  b.onkeydown=function(e){var d=(e.key==="ArrowRight"||e.key==="ArrowUp")?1:(e.key==="ArrowLeft"||e.key==="ArrowDown")?-1:0;if(!d)return;e.preventDefault();rate=Math.max(1,Math.min(5,(rate||0)+d));paint();sb[rate-1].focus()};
  sb.push(b);sbox.appendChild(b)})(q);
 paint();
 [].forEach.call(pills,function(p){p.onclick=function(){var on=p.getAttribute("aria-pressed")==="true";[].forEach.call(pills,function(x){x.setAttribute("aria-pressed","false")});if(on)svc="";else{p.setAttribute("aria-pressed","true");svc=p.textContent.trim()}}});
 $("rvText").oninput=function(){$("rvCount").textContent=this.value.length+"/400"};
 function setOpen(o){w.classList.toggle("open",o);if(o)w.removeAttribute("inert");else w.setAttribute("inert","");btn.setAttribute("aria-expanded",o?"true":"false");if(o)setTimeout(function(){w.scrollIntoView({behavior:"smooth",block:"nearest"})},300)}
 btn.onclick=function(){setOpen(!w.classList.contains("open"))};
 form.onsubmit=function(e){e.preventDefault();var nm=$("rvName").value.trim(),tx=$("rvText").value.trim(),m=$("rvMsg");
  if(nm.length<2){m.textContent="Please add your name.";$("rvName").focus();return}
  if(!rate){m.textContent="Tap the stars to rate your visit.";return}
  if(tx.length<10){m.textContent="Tell us a little more about your visit.";$("rvText").focus();return}
  m.textContent="";var files=mediaFiles.slice(),localMedia=files.map(function(f,i){return {url:mediaUrls[i],type:f.type}});
  var sbtn=form.querySelector("button[type=submit]"),U=window.__U,K=window.__K;sbtn.disabled=true;m.textContent="Sending your review…";
  function finish(sent){sbtn.disabled=false;m.textContent="";
   var em=box.querySelector(".rv-empty");if(em)em.remove();
   var pc=card({name:nm,stars:rate,service:svc,text:tx,media:localMedia},true,0);pc.style.animation="none";box.appendChild(pc);build();pause(12000);
   setTimeout(function(){pc.scrollIntoView({behavior:"smooth",block:"nearest",inline:"center"})},350);
   var wa=$("rvWa");
   if(sent){wa.hidden=true;$("rvOkT").textContent="Your review has been sent to Dee. It will appear here once she approves it."}
   else{wa.hidden=false;$("rvOkT").textContent="We couldn’t send it just now. Please send your review to Dee on WhatsApp so she gets it. It will appear here once she approves it.";
    wa.href="https://wa.me/"+CFG.whatsapp+"?text="+encodeURIComponent("Hi DeeBeauty, here is my review.\n"+"★".repeat(rate)+" ("+rate+"/5)\nName: "+nm+(svc?"\nService: "+svc:"")+"\n“"+tx+"”"+(files.length?"\n(I have "+files.length+" photo/video attachment(s) to send separately.)":""))}
   form.hidden=true;ok.hidden=false}
  Promise.all(files.map(function(f,i){var ext=(f.name.split(".").pop()||"jpg").toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,5)||"jpg",p=Date.now().toString(36)+"-"+i+"-"+Math.random().toString(36).slice(2,8)+"."+ext;
    return fetch(U+"/storage/v1/object/reviews/"+p,{method:"POST",headers:{apikey:K,Authorization:"Bearer "+K,"Content-Type":f.type||"application/octet-stream"},body:f}).then(function(r){if(!r.ok)throw 0;return{url:U+"/storage/v1/object/public/reviews/"+p,type:f.type}})}))
   .then(function(media){return fetch(U+"/rest/v1/reviews",{method:"POST",headers:{apikey:K,Authorization:"Bearer "+K,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({name:nm,stars:rate,service:svc||null,text:tx,media:media})}).then(function(r){if(!r.ok)throw 0})})
   .then(function(){finish(true)},function(){finish(false)})};
 $("rvDone").onclick=function(){setOpen(false);setTimeout(function(){reset();ok.hidden=true;form.hidden=false},500)};
})();
POLICIES.forEach(function(p){var d=document.createElement("div");d.className="pl";d.innerHTML='<svg class="pl-ic" viewBox="0 0 24 24" aria-hidden="true">'+POLICY_ICONS[p[2]]+'</svg><h3>'+p[0]+'</h3><p>'+p[1]+'</p>';$("pol").appendChild(d)});
for(var w=1;w<=7;w++){var dd=w%7,H=CFG.hours[dd],r=document.createElement("div");r.innerHTML="<span>"+DN[dd]+"</span><span>"+(H?fmtT(H[0]*60)+" – "+fmtT(H[1]*60):"Closed")+"</span>";$("hrs").appendChild(r)}

$("fhrs").innerHTML=$("hrs").innerHTML;
/* offer pop-up: shown once a day (Lagos time) while a bundle offer is on */
(function(){
 var r=bundleRule(),o=$("ofr");if(!r||!o)return;
 var T=new Date(Date.now()+36e5).toISOString().slice(0,10);
 try{if(localStorage.getItem("dbOfr")===T)return}catch(e){}
 var mo=r.until?new Date(r.until+"T12:00:00").toLocaleDateString("en-GB",{month:"long"}):"",
  u=r.until?"Ends "+new Date(r.until+"T12:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short"}):"";
 $("ofrB").textContent="You’re right on time for our "+(mo?mo+" ":"")+"bundle!";
 $("ofrP").innerHTML="Book any lash set and any nail set together "+bfor(r,1)+"<br><b>"+bv(r)+"</b>";
 $("ofrS").textContent=[bundleNote(r),u].filter(Boolean).join(" · ");
 function busy(){return typeof sel==="object"&&sel&&Object.keys(sel).length>0}
 function close(){o.classList.add("out");setTimeout(function(){o.hidden=true;o.classList.remove("out")},300);document.documentElement.classList.remove("ofr-lock")}
 function show(){o.hidden=false;document.documentElement.classList.add("ofr-lock");try{localStorage.setItem("dbOfr",T)}catch(e){}setTimeout(function(){var f=o.querySelector(".ofr-both");if(f)f.focus()},80)}
 o.addEventListener("click",function(e){if(e.target===o||e.target.closest(".ofr-x")||e.target.closest(".ofr-later")||e.target.closest("a[href]"))close()});
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!o.hidden)close()});
 setTimeout(function(){var cp=$("cbPanel");if(busy()||(cp&&!cp.hidden))return;show()},2500);
})();
/* FAQ chat box: normal question and answer (no AI). Unknown questions go to WhatsApp. Edit CHAT below to change or add answers.
   q = the question shown to clients. s = strong keywords (worth 2), k = weak keywords (worth 1). a = the answer. go = buttons. */
(function(){
 var fab=$("cbFab"),pn=$("cbPanel"),M=$("cbM"),S=$("cbS"),I=$("cbI"),F=$("cbF"),asked={},started=false,busy=false;
 function wa(t){return"https://wa.me/"+CFG.whatsapp+"?text="+encodeURIComponent(t)}
 function lashSets(){return SERVICES[0].items.filter(function(x){return!x[4]&&x[2]>0})}
 function lp(it){return(it.was?"<s>"+money(it.was)+"</s> ":"")+"<b>"+money(it[2])+"</b>"}
 function nailMin(ti,disc){var T=NAILS.types[ti];return Math.min.apply(null,Object.keys(T.p).map(function(k){var d=disc?nailRule(ti,T.p[k],k):null;return d===null?T.p[k]:d}))}
 function lashLine(){return lashSets().map(function(it){return esc(it[0])+" "+lp(it)}).join("<br>")}
 function nailLine(){return NAILS.types.map(function(T,i){var a=nailMin(i,0),b=nailMin(i,1);return esc(T.n)+" from "+(b<a?"<s>"+money(a)+"</s> ":"")+"<b>"+money(b)+"</b>"}).join("<br>")}
 function toesLine(){return(NAILS.toes||[]).map(function(t){return esc(t[0])+" <b>"+money(t[2])+"</b>"}).join("<br>")}
 function hours(){var N=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],o=[1,2,3,4,5,6,0],i=0,out=[],lab=function(d){var H=CFG.hours[d];return H?fmtT(H[0]*60)+" – "+fmtT(H[1]*60):"Closed"};
  while(i<7){var j=i;while(j+1<7&&lab(o[j+1])===lab(o[i]))j++;out.push((j>i?N[o[i]]+" to "+N[o[j]]:N[o[i]])+": <b>"+lab(o[i])+"</b>");i=j+1}return out.join("<br>")}
 function phone(){return("+"+CFG.whatsapp).replace(/^(\+234)(\d{3})(\d{3})(\d{4})$/,"$1 $2 $3 $4")}
 function offers(){var out=[];
  dRules("nails").forEach(function(r){var hit=NAILS.types.some(function(T){return(r.scope==="all"||r.scope===T.n)&&Object.keys(T.p).some(function(k){return rv(r,T.p[k],T.n,k)!==null})});if(hit)out.push("Nails: "+rLine(r,r.scope==="all"?"Every nail set":"All "+r.scope+" sets"))});
  dRules("lashes").forEach(function(r){var it=SERVICES[0].items.filter(function(x){return!x[4]&&x.was!=null&&(r.scope==="all"||r.scope===x[3])&&rv(r,x.was,x[3])!==null});if(it.length)out.push("Lashes: "+rLine(r,r.scope==="all"?"Every lash set":it[0][0]))});
  dRules("bundle").forEach(function(r){out.push("Bundle: "+esc(r.text||"lash set + nail set together")+" <b>"+bv(r)+"</b>"+(r.until?" (until "+new Date(r.until+"T12:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short"})+")":"")+(bundleNote(r)?", "+bundleNote(r):""))});
  dRules("total").forEach(function(r){out.push("Whole booking: "+esc(r.text||"Discount")+" <b>"+tShow(r)+"</b>"+(+r.min>0?" when you spend "+money(+r.min)+" or more":""))});
  return out}
 function bundleLine(){var r=bundleRule();if(!r)return"";var u=r.until?" until "+new Date(r.until+"T12:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short"}):"";return"<br><br>💗 <b>Bundle:</b> any lash set + any nail set together "+bfor(r)+" <b>"+bv(r)+"</b>"+u+(bundleNote(r)?" ("+bundleNote(r)+")":"")}
 var CHAT=[
  {q:"How do I book an appointment?",s:["book","appointment","reserve","slot"],k:["how","schedule","pick","date","calendar"],
   a:function(){return"Choose a service, pick a day and time on the calendar, then pay a <b>"+Math.round(CFG.depositPct*100)+"% deposit</b> to secure your slot. The balance is paid at your appointment."},go:[["Book now","#book"],["See services","#services"]]},
  {q:"How much do your services cost?",s:["price","prices","how much","cost","rates","pricing"],k:["pay","charge","fee","expensive","cheap"],
   a:function(){return"<b>Lashes</b><br>"+lashLine()+"<br><br><b>Nails</b><br>"+nailLine()+"<br>(nail prices depend on length)"+bundleLine()},go:[["See all prices","#services"]]},
  {q:"What is the lash + nail bundle?",s:["bundle","together","combo","package","lashes and nails","nails and lashes","lash and nail","nail and lash"],k:["offer","deal","how much","price","cost","much","both"],
   a:function(){var r=bundleRule();if(!r)return"There’s no bundle on right now. You can still book lashes and nails in one visit at the normal prices.";var u=r.until?" (until "+new Date(r.until+"T12:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short"})+")":"";
    return"Right now you can book <b>any lash set + any nail set together "+bfor(r)+" "+bv(r)+"</b>"+u+"."+(bundleNote(r)?" "+bundleNote(r).charAt(0).toUpperCase()+bundleNote(r).slice(1)+".":"")+" Pick both on the site and the bundle price applies automatically."},go:[["Lashes","/lashes/"],["Nails","/nails/"],["Both together","/nails/"]]},
  {q:"How much are lashes?",min:3,s:["lash","lashes","eyelash","eyelashes","classic","hybrid","volume"],k:["price","cost","how much","much","set"],
   a:function(){return"<b>Lash sets</b><br>"+lashLine()+"<br><br>Extras like cateye or wispy are charged on top. Ask me about “add-ons”."+bundleLine()},go:[["Book lashes","/lashes/"]]},
  {q:"How much are nails?",min:3,s:["nail","nails","gel","acrylic","manicure","toes","toe","pedicure"],k:["price","cost","how much","much","set","short","medium","long"],
   a:function(){var t=toesLine();return"<b>Nail sets</b><br>"+nailLine()+"<br>Price goes up with length ("+NAILS.lengths.map(function(L){return esc(L.n).toLowerCase()}).join(", ")+")."+(t?"<br><br><b>Toes</b><br>"+t:"")+bundleLine()},go:[["Book nails","/nails/"]]},
  {q:"What add-ons do you offer?",s:["add-on","add-ons","addon","addons","extra","extras","cateye","wispy","chrome","french","3d"],k:["design","tip","flowers","bottom","removal","remove"],
   a:function(){var l=SERVICES[0].items.filter(function(x){return x[4]}).map(function(x){return esc(x[0])+" "+(x[2]?"<b>+"+money(x[2])+"</b>":"<b>Free</b>")}).join("<br>"),n=(NAILS.addons||[]).map(function(x){return esc(x[0])+" <b>+"+money(x[2])+"</b>"}).join("<br>");return"<b>Lash add-ons</b><br>"+l+(n?"<br><br><b>Nail add-ons</b><br>"+n:"")+(function(){var r=bundleRule();return r?"<br><br>With the bundle: "+bundleNote(r)+".":""})()}},
  {q:"Do you have any offers or discounts?",s:["discount","discounts","offers","promo","sale","deal","deals","cheaper","special offer"],k:["offer","coupon","code","special","reduced"],
   a:function(){var o=offers();return o.length?"Yes! Right now:<br>"+o.join("<br>"):"There are no offers running right now. Follow us on Instagram to catch the next one."},go:[["Instagram",CFG.instagram]]},
  {q:"What are your opening hours?",s:["hours","open","opening","close","closing","closed"],k:["when","time","days","sunday","monday","saturday","weekend","available","late"],
   a:function(){return"We’re open:<br>"+hours()},go:[["Book a time","#book"]]},
  {q:"Where are you located?",s:["where","location","located","address","directions","find you","map"],k:["come","studio","area","street","far","near"],
   a:function(){return"You’ll find us at <b>"+esc(CFG.address)+"</b>."},go:[["Open in Maps",MAPQ]]},
  {q:"Do I have to pay a deposit?",s:["deposit","payment","pay","paying","opay","transfer"],k:["refund","bank","card","full","balance","how","account"],
   a:function(){return esc(POLICIES[0][1])+" You can also pay in full when you book. You pay by bank transfer to our OPay account and upload your receipt on the website. Your appointment is confirmed once Dee confirms your payment, and we email you."},go:[["Book now","#book"]]},
  {q:"Can I reschedule my appointment?",s:["reschedule","rescheduling","move","change","postpone"],k:["date","time","another","different","appointment"],
   a:function(){return esc(POLICIES[1][1])+" To change yours, message Dee on WhatsApp."},go:[["Message Dee",wa("Hi DeeBeauty, I’d like to reschedule my appointment.")]]},
  {q:"What if I need to cancel?",s:["cancel","cancelling","canceling","cancellation"],k:["refund","deposit","forfeit","lose"],
   a:function(){return esc(POLICIES[2][1])+" Message Dee on WhatsApp to cancel."},go:[["Message Dee",wa("Hi DeeBeauty, I need to cancel my appointment.")]]},
  {q:"What if I’m running late?",s:["late","arrive","arrival","grace","delay","delayed"],k:["traffic","minutes","behind","running"],
   a:function(){return esc(POLICIES[3][1])+" "+esc(POLICIES[4][1])+" "+esc(POLICIES[6][1])+" If you’re stuck, message Dee on WhatsApp."},go:[["Message Dee",wa("Hi DeeBeauty, I’m running late for my appointment.")]]},
  {q:"Do I need inspo photos?",s:["inspo","inspiration","photo","photos","picture","pictures","reference","design"],k:["upload","send","bring","show","idea"],
   a:function(){var n=NAILS.inspoMin||0;return(n?"For nails, please add at least <b>"+n+" inspo photo"+(n>1?"s":"")+"</b> (up to 2) when you book so Dee can match your design. ":"Inspo photos are optional (up to 2). ")+"Toes have their own photo box, and it’s optional (up to 2 photos). For lashes, photos are optional too."}},
  {q:"How long does an appointment take?",s:["long","duration","hours long","how long","takes","take"],k:["time","finish","minutes","session"],
   a:function(){return"Lash sets: about <b>"+durText(CFG.dur.lash)+"</b><br>Nails: about <b>"+durText(CFG.dur.nails)+"</b><br>Toes: about <b>"+durText(CFG.dur.toes)+"</b><br>Your slot is held for the longest time, so you’re never rushed."}},
  {q:"How can I contact Dee?",s:["contact","whatsapp","call","phone","number","email","instagram","reach","talk"],k:["speak","human","message","dm","person"],
   a:function(){return"WhatsApp or call <b>"+phone()+"</b>.<br>Email: "+esc(CFG.email)},go:[["WhatsApp",wa("Hi DeeBeauty, I have a question."),1],["Call","tel:+"+CFG.whatsapp],["Instagram",CFG.instagram]]}
 ];
 var POP=["How do I book an appointment?","How much do your services cost?","What is the lash + nail bundle?","What are your opening hours?","Where are you located?","Do I have to pay a deposit?","Do I need inspo photos?","Do you have any offers or discounts?"].map(function(q){return CHAT.findIndex(function(e){return e.q===q})});
 function norm(t){return" "+t.toLowerCase().replace(/[’']/g,"").replace(/[^a-z0-9+ -]+/g," ").replace(/\s+/g," ").trim()+" "}
 function hasW(n,w){return n.indexOf(" "+w)>-1}
 function score(e,n){var v=0;e.s.forEach(function(w){if(hasW(n,w))v+=2});e.k.forEach(function(w){if(hasW(n,w))v+=1});return v}
 function best(t){var n=norm(t),bi=-1,bs=0;CHAT.forEach(function(e,i){var v=score(e,n);if(v>=(e.min||2)&&v>bs){bs=v;bi=i}});return bi}
 function typed(t){var toks=norm(t).trim().split(" ").filter(function(x){return x.length>=2});if(!toks.length)return[];
  return CHAT.map(function(e,i){var q=norm(e.q),kw=" "+e.s.concat(e.k).join(" "),v=0;toks.forEach(function(tk){if(q.indexOf(" "+tk)>-1)v+=2;else if(kw.indexOf(" "+tk)>-1)v+=1});return{i:i,v:v}}).filter(function(x){return x.v>0}).sort(function(a,b){return b.v-a.v||a.i-b.i}).slice(0,4).map(function(x){return x.i})}
 function bub(cls,html){var d=document.createElement("div");d.className="cb-b "+cls;d.innerHTML=html;M.appendChild(d);M.scrollTop=M.scrollHeight;return d}
 function goHtml(g){return g&&g.length?'<div class="cb-go">'+g.map(function(x){var ext=/^https?:|^tel:/.test(x[1]);return'<a href="'+esc(x[1])+'"'+(/^https?:/.test(x[1])?' target="_blank" rel="noopener"':"")+(x[2]?' class="wa"':"")+">"+esc(x[0])+"</a>"}).join("")+"</div>":""}
 function chips(list,extra){S.innerHTML="";list.forEach(function(i){var b=document.createElement("button");b.type="button";b.textContent=CHAT[i].q;b.onclick=function(){ask(CHAT[i].q,i)};S.appendChild(b)});if(extra)S.appendChild(extra)}
 function popular(){var ok=function(i){return i>-1&&(CHAT[i].q.indexOf("bundle")<0||bundleRule())},P=POP.filter(ok),l=P.filter(function(i){return!asked[i]}).slice(0,5);if(l.length<3)l=P.slice(0,5);chips(l)}
 function reply(html,after){busy=true;var d=bub("bot",'<span class="cb-dots"><i></i><i></i><i></i></span>');setTimeout(function(){d.innerHTML=html;M.scrollTop=M.scrollHeight;busy=false;if(after)after()},380)}
 function ask(q,idx){q=q.trim();if(!q||busy)return;bub("me",esc(q));I.value="";
  if(idx==null||idx<0)idx=best(q);
  if(idx>-1){asked[idx]=1;var e=CHAT[idx];reply(e.a()+goHtml(e.go),popular);S.innerHTML="";return}
  var n=norm(q);
  if(/^ (hi|hello|hey|hiya|good (morning|afternoon|evening))/.test(n)&&n.trim().split(" ").length<=4){reply("Hi! 😊 What would you like to know?",popular);S.innerHTML="";return}
  if(/ (thanks|thank you|thx|appreciate)/.test(n)){reply("You’re welcome! 💕 Anything else?",popular);S.innerHTML="";return}
  if(/^ (bye|goodbye|ok bye)/.test(n)){reply("Bye for now! See you soon. 💕",null);S.innerHTML="";return}
  reply("I don’t have an answer for that one yet. Dee can help you directly on WhatsApp.<div class=\"cb-go\"><a class=\"wa\" target=\"_blank\" rel=\"noopener\" href=\""+esc(wa("Hi DeeBeauty, I have a question: "+q))+"\">Ask Dee on WhatsApp</a></div>",popular);S.innerHTML=""}
 function open(){if(!started){started=true;bub("bot","Hi, queen. I’m here to assist. What questions do you have for me?");popular()}
  pn.hidden=false;fab.setAttribute("aria-expanded","true");fab.classList.remove("show");fit();if(window.matchMedia&&window.matchMedia("(hover:hover)").matches)setTimeout(function(){I.focus()},60)}
 function close(){pn.hidden=true;fab.setAttribute("aria-expanded","false")}
 function fit(){var v=window.visualViewport;if(!v||pn.hidden)return;var kb=Math.max(0,window.innerHeight-v.height-v.offsetTop);pn.style.bottom=(kb+(window.innerWidth<=520?10:16))+"px";pn.style.maxHeight=(v.height-20)+"px"}
 if(window.visualViewport){visualViewport.addEventListener("resize",fit);visualViewport.addEventListener("scroll",fit)}
 fab.onclick=open;$("cbX").onclick=close;
 document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!pn.hidden)close()});
 M.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a");if(a&&(a.getAttribute("href")||"").charAt(0)==="#")close()});
 F.onsubmit=function(e){e.preventDefault();ask(I.value)};
 I.oninput=function(){var v=I.value.trim();if(!v){popular();return}var l=typed(v);if(l.length)chips(l);else{var a=document.createElement("a");a.href=wa("Hi DeeBeauty, I have a question: "+v);a.target="_blank";a.rel="noopener";a.textContent="Ask Dee on WhatsApp";chips([],a)}};
 $("cbWA").href=wa("Hi DeeBeauty, I have a question.");var mk=document.querySelector(".nav-mark");if(mk)$("cbAv").src=mk.src;
 fab.classList.add("show");setTimeout(function(){fab.classList.remove("show")},7000);
})();

(function(){
 var FN=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],LT=["S","M","T","W","T","F","S"];
 function sh(m){var h=Math.floor(m/60),mm=m%60,ap=h>=12?"pm":"am";h=h%12||12;return h+(mm?":"+(mm<10?"0":"")+mm:"")+ap}
 var now=new Date(new Date().toLocaleString("en-US",{timeZone:"Africa/Lagos"})),td=now.getDay(),nm=now.getHours()*60+now.getMinutes();
 var segs=[],w,dd,H,key,L,box=$("h4days");
 for(w=1;w<=7;w++){dd=w%7;H=CFG.hours[dd];
  var d=document.createElement("span");d.className="h4-d"+(H?"":" off")+(dd===td?" now":"");d.textContent=LT[dd];d.setAttribute("aria-label",FN[dd]+": "+(H?sh(H[0]*60)+" to "+sh(H[1]*60):"closed"));box.appendChild(d);
  if(!H)continue;key=H[0]+"-"+H[1];L=segs[segs.length-1];
  if(L&&L.key===key&&L.last===w-1){L.last=w;L.end=dd}else segs.push({key:key,H:H,first:w,last:w,start:dd,end:dd})}
 function rng(g){return g.first===g.last?FN[g.start]:FN[g.start]+" to "+FN[g.end]}
 var body=$("h4body");
 if(segs.length===1){body.innerHTML='<div class="h4-time">'+sh(segs[0].H[0]*60)+' – '+sh(segs[0].H[1]*60)+'</div><p class="h4-sub">'+rng(segs[0])+'</p>'}
 else{body.innerHTML='<div class="h4-lines">'+segs.map(function(g){return '<span>'+rng(g)+': <b>'+sh(g.H[0]*60)+' – '+sh(g.H[1]*60)+'</b></span>'}).join("")+'</div>'}
 var T=CFG.hours[td],st=$("h4s"),msg;
 if(T&&nm>=T[0]*60&&nm<T[1]*60)msg="Open now";else{st.className="h4-st off";msg="Closed now"}
 st.querySelector("span").textContent=msg;
})();


var today=new Date();today.setHours(0,0,0,0);
var minD=new Date(today);minD.setDate(minD.getDate()+1);
var maxD=new Date(today);maxD.setDate(maxD.getDate()+CFG.days);
var vm=new Date(minD.getFullYear(),minD.getMonth(),1);
function placeInd(instant){var ind=$("calInd"),sb=$("calGrid").querySelector(".is-sel");
 if(!sb){ind.style.opacity=0;ind.dataset.on="";return}
 var w=$("calGW").getBoundingClientRect(),r=sb.getBoundingClientRect(),sz=r.width*.8,snap=instant||!ind.dataset.on;
 if(snap)ind.style.transition="none";
 ind.style.width=ind.style.height=sz+"px";
 ind.style.transform="translate("+(r.left-w.left+r.width*.1)+"px,"+(r.top-w.top+(r.height-sz)/2)+"px)";
 ind.style.opacity=1;
 if(snap){void ind.offsetWidth;ind.style.transition=""}
 ind.dataset.on="1"}
window.addEventListener("resize",function(){placeInd(true)});
function calRender(dir){
 var g=$("calGrid"),y=vm.getFullYear(),mo=vm.getMonth(),i;
 $("calTitle").textContent=vm.toLocaleDateString("en",{month:"long",year:"numeric"});
 var ct=$("calTitle");ct.classList.remove("swap");void ct.offsetWidth;if(dir&&dir!=="first")ct.classList.add("swap");
 $("calPrev").disabled=vm<=new Date(minD.getFullYear(),minD.getMonth(),1);
 $("calNext").disabled=new Date(y,mo+1,1)>maxD;
 g.innerHTML="";
 var first=(new Date(y,mo,1).getDay()+6)%7,dim=new Date(y,mo+1,0).getDate();
 for(i=0;i<first;i++){g.appendChild(document.createElement("span"))}
 for(i=1;i<=dim;i++){(function(d){
  var dt=new Date(y,mo,d),open=!!CFG.hours[dt.getDay()]&&dt>=minD&&dt<=maxD,on=!!(day&&day.getTime()===dt.getTime()),b=document.createElement("button");
  var pos=first+d-1;b.style.setProperty("--i",Math.floor(pos/7)+pos%7);b.type="button";b.className="cd"+(dt.getTime()===today.getTime()?" is-today":"")+(on?" is-sel":"");
  b.disabled=!open;b.setAttribute("aria-pressed",on);
  b.setAttribute("aria-label",dt.toLocaleDateString("en",{weekday:"long",month:"long",day:"numeric"}));
  b.innerHTML="<span>"+d+"</span>";
  b.onclick=function(){day=dt;time=null;calRender();update()};
  g.appendChild(b)})(i)}
 g.className="cal-g"+(dir?" wave"+(dir==="first"?"":" go-"+dir):"");placeInd(!!dir)}
$("calPrev").onclick=function(){vm=new Date(vm.getFullYear(),vm.getMonth()-1,1);calRender("prev")};
$("calNext").onclick=function(){vm=new Date(vm.getFullYear(),vm.getMonth()+1,1);calRender("next")};
calRender();
(function(){var c=$("cal");function go(){c.classList.add("in");calRender("first")}
 if("IntersectionObserver" in window){var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();go()}},{threshold:.25});o.observe(c)}else go()})();

var payMode="dep";
var SPARK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></svg>';
var TS={ // the pop-ups shown when a required field is missing. nails, lashes and any (general) each have their own wording
 nails:{svc:["Start with your set","Pick gel or acrylic, then your shape and length."],type:["Gel or acrylic?","Choose gel or acrylic to start your nail set."],shape:["Pick your shape","Square, almond, stiletto or coffin? Choose your nail shape."],len:["Pick your length","Short, medium or long? Choose your nail length."],
  addon:["Set first, then add-ons","Add-ons come after your nail set. Pick the type, shape and length first."],time:["When should we do your nails?","Pick a day and a time for your nail appointment."],
  inspo:["Add your inspo","Upload 1 or 2 inspo photos so we can match your nail design."],big:["That photo is too big","Please pick a photo under 8 MB."],shortna:["Short isn’t available","Almond and stiletto start from medium. Pick medium or long."],shortreset:["Length cleared","Short isn’t offered for almond or stiletto, so please pick medium or long."],
  name:["Your name, please","Add your name so we can book your nail set."],email:["Check your email","Enter a valid email so we can send your nail receipt."],phone:["Add your number","Enter your phone number so we can reach you about your nails."]},
 lashes:{svc:["Choose a lash set","Pick Classic, Hybrid or Volume to get started."],addon:["Pick a set first","Cateye, Wispy, bottom lash and removal go on top of a lash set. Choose Classic, Hybrid or Volume first."],
  time:["Pick your lash day","Choose a day and a time that suits your lash appointment."],
  name:["Your name, please","Add your name so we can book your lash set."],email:["Check your email","Enter a valid email so we can send your lash receipt."],phone:["Add your number","Enter your phone number so we can reach you about your lashes."]},
 any:{svc:["Pick a service","Choose Lashes or Nails to see prices and start your booking."],time:["Pick a day and time","Choose a day and a time for your appointment."],
  name:["Your name, please","Add your full name to book."],email:["Check your email","Enter a valid email so we can send your receipt."],phone:["Add your number","Enter your phone number so we can reach you."]}};
var tt=0,ht=0;
function kind(){var l=false,n=false,ps=window.nbState&&nbState();
 for(var k in sel){if(k.charAt(0)==="0")l=true;else n=true}
 if(ps&&(ps.t!==null||ps.s!==null||ps.l!==null))n=true;
 if(l&&!n)return"lashes";if(n&&!l)return"nails";
 if(!l&&!n){var v=document.body.getAttribute("data-view");return v==="lashes"||v==="nails"?v:"any"}return"any"}
function flash(el){el.classList.remove("flash");void el.offsetWidth;el.classList.add("flash");setTimeout(function(){el.classList.remove("flash")},1600)}
function hideT(){var t=$("toast");if(t.hidden)return;t.classList.add("out");clearTimeout(ht);ht=setTimeout(function(){t.hidden=true},280)}
function warn(k,w,o){o=o||{};var m=(TS[k]&&TS[k][w])||TS.any[w],t=$("toast");
 clearTimeout(ht);t.className="toast "+k;
 t.innerHTML='<span class="toast-ic">'+(k==="nails"?NAIL:k==="lashes"?LASH:SPARK)+'</span><div><b>'+m[0]+'</b><p>'+m[1]+'</p>'+(o.go?'<a class="go" href="'+o.go+'" data-step="'+(o.step==null?"":o.step)+'">'+(o.label||"Take me there")+'</a>':"")+'</div><button type="button" class="toast-x" aria-label="Dismiss">×</button>';
 t.hidden=false;clearTimeout(tt);if(!window.__wst)tt=setTimeout(hideT,6500);
 t.querySelector(".toast-x").onclick=hideT;
 var g=t.querySelector("a.go");
 if(g)g.onclick=function(e){e.preventDefault();e.stopPropagation();hideT();var h=g.getAttribute("href"),sp=g.getAttribute("data-step");nav(h);
  if(sp!==""){setTimeout(function(){var el=document.querySelectorAll("#svcN .nb-step")[+sp];if(el){el.scrollIntoView({behavior:"smooth",block:"center"});flash(el)}},90)}};
 if(o.el){o.el.scrollIntoView({behavior:"smooth",block:"center"});flash(o.el);if(o.focus){o.el.classList.add("bad");o.el.addEventListener("input",function bd(){o.el.classList.remove("bad");o.el.removeEventListener("input",bd)});setTimeout(function(){o.el.focus({preventScroll:true})},350)}}}
function inspoLabel(){var c=cats(),n=!!sel["1-set"],a=$("inspoNails"),b=$("inspoToes");if(!a||!b)return;
 a.hidden=!!(c.toes&&!n&&!c.lash);b.hidden=!c.toes;
 var h=a.querySelector(".inspo-h");h.firstChild.nodeValue=(n&&c.toes)?"Nail inspo photos ":"Inspo photos ";
 h.querySelector("small").textContent=(n&&NAILS.inspoMin)?"(required for nails · 1 or 2 photos)":"(optional, up to 2)"}
var PHI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 13c3.2-4.2 15.8-4.2 19 0-3.2 4.2-15.8 4.2-19 0z"/><circle cx="12" cy="13" r="2.6"/><path d="M5 8.5 3.6 6.5M9 7l-.8-2.4M12 6.5V4M15 7l.8-2.4M19 8.5l1.4-2"/></svg>';
function refreshThumbs(){var set="",sn="";
 for(var k in sel){if(k.charAt(0)==="0"&&!sel[k][4]&&sel[k][3]){set=sel[k][3];sn=sel[k][0]}}
 [].forEach.call(document.querySelectorAll(".svc[data-add]"),function(b){var a=b.getAttribute("data-add");if(a==="removal")return;
  var u=(set&&LASHIMG[set+"-"+a])||LASHIMG[a]||"",th=b.querySelector(".svc-im"),sm=b.querySelector("small");
  if(th.getAttribute("data-u")!==u){th.setAttribute("data-u",u);th.innerHTML=u?'<img src="'+u+'" alt="'+(set?sn+" ":"")+a+' reference" loading="lazy">':PHI}
  sm.textContent=set?"Add-on · on your "+sn:"Add-on"})}
function due(){return payMode==="full"?cost():dep()}
function dep(){return Math.round(cost()*CFG.depositPct)}
function cats(){var c={lash:0,nails:0,toes:0};for(var k in sel){if(k.charAt(0)==="0")c.lash=1;else if(k.indexOf("1-t")===0)c.toes=1;else c.nails=1}return c}
function durSum(i){var c=cats(),t=0;for(var n in c)if(c[n])t+=CFG.dur[n][i];return t}
function dur(){return durSum(1)} // longest time: this is what the calendar holds and what gets saved
function hm(m){if(m<60)return m+" min";var h=Math.floor(m/60),r=m%60;return h+(h>1?" hrs":" hr")+(r?" "+r+" min":"")}
function durText(r){var a=r?r[0]:durSum(0),b=r?r[1]:durSum(1);
 if(a===b)return hm(a);
 if(b<60)return a+"–"+b+" min";
 if(a>=60&&a%60===0&&b%60===0)return (a/60)+"–"+(b/60)+" hrs";
 return hm(a)+" – "+hm(b)}
var CODE=null;
function regOf(e){return e.reg!=null?e.reg:(e.was!=null?e.was:e[2])}
function regSub(){var t=0;for(var k in sel)t+=regOf(sel[k]);return t}
function codeCut(){return CODE?Math.round(regSub()*CODE.pct/100):0}
function plainCost(){var t=0;for(var k in sel)t+=sel[k][2];return t-extraCut()}
function cost(){return CODE?regSub()-codeCut():plainCost()}
window.codeNote=function(){return CODE&&codeCut()>0?"Discount code: "+CODE.code+" (-\u20a6"+codeCut().toLocaleString("en")+")":""};
/* bundle offer: one lash set + one nail set together at a fixed price (never more than the sets cost separately) */
function bIsP(r){return!r.mode||r.mode==="price"}
function bv(r){var m=r.mode||"price";return m==="percent"?(+r.pct)+"% off":m==="off"?money(+r.off)+" off":money(+r.price)}
function bfor(r,j){return bIsP(r)?(j?"for just":"for"):"with"}
function bpay(r,pr){return bIsP(r)?"pay just <em>"+pr+"</em> for both":"get <em>"+pr+"</em> both"}
function bundleP(r,sum){var m=r.mode||"price";if(m==="percent"){var c=+r.pct;return c>0&&c<100?Math.round(sum*(100-c)/100):null}if(m==="off"){var o=+r.off;return o>0?Math.max(0,sum-o):null}if(r.price===""||r.price==null)return null;var p=+r.price;return p>0?p:null}
function bundleRule(){var s=bundleSets(),sum=s?s[0][2]+s[1][2]:null,b=null,bp=null;dRules("bundle").forEach(function(r){var p=bundleP(r,sum===null?1e9:sum);if(p===null)return;if(sum===null){if(b===null||(bIsP(r)&&bIsP(b)&&p<+b.price))b=r;return}if(bp===null||p<bp){bp=p;b=r}});return b}
/* whole-booking discount: percent or ₦ off the total, optionally only from a minimum spend */
function tShow(r){return r.mode==="off"?money(+r.off)+" off":(+r.pct)+"% off"}
function subAfter(){var t=0;for(var k in sel)t+=sel[k][2];return t-bundleSetCut()-freeCut()}
function totalRule(sub){var b=null,bc=0;dRules("total").forEach(function(r){if(+r.min>0&&sub<+r.min)return;var c=0;if(r.mode==="off"){c=Math.min(+r.off||0,sub)}else{var p=+r.pct;c=p>0&&p<100?Math.round(sub*p/100):0}if(c>bc){bc=c;b=r}});return b?{r:b,cut:bc}:null}
function totalCut(){var t=totalRule(subAfter());return t?t.cut:0}
function bundleSets(){var l=null,n=sel["1-set"]||null;for(var k in sel)if(k.charAt(0)==="0"&&!sel[k][4]){l=sel[k];break}return l&&n?[l,n]:null}
function isFreeLash(r,key){return!!(r&&Array.isArray(r.freeLash)&&r.freeLash.indexOf(key)>-1)}
function ruleNote(r){var inc=[];(Array.isArray(r.freeLash)?r.freeLash:[]).forEach(function(k){var it=SERVICES[0].items.filter(function(x){return x[3]===k})[0];if(it)inc.push(it[0])});if(r.freeNails)inc.push("nail add-ons");return inc.length?inc.join(" + ")+" included free":""}
function bundleNote(r){var t=ruleNote(r);if(!r.addons)t+=(t?" · other add-ons not included":"Add-ons not included");return t}
/* which add-ons cost nothing right now: the bundle's list when both sets are chosen, otherwise the discount on the chosen set */
function freeLashKey(key){var r=bundleRule();if(r&&bundleSets())return isFreeLash(r,key);for(var k in sel)if(k.charAt(0)==="0"&&!sel[k][4]&&sel[k].rule&&isFreeLash(sel[k].rule,key))return true;return false}
function freeNailAddons(){var r=bundleRule();if(r&&bundleSets())return!!r.freeNails;var nr=window.__nr;return!!(nr&&nr.freeNails)}
function freeCut(){var c=0;for(var k in sel){var it=sel[k];if(k.charAt(0)==="0"&&it[4]&&it[2]>0&&freeLashKey(it[3]))c+=it[2];else if(it[3]==="nailadd"&&freeNailAddons())c+=it[2]}return c}
function bundleSetCut(){var r=bundleRule(),s=bundleSets();if(!r||!s)return 0;var sum=s[0][2]+s[1][2],p=bundleP(r,sum);return p!==null&&p<sum?sum-p:0}
function extraCut(){return bundleSetCut()+freeCut()+totalCut()}
function bundleCut(){return bundleSetCut()+freeCut()}
function namesB(){if(CODE){var a0=names();if(codeCut()>0)a0.push("Code "+CODE.code+" ("+CODE.pct+"% off regular prices, saves "+money(codeCut())+")");return a0}var a=names(),r=bundleRule(),sc=bundleSetCut(),fc=freeCut();if(r&&bundleSets()&&sc+fc>0)a.push((bIsP(r)?"Bundle price ":"Bundle ")+bv(r)+" (saves "+money(sc+fc)+")");else if(fc>0)a.push("Add-ons included free (saves "+money(fc)+")");var tr=totalRule(subAfter());if(tr&&tr.cut>0)a.push((tr.r.text||"Discount")+" (saves "+money(tr.cut)+")");return a}
function addonPrice(key){var it=SERVICES[0].items.filter(function(x){return x[3]===key})[0];return it?it[2]:0}
function bundleSync(){var r=bundleRule(),b=!!(r&&bundleSets()),nr=window.__nr,nFree=freeNailAddons(),
  nBlock=b?(!r.freeNails&&!r.addons):!!(nr&&nr.target!=="prices"&&!nr.freeNails&&!nr.addons),was=[!!window.__nblk,!!window.__nfree];
 window.__nblk=nBlock;window.__nfree=nFree;window.__bundleOn=b;
 for(var k in sel){var it=sel[k];if(k.charAt(0)==="0"&&it[4]&&b&&!r.addons&&it[2]>0&&!freeLashKey(it[3]))delete sel[k];else if(it[3]==="nailadd"&&nBlock)delete sel[k]}
 [].forEach.call(document.querySelectorAll("[data-add]"),function(btn){var key=btn.getAttribute("data-add"),free=freeLashKey(key),blk=!!(b&&!r.addons&&!free&&addonPrice(key)>0),pb=btn.querySelector("b");btn.disabled=blk;
  if(blk){btn.setAttribute("aria-pressed","false");btn.title="Not included in the bundle"}else btn.removeAttribute("title");
  if(pb){if(pb.__o==null)pb.__o=pb.innerHTML;pb.innerHTML=free?"Included":pb.__o}});
 [].forEach.call(document.querySelectorAll("[data-nadd]"),function(btn){var pb=btn.querySelector("b");if(pb){if(pb.__o==null)pb.__o=pb.innerHTML;pb.innerHTML=nFree?"Included":pb.__o}});
 if((nBlock!==was[0]||nFree!==was[1])&&window.nbRender)window.nbRender()}
function bundlePrompts(){var r=bundleRule(),hasL=false,hasN=!!sel["1-set"];for(var k in sel)if(k.charAt(0)==="0"&&!sel[k][4]){hasL=true;break}
 var pk=document.querySelector(".pick");if(pk&&!$("bxP")){var d=document.createElement("div");d.id="bxP";d.className="bx";d.hidden=true;pk.parentNode.insertBefore(d,pk)}
 var u=r&&r.until?" · ends "+new Date(r.until+"T12:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short"}):"",pr=r?bv(r):"",small=r?'<small>'+bundleNote(r)+u+'</small>':"";
 function card(need){if(!r)return"";
  if(need==="lashes")return'<b>Make it a bundle 💗</b><p>Pick any lash set to match your nails and '+bpay(r,pr)+'.</p><a class="btn" href="/lashes/">Pick my lash set →</a>'+small;
  if(need==="nails")return'<b>Make it a bundle 💗</b><p>Add a nail set to match your lashes and '+bpay(r,pr)+'.</p><a class="btn" href="/nails/">Pick my nails →</a>'+small;
  var c=bundleCut();return'<b>Bundle applied 🎉</b><p>Lash set + nail set '+bfor(r,1)+' <em>'+pr+'</em>'+(c>0?' · you save '+money(c):"")+'.</p>'+small}
 function put(id,need){var e=$(id);if(!e)return;var on=!!(r&&need);e.hidden=!on;if(on)e.innerHTML=card(need)}
 put("bxN",hasN&&!hasL?"lashes":"");put("bxL",hasL&&!hasN?"nails":"");put("bxP",hasL&&hasN?"done":hasN?"lashes":hasL?"nails":"")}
function totalBanners(box){dRules("total").forEach(function(r){var pr=document.createElement("div");pr.className="nb-promo";pr.style.marginBottom="10px";pr.innerHTML='<span class="tag">Offer</span><span class="t">'+esc(r.text||"Discount on your booking")+" <b>"+tShow(r)+"</b>"+(+r.min>0?'<small style="display:block;font-size:.8rem;opacity:.8;margin-top:4px">When you spend '+money(+r.min)+" or more</small>":"")+"</span>";box.insertBefore(pr,box.firstChild)})}
function bundleBanners(box){dRules("bundle").forEach(function(r){var pr=document.createElement("div");pr.className="nb-promo";pr.style.marginBottom="10px";
 var u=r.until?" · until "+new Date(r.until+"T12:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short"}):"";
 pr.innerHTML='<span class="tag">Bundle</span><span class="t">'+esc(r.text||"A lash set and a nail set together")+' <b>'+bv(r)+'</b><small style="display:block;font-size:.8rem;opacity:.8;margin-top:4px">'+bundleNote(r)+u+'</small></span>';box.insertBefore(pr,box.firstChild)})}
function names(){var a=[];for(var k in sel)a.push(sel[k][0]);return a}
function taken(m,D){for(var x=m;x<m+D;x+=30){if(CFG.booked.indexOf(key(day,x))>-1)return true}return false}

var addonSkip=false;
function askAddons(ask,go){var m=$("ask"),n=ask.indexOf("nails")>-1,l=ask.indexOf("lashes")>-1,both=n&&l;
 $("askT").textContent=both?"No add-ons for nails or lashes?":n?"No nail add-ons?":"No lash add-ons?";
 $("askP").textContent=both?"French tip, chrome, cat eye, 3D designs for nails, plus cateye, wispy, bottom lash and removal for lashes. Are you sure you don’t want any?":n?"French tip, chrome, cat eye, 3D lines or 3D flowers. Are you sure you don’t want any add-ons on your nails?":"Cateye, wispy effect, bottom lash or lash removal. Are you sure you don’t want any add-ons on your lashes?";
 $("askY").textContent=n?"Add nail add-ons":"Add lash add-ons";
 m.hidden=false;$("askY").focus();
 function close(){m.hidden=true}
 $("askN").onclick=function(){close();go()};
 $("askY").onclick=function(){close();var h=n?"/nails/":"/lashes/";nav(h);
  if(n)setTimeout(function(){var el=document.querySelectorAll("#svcN .nb-step")[3];if(el){el.scrollIntoView({behavior:"smooth",block:"center"});flash(el)}},90)};
 m.onclick=function(e){if(e.target===m)close()}}
var lastSK="";
function slots(){var box=$("slots");box.innerHTML="";var D=dur();
 if(!D){lastSK="";$("slotHint").textContent="Select a service first so I can show times that fit.";return}
 if(!day){lastSK="";$("slotHint").textContent="Now pick a day.";return}
 var sk=day.getTime()+"|"+D,fresh=sk!==lastSK;lastSK=sk;
 var H=CFG.hours[day.getDay()],any=false,i=0;
 for(var si=0;si<CFG.starts.length;si++){var m=CFG.starts[si];if(m<H[0]*60||m+D>H[1]*60)continue;any=true;(function(m,i){var b=document.createElement("button");b.type="button";b.className="slot"+(fresh?" in":"");b.style.setProperty("--i",i);b.textContent=fmtT(m);b.disabled=taken(m,D);b.setAttribute("aria-pressed",time===m);
  b.onclick=function(){time=m;slots();update()};box.appendChild(b)})(m,i++)}
 $("slotHint").textContent=any?"Pick a start time. Please allow "+durText()+" for your appointment.":"No start time fits these services on this day. Try another day, or split them into two bookings."}

function update(){bundleSync();if(window.codeRefresh)codeRefresh();bundlePrompts();slots();refreshThumbs();inspoLabel();var n=names().length,v=document.body.getAttribute("data-view");
 $("tS").textContent=n?namesB().join(", "):"None selected";
 $("tW").textContent=day&&time!==null?day.toLocaleDateString("en",{weekday:"short",month:"short",day:"numeric"})+", "+fmtT(time):"Pick a day and time";
 $("tT").textContent=n?money(cost()):"";$("tD").textContent=n?money(due()):"";$("tB").textContent=n?(cost()-due()?money(cost()-due()):"₦0 · paid in full"):"";
 $("tDL").textContent=payMode==="full"?"Paying in full today":"Deposit (50%) due now";$("pmD").textContent=n?money(dep()):"";$("pmF").textContent=n?money(cost()):"";
 $("pickSum").textContent=n?n+" selected: "+names().join(", "):"No services selected yet.";
 $("selBar").hidden=!((v==="lashes"||v==="nails")&&n);
 $("selTxt").textContent=n+" selected · "+money(cost());
 $("payBtn").textContent=n?"Pay "+money(due())+(payMode==="full"?" in full":" deposit"):"Pay deposit"}

function summary(ref){return "Hi DeeBeauty! I’ve sent "+(payMode==="full"?"my full payment":"my deposit")+" by transfer and uploaded my receipt.\nRef: "+ref+"\nServices: "+namesB().join(", ")+"\nWhen: "+day.toLocaleDateString("en",{weekday:"long",month:"long",day:"numeric"})+", "+fmtT(time)+"\nName: "+$("name").value.trim()+"\nPhone: "+$("phone").value.trim()+($("note").value.trim()?"\nNotes: "+$("note").value.trim():"")+"\nAmount sent: "+money(due())}

var MAXMB=8;
[["insA","inspo1"],["insB","inspo2"],["insC","inspo3"],["insD","inspo4"]].forEach(function(p){
 var box=$(p[0]),inp=$(p[1]),img=box.querySelector("img");
 inp.addEventListener("change",function(){
  var f=inp.files[0];
  if(f&&f.size>MAXMB*1048576){inp.value="";f=null;$("msg").textContent="That photo is over "+MAXMB+"MB. Please pick a smaller one."}
  if(img.dataset.u){URL.revokeObjectURL(img.dataset.u);img.dataset.u=""}
  if(f){var u=URL.createObjectURL(f);img.dataset.u=u;img.src=u;box.classList.add("has")}else{img.removeAttribute("src");box.classList.remove("has")}
  $("inspoN").hidden=!($("inspo1").files.length||$("inspo2").files.length||$("inspo3").files.length||$("inspo4").files.length)});
 box.querySelector(".ins-x").addEventListener("click",function(e){e.preventDefault();e.stopPropagation();inp.value="";inp.dispatchEvent(new Event("change"))})});
window.submitBooking=function(){return Promise.resolve({ok:false,error:"Booking isn’t available right now. Please message Dee on WhatsApp."})};
$("bkForm").onsubmit=function(e){
 e.preventDefault();window.__wst=1;setTimeout(function(){window.__wst=0},60);var nm=$("name").value.trim(),em=$("email").value.trim(),ph=$("phone").value.trim();
 var K=kind();
 if(!names().length){var pp=window.nbState&&nbState();
  if(pp&&(pp.t!==null||pp.s!==null||pp.l!==null)){var mi=pp.t===null?"type":pp.s===null?"shape":"len";warn("nails",mi,{go:"/nails/",label:"Back to nails",step:pp.t===null?0:pp.s===null?1:2});return}
  if(K==="lashes")warn("lashes","svc",{go:"/lashes/",label:"Choose a set"});
  else if(K==="nails")warn("nails","svc",{go:"/nails/",label:"Choose my set",step:0});
  else warn("any","svc",{go:"#services",label:"See services"});
  return}
 var pn=window.nbState&&nbState();
 if(pn&&!sel["1-set"]&&(pn.t!==null||pn.s!==null||pn.l!==null)){warn("nails",pn.t===null?"type":pn.s===null?"shape":"len",{go:"/nails/",label:"Back to nails",step:pn.t===null?0:pn.s===null?1:2});return}
 var hs=false,ha=false,na=false,nt=false;for(var q in sel){if(sel[q][3]==="nailadd")na=true;else if(sel[q][3]==="nailtoes")nt=true;else if(sel[q][4])ha=true;else if(sel[q][3]&&q.charAt(0)==="0")hs=true}
 if(na&&!sel["1-set"]){warn("nails","addon",{go:"/nails/",label:"Back to nails",step:0});return}
 if(ha&&!hs){warn("lashes","addon",{go:"/lashes/",label:"Pick a set"});return}
 if(!day||time===null){warn(K,"time",{el:$("cal")});return}
 if(!nm){warn(K,"name",{el:$("name"),focus:1});return}
 if(!/^\S+@\S+\.\S+$/.test(em)){warn(K,"email",{el:$("email"),focus:1});return}
 if(ph.replace(/\D/g,"").length<7){warn(K,"phone",{el:$("phone"),focus:1});return}
 if(sel["1-set"]&&NAILS.inspoMin&&($("inspo1").files.length+$("inspo2").files.length)<NAILS.inspoMin){warn("nails","inspo",{el:document.querySelector(".inspo")});return}
 var ask=[];if(sel["1-set"]&&!na&&!(window.nbDisc&&window.nbDisc())&&!window.__bundleOn)ask.push("nails");if(hs&&!ha&&!window.__bundleOn)ask.push("lashes");
 var skipped=addonSkip;addonSkip=false;
 if(ask.length&&!skipped){askAddons(ask,function(){addonSkip=true;$("bkForm").onsubmit({preventDefault:function(){}})});return}
 $("msg").textContent="";
 var ref=newRef(),amt=due();
 openPay(ref,amt)};

function esc(t){return String(t).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
[].forEach.call(document.querySelectorAll(".pm-b"),function(b){b.onclick=function(){payMode=b.getAttribute("data-m");[].forEach.call(document.querySelectorAll(".pm-b"),function(x){x.setAttribute("aria-pressed",x===b)});update()}});
function newRef(){var d=new Date(Date.now()+36e5),p=function(n){return(n<10?"0":"")+n},A="ABCDEFGHJKMNPQRSTUVWXYZ23456789",u=new Uint8Array(4),r="",i;
 try{crypto.getRandomValues(u)}catch(e){for(i=0;i<4;i++)u[i]=Math.floor(Math.random()*256)}
 for(i=0;i<4;i++)r+=A.charAt(u[i]%A.length);
 return"DB-"+p(d.getUTCDate())+p(d.getUTCMonth()+1)+String(d.getUTCFullYear()).slice(2)+"-"+r}
function openPay(ref,amt){
 var m=$("pk"),msg=$("pkM"),o=CFG.opay||{},num=String(o.number||"").replace(/\s/g,""),ok=num.replace(/\D/g,"").length>=8,file=null,
  closed="Payment window closed. Your slot isn’t held until you send your receipt.";
 $("pkT").textContent="Pay by "+(o.bank||"bank")+" transfer";$("pkR").textContent=ref;$("pkR2").textContent=ref;$("pkA").textContent=money(amt);$("pkA2").textContent=money(amt);
 $("pkBank").textContent=o.bank||"OPay";$("pkNum").textContent=ok?num:"Not set up yet";$("pkName").textContent=ok?(o.name||""):"";$("pkCopy").hidden=!ok;
 $("pkRc").value="";$("pkImg").hidden=true;$("pkImg").removeAttribute("src");$("pkFile").classList.remove("has");$("pkRcT").textContent="Tap to upload your payment receipt";
 $("pkP").disabled=!ok;msg.textContent=ok?"":"Payment details aren’t set up yet. Please message Dee on WhatsApp to book.";
 $("pkF").hidden=false;$("pkW").hidden=true;m.hidden=false;m.scrollTop=0;
 function close(){m.hidden=true;document.removeEventListener("keydown",key2)}
 function key2(e){if(e.key==="Escape"&&!$("pkF").hidden){close();$("msg").textContent=closed}}
 document.addEventListener("keydown",key2);
 $("pkX").onclick=function(){if($("pkF").hidden)return;close();$("msg").textContent=closed};
 $("pkCopy").onclick=function(){var b=this;function done(){b.textContent="Copied ✓";setTimeout(function(){b.textContent="Copy"},1800)}
  function fb(){var t=document.createElement("textarea");t.value=num;t.style.cssText="position:fixed;opacity:0";document.body.appendChild(t);t.select();try{document.execCommand("copy");done()}catch(e){msg.textContent="Couldn’t copy. Please copy the number by hand."}t.remove()}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(num).then(done,fb);else fb()};
 $("pkRc").onchange=function(){var f=this.files[0],im=$("pkImg");msg.textContent="";
  if(im.dataset.u){URL.revokeObjectURL(im.dataset.u);im.dataset.u=""}
  if(f&&f.size>MAXMB*1048576){this.value="";f=null;msg.textContent="That photo is over "+MAXMB+"MB. Please pick a smaller one."}
  file=f||null;
  if(f){var u=URL.createObjectURL(f);im.dataset.u=u;im.src=u;im.hidden=false;$("pkFile").classList.add("has");$("pkRcT").textContent="Receipt added. Tap to change"}
  else{im.hidden=true;im.removeAttribute("src");$("pkFile").classList.remove("has");$("pkRcT").textContent="Tap to upload your payment receipt"}};
 $("pkP").onclick=function(){
  if(!ok)return;
  if(!file){msg.textContent="Please upload your payment receipt first.";return}
  msg.textContent="";$("pkF").hidden=true;$("pkW").hidden=false;$("pkS").textContent="Sending your receipt…";
  window.submitBooking(ref,file).then(function(r){
   if(r&&r.ok){close();showPending(ref)}
   else{$("pkW").hidden=true;$("pkF").hidden=false;msg.textContent=(r&&r.error)||"We couldn’t save your booking. Please try again or message Dee on WhatsApp."}})}}
function resetBooking(){if(window.codeReset)codeReset();addonSkip=false;if(window.nbReset)nbReset();sel={};day=null;time=null;payMode="dep";
 [].forEach.call(document.querySelectorAll(".svc"),function(b){b.setAttribute("aria-pressed","false")});
 [].forEach.call(document.querySelectorAll(".pm-b"),function(b){b.setAttribute("aria-pressed",b.getAttribute("data-m")==="dep")});
 $("bkForm").reset();["inspo1","inspo2","inspo3","inspo4"].forEach(function(i){$(i).dispatchEvent(new Event("change"))});calRender();update()}
function eyeHTML(){var P0=[10,60],P1=[80,5],P2=[150,60],ls="",nl="",j,t,x,y,dx,dy,l,nx,ny,len,ex,ey,cx,cy,N=[[34,"#f6c3d1",-8],[42,"#e48aa6",-4],[46,"#b5446a",0],[42,"#fff8f0",4],[32,"#e48aa6",8]];
 for(j=0;j<9;j++){t=.08+j*.105;x=(1-t)*(1-t)*P0[0]+2*(1-t)*t*P1[0]+t*t*P2[0];y=(1-t)*(1-t)*P0[1]+2*(1-t)*t*P1[1]+t*t*P2[1];
  dx=2*(1-t)*(P1[0]-P0[0])+2*t*(P2[0]-P1[0]);dy=2*(1-t)*(P1[1]-P0[1])+2*t*(P2[1]-P1[1]);l=Math.sqrt(dx*dx+dy*dy);nx=dy/l;ny=-dx/l;len=11+t*13;
  ex=x+nx*len+3;ey=y+ny*len;cx=x+nx*len*.5-1;cy=y+ny*len*.5;
  ls+='<path pathLength="1" style="--i:'+j+'" d="M'+x.toFixed(1)+' '+y.toFixed(1)+'Q'+cx.toFixed(1)+' '+cy.toFixed(1)+' '+ex.toFixed(1)+' '+ey.toFixed(1)+'"/>'}
 N.forEach(function(n,i){nl+='<span style="--i:'+i+';--h:'+n[0]+'px;--c:'+n[1]+';--r:'+n[2]+'deg"></span>'});
 return '<div class="chk" id="chk"><svg viewBox="0 0 160 120" aria-hidden="true"><path class="eo" pathLength="1" d="M10 60Q80 5 150 60Q80 115 10 60Z"/><g class="ls">'+ls+'</g><g class="ir"><circle cx="80" cy="60" r="19" fill="#b5446a"/><circle class="pup" cx="80" cy="60" r="7.5" fill="#1b0a11"/><circle class="pup" cx="86" cy="54" r="3" fill="#fff"/><path class="ck" pathLength="1" d="M70 61l7.5 7.5L91 52"/></g></svg><div class="nls" aria-hidden="true">'+nl+'</div></div>'}
/* real QR code (scan it in the admin to open the booking) */
function qrSVG(text){var m=QRM(text),n=m.length,q=4,t=n+2*q,d="",y,x;for(y=0;y<n;y++)for(x=0;x<n;x++)if(m[y][x])d+="M"+(x+q)+" "+(y+q)+"h1v1h-1z";return'<svg viewBox="0 0 '+t+' '+t+'" shape-rendering="crispEdges" role="img" aria-label="Receipt QR code"><rect width="'+t+'" height="'+t+'" fill="#fff"/><path d="'+d+'" fill="#241c1f"/></svg>'}
/* the receipt as a picture: saved to the phone or shared on WhatsApp */
function rcPaint(ctx,R,W,S){var P=44,y=0,F=function(w,sz,fam){return(w?w+" ":"")+sz+"px "+(fam||"Jost,Arial,sans-serif")},SER="Cormorant Garamond,Georgia,serif";
 function T(t,x,yy,font,col,al){ctx.font=font;ctx.fillStyle=col;ctx.textAlign=al||"left";ctx.fillText(t,x,yy)}
 function wrap(t,font,mw){ctx.font=font;var w=String(t).split(" "),l=[],c="";w.forEach(function(x){var n=c?c+" "+x:x;if(ctx.measureText(n).width>mw&&c){l.push(c);c=x}else c=n});if(c)l.push(c);return l}
 function rr(x,yy,w,h,r,fill,stroke){ctx.beginPath();ctx.moveTo(x+r,yy);ctx.arcTo(x+w,yy,x+w,yy+h,r);ctx.arcTo(x+w,yy+h,x,yy+h,r);ctx.arcTo(x,yy+h,x,yy,r);ctx.arcTo(x,yy,x+w,yy,r);ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke()}}
 function line(yy){ctx.strokeStyle="#ecd9de";ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(P,yy);ctx.lineTo(W-P,yy);ctx.stroke()}
 ctx.fillStyle="#fff8f0";ctx.fillRect(0,0,W,4000);
 ctx.fillStyle="#b5446a";ctx.fillRect(0,0,W,150);
 T("DeeBeauty",W/2,78,F("italic 600",58,SER),"#fff","center");T("Cluster lashes & nails · "+CFG.address,W/2,114,F("",20),"#fbe3ea","center");
 y=196;T("Booking request",P,y,F("600",24),"#241c1f");rr(W-P-170,y-30,170,42,21,null,"#c98a1b");T("PENDING",W-P-85,y-1,F("600",20),"#c98a1b","center");
 y+=70;T("AMOUNT SENT",W/2,y,F("",18),"#8a6671","center");y+=62;T(R.amt,W/2,y,F("600",60,SER),"#241c1f","center");y+=34;T(R.plan,W/2,y,F("",20),"#8a6671","center");
 y+=34;line(y);y+=44;
 var G=[["BOOKING REF",R.ref],["DATE",R.paidOn],["METHOD",R.method],["STATUS","Awaiting confirmation"]];
 G.forEach(function(g,i){var x=P+(i%2)*((W-2*P)/2),yy=y+Math.floor(i/2)*74;T(g[0],x,yy,F("",16),"#8a6671");T(g[1],x,yy+30,F("600",i===0?26:22),i===3?"#c98a1b":"#241c1f")});
 y+=74*2+4;line(y);y+=42;
 T("BOOKED BY",P,y,F("",16),"#8a6671");y+=30;T(R.nm,P,y,F("600",24),"#241c1f");y+=30;wrap(R.em+" · "+R.ph,F("",20),W-2*P).forEach(function(l){T(l,P,y,F("",20),"#4a3a40");y+=28});
 y+=12;T("APPOINTMENT",P,y,F("",16),"#8a6671");y+=32;wrap(R.when,F("600",23),W-2*P).forEach(function(l){T(l,P,y,F("600",23),"#241c1f");y+=32});
 y+=10;line(y);y+=40;T("SERVICES",P,y,F("",16),"#8a6671");y+=12;
 R.rows.forEach(function(r){y+=34;var ls=wrap(r[0],F("",22),W-2*P-150);ls.forEach(function(l,i){T(l,P,y+i*28,F("",22),"#241c1f")});T(r[1],W-P,y,F("600",22),"#241c1f","right");y+=(ls.length-1)*28});
 y+=24;line(y);y+=38;
 [["Total",R.tot,0],[R.full?"Full payment sent":"Deposit sent (50%)",R.pd,0],["Balance at appointment",R.bal,1]].forEach(function(r){T(r[0],P,y,F(r[2]?"600":"",22),"#241c1f");T(r[1],W-P,y,F("600",22),r[2]?"#b5446a":"#241c1f","right");y+=36});
 if(R.nt){y+=6;T("YOUR NOTES",P,y,F("",16),"#8a6671");y+=30;wrap(R.nt,F("",20),W-2*P).forEach(function(l){T(l,P,y,F("",20),"#4a3a40");y+=28})}
 y+=16;line(y);y+=30;
 var m=QRM(R.ref),n=m.length,q=4,tot=n+2*q,cell=Math.floor(230/tot),side=cell*tot,qx=(W-side)/2;rr(qx-14,y-14,side+28,side+28,16,"#fff","#ecd9de");ctx.fillStyle="#fff";ctx.fillRect(qx,y,side,side);ctx.fillStyle="#241c1f";
 for(var j=0;j<n;j++)for(var i=0;i<n;i++)if(m[j][i])ctx.fillRect(qx+(i+q)*cell,y+(j+q)*cell,cell,cell);
 y+=side+50;T(R.ref,W/2,y,F("600",32),"#241c1f","center");y+=30;T("Show this at your appointment",W/2,y,F("",18),"#8a6671","center");
 y+=46;wrap("Thank you for choosing DeeBeauty, "+R.first+". We’ll email you once your payment is confirmed.",F("italic",22,SER),W-2*P-20).forEach(function(l){T(l,W/2,y,F("italic",23,SER),"#b5446a","center");y+=30});
 y+=14;R.tips.forEach(function(t){wrap("• "+t,F("",18),W-2*P).forEach(function(l,i){T((i?"  ":"")+l,P,y,F("",18),"#6b5a60");y+=25})});
 return y+34}
function rcFile(R){return(document.fonts&&document.fonts.load?Promise.all([document.fonts.load("600 24px Jost"),document.fonts.load("italic 600 58px 'Cormorant Garamond'")]).catch(function(){}):Promise.resolve()).then(function(){
 var W=720,S=2,t=document.createElement("canvas");t.width=W;t.height=4000;var H=rcPaint(t.getContext("2d"),R,W,S);
 var c=document.createElement("canvas");c.width=W*S;c.height=H*S;var x=c.getContext("2d");x.scale(S,S);rcPaint(x,R,W,S);
 return new Promise(function(res){c.toBlob(function(b){res(new File([b],"DeeBeauty-receipt-"+R.ref+".png",{type:"image/png"}))},"image/png")})})}
function showPending(ref){
 var nm=$("name").value.trim(),em=$("email").value.trim(),ph=$("phone").value.trim(),nt=$("note").value.trim(),tot=cost(),pd=due(),bal=tot-pd,full=payMode==="full",first=nm.split(/\s+/)[0],lash=false,nail=false,rows="",rr=[],o=$("okv");
 for(var k in sel){if(k.charAt(0)==="0")lash=true;else nail=true;var pv=CODE?regOf(sel[k]):sel[k][2];rows+='<div class="rc-r"><span>'+esc(sel[k][0])+'</span><i></i><b>'+(pv?money(pv):"Free")+'</b></div>';rr.push([sel[k][0],pv?money(pv):"Free"])}
 if(CODE&&codeCut()>0){rows+='<div class="rc-r"><span>Code '+esc(CODE.code)+' ('+CODE.pct+'% off)</span><i></i><b>-'+money(codeCut())+'</b></div>';rr.push(["Code "+CODE.code+" ("+CODE.pct+"% off)","-"+money(codeCut())])}
 var when=day.toLocaleDateString("en",{weekday:"long",month:"long",day:"numeric",year:"numeric"})+" · "+fmtT(time)+" (allow "+durText()+")",
 paidOn=new Date().toLocaleString("en-GB",{timeZone:"Africa/Lagos",day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit"}),
 method=((CFG.opay&&CFG.opay.bank)||"OPay")+" transfer",tips=[];
 if(lash)tips.push("Come with clean lashes: no mascara or eye makeup.");
 if(nail)tips.push("Come with polish-free nails, or let us know if you need removal.");
 tips.push("Please arrive on time. After 15 minutes late, your set may be shortened or rescheduled.");
 tips.push("Need to move your slot? Message us at least 24 hours before.");
 var R={ref:ref,nm:nm,em:em,ph:ph,nt:nt,first:first,rows:rr,tot:money(tot),pd:money(pd),amt:money(pd),bal:bal?money(bal):"₦0",full:full,plan:(full?"Full payment":"50% deposit")+(bal?" · "+money(bal)+" due at your appointment":" · nothing left to pay"),when:when,paidOn:paidOn,method:method,tips:tips},W={R:R,file:null};window.__rc=W;
 o.innerHTML='<div class="okv-in">'+eyeHTML()+'<h2 class="okv-h">Receipt received</h2><p class="okv-a" id="okvA">'+money(0)+'</p><p class="okv-s">Thank you, '+esc(first)+'! Dee will check your payment. Your appointment is confirmed once she confirms it, and we’ll email you at '+esc(em)+'.</p>'+
 '<article class="rc"><div class="rc-top"><img src="'+document.querySelector(".nav-mark").src+'" alt=""><b class="rc-brand">DeeBeauty</b><small>Cluster lashes &amp; nails · '+esc(CFG.address)+'</small></div>'+
 '<div class="rc-hd"><span>Booking request</span><span class="rc-stamp pend">PENDING</span></div>'+
 '<div class="rc-amt"><small>Amount sent</small><b>'+money(pd)+'</b><em>'+R.plan+'</em></div>'+
 '<div class="rc-m"><div><small>Booking ref</small><b>'+esc(ref)+'</b></div><div><small>Date</small><b>'+paidOn+'</b></div><div><small>Method</small><b>'+method+'</b></div><div><small>Status</small><b class="warn">Awaiting confirmation</b></div></div>'+
 '<div class="rc-sec"><small>Booked by</small><p>'+esc(nm)+'<br>'+esc(em)+' · '+esc(ph)+'</p></div>'+
 '<div class="rc-sec"><small>Appointment</small><p class="rc-when">'+when+'</p></div>'+
 '<div class="rc-sec"><small>Services</small>'+rows+'<div class="rc-t"><div class="rc-r"><span>Total</span><i></i><b>'+money(tot)+'</b></div><div class="rc-r"><span>'+(full?"Full payment sent":"Deposit sent (50%)")+'</span><i></i><b>'+money(pd)+'</b></div><div class="rc-r rc-bal"><span>Balance at appointment</span><i></i><b>'+(bal?money(bal):"₦0")+'</b></div></div></div>'+
 (nt?'<div class="rc-sec"><small>Your notes</small><p>'+esc(nt)+'</p></div>':'')+
 '<div class="rc-qr">'+qrSVG(ref)+'<b>'+esc(ref)+'</b><small>Show this at your appointment</small></div>'+
 '<p class="rc-ty">Thank you for choosing DeeBeauty, '+esc(first)+'.<br>We’ll email you once your payment is confirmed.</p>'+
 '<div class="rc-n"><b>Before you come</b><ul>'+tips.map(function(t){return"<li>"+t+"</li>"}).join("")+'</ul></div></article>'+
 '<div class="okv-act"><button type="button" class="btn" id="okvW" disabled>Send receipt on WhatsApp</button><button type="button" class="btn ghost" id="okvS" disabled>Save receipt as image</button><p class="okv-hint" id="okvH" hidden></p><button type="button" class="rvf-done" id="okvD">Done</button></div></div>';
 o.hidden=false;o.scrollTop=0;document.documentElement.style.overflow="hidden";
 var c=$("chk"),cl=["#f6c3d1","#e48aa6","#b5446a","#ffe3a3","#fff8f0"];
 for(var i=0;i<16;i++){var p=document.createElement("i"),a=Math.PI*2*i/16+Math.random()*.4,d=85+Math.random()*75,z=8+Math.random()*10;p.style.cssText="width:"+z+"px;height:"+z+"px;--x:"+Math.cos(a)*d+"px;--y:"+Math.sin(a)*d*.8+"px;--c:"+cl[i%5]+";--r:0deg;animation-delay:"+(2+Math.random()*.4)+"s";c.appendChild(p)}
 var t0=performance.now()+2200,el=$("okvA");(function f(now){var r=Math.max(0,Math.min(1,(now-t0)/1100));el.textContent=money(Math.round(pd*(1-Math.pow(1-r,3))));if(r<1)requestAnimationFrame(f)})(performance.now());
 /* the picture is made now so the share sheet can open the moment she taps */
 rcFile(R).then(function(f){W.file=f;$("okvW").disabled=false;$("okvS").disabled=false}).catch(function(){var h=$("okvH");if(h){h.hidden=false;h.textContent="We couldn’t make the picture. Take a screenshot of this receipt instead."}});
 function dl(f){var u=URL.createObjectURL(f),a=document.createElement("a");a.href=u;a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000)}
 function canShare(f){try{return!!(navigator.share&&navigator.canShare&&navigator.canShare({files:[f]}))}catch(e){return false}}
 var ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
 $("okvS").onclick=function(){var f=W.file;if(!f)return;
  if(ios&&canShare(f)){navigator.share({files:[f]}).catch(function(e){if(!e||e.name!=="AbortError")dl(f)})}else{dl(f);var h=$("okvH");h.hidden=false;h.textContent="Receipt saved to your phone."}};
 $("okvW").onclick=function(){var f=W.file;if(!f)return;
  function fb(){dl(f);var h=$("okvH");h.hidden=false;h.textContent="Receipt saved. WhatsApp is opening: attach the picture in the chat with Dee.";window.open("https://wa.me/"+CFG.whatsapp,"_blank")}
  if(canShare(f))navigator.share({files:[f],title:"My DeeBeauty receipt"}).catch(function(e){if(!e||e.name!=="AbortError")fb()});else fb()};
 $("okvD").onclick=function(){o.hidden=true;o.innerHTML="";document.documentElement.style.overflow="";resetBooking()}}
(function(){
 var box=$("svcN"),st={t:null,s:null,l:null},N=NAILS,dOn=false,steps=[],gs=[];box.className="nb";
 var SH=["M10 56V12Q10 8 14 8H26Q30 8 30 12V56Z","M10 56V26Q10 6 20 4Q30 6 30 26V56Z","M12 56V30Q14 14 20 3Q26 14 28 30V56Z","M10 56V22L15 6H25L30 22V56Z"],
  LN=["M12 56V36Q12 32 16 32H24Q28 32 28 36V56Z","M12 56V24Q12 20 16 20H24Q28 20 28 24V56Z","M12 56V10Q12 6 16 6H24Q28 6 28 10V56Z","M12 56V4Q12 1 16 1H24Q28 1 28 4V56Z"],
  TP=["M20 4C20 4 8 20 8 34a12 12 0 0 0 24 0C32 20 20 4 20 4z","M20 4L34 24 20 56 6 24Z"];
 function sv(d){return '<svg viewBox="0 0 40 60" aria-hidden="true"><path d="'+d+'"/></svg>'}
 function price(t,l){var w=was(t,l),d=nailRule(t,w,N.lengths[l].k);return d===null?w:d}
 function was(t,l){return N.types[t].p[N.lengths[l].k]}
 function offered(t,l){return +N.types[t].p[N.lengths[l].k]>0}
 dRules("nails").filter(function(r){return N.types.some(function(T){return(r.scope==="all"||r.scope===T.n)&&N.lengths.some(function(L){return rv(r,T.p[L.k],T.n,L.k)!==null})})}).forEach(function(r){var pr=document.createElement("div");pr.className="nb-promo";pr.style.marginBottom="10px";
  pr.innerHTML='<span class="tag">Discount</span><span class="t">'+rLine(r,r.scope==="all"?"Every nail set":"All "+r.scope+" sets")+(ruleNote(r)?'<small style="display:block;font-size:.8rem;opacity:.8;margin-top:4px">'+esc(ruleNote(r))+'</small>':'')+'</span>';box.appendChild(pr)});bundleBanners(box);totalBanners(box);
 function mk(n,title,cls,list,svgs,pick){var d=document.createElement("div");d.className="nb-step";d.innerHTML='<h3 class="nb-h"><i>'+n+'</i><span>'+title+'</span></h3><div class="nb-g '+cls+'"></div>';box.appendChild(d);steps.push(d);
  var g=d.querySelector(".nb-g"),bs=[];
  list.forEach(function(o,i){var b=document.createElement("button");b.type="button";b.className="nb-o";b.setAttribute("aria-pressed","false");
   b.innerHTML='<span class="nb-im">'+(o.img?'<img src="'+o.img+'" alt="'+o.n+'" loading="lazy">':sv(svgs[i]))+'</span><b>'+o.n+'</b><small></small>';
   b.onclick=function(){if(b.getAttribute("data-na")){warn("nails","shortna");return}bs.forEach(function(x){x.setAttribute("aria-pressed",x===b)});pick(i);time=null;render();update()};g.appendChild(b);bs.push(b)});
  gs.push(bs);return d}
 mk(1,"Gel or acrylic?","c2",N.types,TP,function(i){st.t=i});
 mk(2,"Pick your shape","c4",N.shapes,SH,function(i){st.s=i;if(st.l!==null&&st.l<(N.shapes[i].minLen||0)){st.l=null;warn("nails","shortreset")}});
 mk(3,"Pick your length",N.lengths.length>3?"c4":"c3",N.lengths,LN,function(i){st.l=i});
 var sm=document.createElement("div");sm.className="nb-sum";sm.hidden=true;box.appendChild(sm);var bxn=document.createElement("div");bxn.id="bxN";bxn.className="bx";bxn.hidden=true;box.appendChild(bxn);
 var a=document.createElement("div");a.className="nb-step";a.innerHTML='<h3 class="nb-h"><i>4</i><span>Add-ons &amp; toes <small>optional</small></span></h3><div class="nb-fin"><h4 class="nb-sub" style="margin-top:0">Finger nail add-ons</h4><p class="nb-note nb-finN" hidden>Add-ons aren’t available during the discount.</p><div class="svc-list"></div></div>';box.appendChild(a);steps.push(a);
 var fin=a.querySelector(".nb-fin"),finN=a.querySelector(".nb-finN"),ab=[];N.addons.forEach(function(x,i){var b=document.createElement("button");b.type="button";b.className="svc";b.setAttribute("data-nadd","1");b.setAttribute("aria-pressed","false");
  var sp=extraPrice("nadd:"+i,x[2]),ap=sp===null?x[2]:sp;b.innerHTML='<span class="n">'+x[0]+'<small>Add-on</small></span><b>'+(sp!==null?'<s>+'+money(x[2])+'</s> ':'')+'+'+money(ap)+'</b><span class="tick">✓</span>';
  b.onclick=function(){var k="1-a"+i;if(sel[k])delete sel[k];else{sel[k]=[x[0],x[1],ap,"nailadd"];sel[k].reg=x[2]}b.setAttribute("aria-pressed",!!sel[k]);time=null;update()};
  a.querySelector(".svc-list").appendChild(b);ab.push(b)});
 var tl=document.createElement("div");tl.className="nb-toes";tl.innerHTML='<h4 class="nb-sub">Toes</h4><p class="nb-note">Book toes on their own or with a hand set. Plain toes only, no add-ons. Additional design attracts an additional fee.</p><div class="svc-list"></div>';a.appendChild(tl);var tb=[];
 (N.toes||[]).forEach(function(x,i){var b=document.createElement("button");b.type="button";b.className="svc";b.setAttribute("aria-pressed","false");
  var sp=extraPrice("toes:"+i,x[2]),ap=sp===null?x[2]:sp;b.innerHTML='<span class="n">'+x[0]+'<small>Toes · '+durText(CFG.dur.toes)+'</small></span><b>'+(sp!==null?'<s>+'+money(x[2])+'</s> ':'')+'+'+money(ap)+'</b><span class="tick">✓</span>';
  b.onclick=function(){var k="1-t"+i,was=!!sel[k];(N.toes||[]).forEach(function(_,j){delete sel["1-t"+j]});tb.forEach(function(o){o.setAttribute("aria-pressed","false")});if(!was){sel[k]=[x[0],x[1],ap,"nailtoes"];sel[k].reg=x[2];b.setAttribute("aria-pressed","true")}time=null;render();update()};
  tl.querySelector(".svc-list").appendChild(b);tb.push(b)});
 var fb=[];if((N.flat||[]).some(function(x){return+x[2]>0})){var fl=document.createElement("div");fl.className="nb-toes";fl.innerHTML='<h4 class="nb-sub">Other nail services</h4><p class="nb-note">Overlays and refills. Book on their own or with a set.</p><div class="svc-list"></div>';a.appendChild(fl);
  N.flat.forEach(function(x,i){if(!(+x[2]>0))return;var b=document.createElement("button");b.type="button";b.className="svc";b.setAttribute("aria-pressed","false");var sp=extraPrice("flat:"+i,x[2]),ap=sp===null?x[2]:sp;
   b.innerHTML='<span class="n">'+x[0]+'<small>Nails</small></span><b>'+(sp!==null?'<s>'+money(x[2])+'</s> ':'')+money(ap)+'</b><span class="tick">✓</span>';
   b.onclick=function(){var k="1-f"+i;if(sel[k])delete sel[k];else{sel[k]=[x[0],x[1],ap,"nailflat"];sel[k].reg=x[2]}b.setAttribute("aria-pressed",!!sel[k]);time=null;render();update()};
   fl.querySelector(".svc-list").appendChild(b);fb.push(b)})}
 var ip=document.createElement("div");ip.className="nb-step";ip.innerHTML='<h3 class="nb-h"><i>5</i><span>Upload your inspo <small>1 or 2 photos, for hands or toes</small></span></h3><div class="inspo-g"></div>';box.appendChild(ip);steps.push(ip);
 var tiles=[],canDT=false;try{new DataTransfer();canDT=true}catch(_){}ip.hidden=!canDT;
 [0,1].forEach(function(i){var l=document.createElement("label");l.className="ins";l.innerHTML='<input type="file" accept="image/*"><img alt=""><span class="ins-p"><b>+</b>Add photo '+(i+1)+'</span><button type="button" class="ins-x" aria-label="Remove photo '+(i+1)+'">×</button>';
  var inp=l.querySelector("input"),im=l.querySelector("img"),fi=$("inspo"+(i+1));
  function sync2(){fi.dispatchEvent(new Event("change"))}
  function clr(){if(im.dataset.u){URL.revokeObjectURL(im.dataset.u);im.dataset.u=""}im.removeAttribute("src");l.classList.remove("has");inp.value=""}
  inp.onchange=function(){var f=inp.files[0];if(!f){clr();fi.value="";sync2();return}
   if(f.size>8*1048576){clr();fi.value="";sync2();warn("nails","big");return}
   if(im.dataset.u)URL.revokeObjectURL(im.dataset.u);var u=URL.createObjectURL(f);im.dataset.u=u;im.src=u;l.classList.add("has");
   try{var dt=new DataTransfer();dt.items.add(f);fi.files=dt.files}catch(_){}sync2()};
  l.querySelector(".ins-x").onclick=function(e){e.preventDefault();e.stopPropagation();clr();fi.value="";sync2()};
  ip.querySelector(".inspo-g").appendChild(l);tiles.push({l:l,inp:inp,clr:clr})});
 function render(){if(st.t!==null&&st.l!==null&&!offered(st.t,st.l))st.l=null;var ok=st.t!==null&&st.s!==null&&st.l!==null;dOn=ok&&price(st.t,st.l)<was(st.t,st.l);window.__nr=dOn?nailRuleObj(st.t,was(st.t,st.l),N.lengths[st.l].k):null;
  if(window.__nblk){for(var kk in sel)if(sel[kk][3]==="nailadd")delete sel[kk];ab.forEach(function(b){b.setAttribute("aria-pressed","false")})}
  steps[1].classList.toggle("lock",st.t===null);steps[2].classList.toggle("lock",st.s===null);var hasT=!!(sel["1-set"]||Object.keys(sel).some(function(k){return/^1-[tf]/.test(k)}));fin.classList.toggle("lock",!ok);ip.querySelector(".nb-h small").textContent=sel["1-set"]?(N.inspoMin?"required · 1 or 2 photos":"optional · 1 or 2 photos"):hasT?"optional · 1 or 2 photos for your toes":"1 or 2 photos";steps[4].classList.toggle("lock",!hasT);
  gs[1].forEach(function(b){b.disabled=st.t===null});var ml=st.s===null?0:(N.shapes[st.s].minLen||0);gs[2].forEach(function(b,i){b.disabled=st.s===null;var na=i<ml||(st.t!==null&&!offered(st.t,i));if(na)b.setAttribute("data-na","1");else b.removeAttribute("data-na");b.setAttribute("aria-disabled",na?"true":"false");b.setAttribute("aria-pressed",st.l===i)});var blk=!!window.__nblk;fin.classList.toggle("off",blk);if(blk)fin.setAttribute("inert","");else fin.removeAttribute("inert");finN.hidden=!(blk||window.__nfree);finN.textContent=window.__nfree&&!blk?(window.__bundleOn?"Included free with your bundle 💗":"Included free with this discount 💗"):"Add-ons aren’t available during the discount.";ab.forEach(function(b){b.disabled=!ok||blk});tb.forEach(function(b){b.disabled=false});tiles.forEach(function(t){t.inp.disabled=!hasT});
  gs[0].forEach(function(b,i){var o=N.types[i],mn=Math.min.apply(null,Object.keys(o.p).map(function(k){return o.p[k]}));
   var me=Math.min.apply(null,Object.keys(o.p).map(function(k){var d=nailRule(i,o.p[k],k);return d===null?o.p[k]:d}));b.querySelector("small").innerHTML=o.d+'<br>'+(me<mn?'<s>from '+money(mn)+'</s> <strong>'+money(me)+'</strong>':'from <strong>'+money(mn)+'</strong>')});
  gs[1].forEach(function(b){b.querySelector("small").textContent=""});
  gs[2].forEach(function(b,i){var h=b.querySelector("small");
   if(b.getAttribute("data-na")){h.textContent=(st.t!==null&&!offered(st.t,i))?"Not offered for "+N.types[st.t].n.toLowerCase():"Medium and up for "+(st.s!==null?N.shapes[st.s].n.toLowerCase():"this shape");return}
   if(st.t===null)h.innerHTML="";
   else h.innerHTML=price(st.t,i)<was(st.t,i)?'<s>'+money(was(st.t,i))+'</s> <strong>'+money(price(st.t,i))+'</strong>':'<strong>'+money(price(st.t,i))+'</strong>'});
  delete sel["1-set"];
  if(ok){var T=N.types[st.t],nm=T.n+" · "+N.shapes[st.s].n+" · "+N.lengths[st.l].n;
   sel["1-set"]=[nm,T.t[N.lengths[st.l].k]||T.t.long,price(st.t,st.l),"nailset"];sel["1-set"].reg=was(st.t,st.l);
   sm.innerHTML='<span>Your set: <b>'+nm+'</b></span><span><em>'+money(price(st.t,st.l))+'</em>'+(dOn?'<s>'+money(was(st.t,st.l))+'</s>':'')+'</span>';sm.hidden=false}
  else sm.hidden=true}
 window.nbRender=function(){render()};window.nbState=function(){return st};window.nbDisc=function(){return dOn};
 window.nbReset=function(){st={t:null,s:null,l:null};tiles.forEach(function(t){t.clr()});gs.forEach(function(r){r.forEach(function(b){b.setAttribute("aria-pressed","false")})});ab.forEach(function(b){b.setAttribute("aria-pressed","false")});tb.forEach(function(b){b.setAttribute("aria-pressed","false")});fb.forEach(function(b){b.setAttribute("aria-pressed","false")});render()};
 render();
 var mn=Math.min.apply(null,N.types.map(function(t){return Math.min.apply(null,Object.keys(t.p).map(function(k){return t.p[k]}))}));
 var mnE=Math.min.apply(null,N.types.map(function(t,ti){return Math.min.apply(null,Object.keys(t.p).map(function(k){var d=nailRule(ti,t.p[k],k);return d===null?t.p[k]:d}))}));
 $("cardN").textContent="Gel & acrylic · from "+money(mnE)+(mnE<mn?" · discount on":"");
})();
(function(){var form=$("bkForm"),nt=$("note");if(!form||!nt)return;
 var w=document.createElement("div");w.className="dc";
 w.innerHTML='<label for="dcIn">Discount code <small>(optional)</small></label><div class="dc-r"><input id="dcIn" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Enter code" maxlength="30"><button type="button" id="dcB">Apply</button></div><p class="dc-m" id="dcM" role="status" hidden></p>';
 form.insertBefore(w,nt.parentNode.nextSibling);
 var inp=$("dcIn"),btn=$("dcB"),m=$("dcM");
 function msg(t,ok){m.hidden=!t;m.textContent=t||"";m.className="dc-m "+(ok?"ok":"bad")}
 function hdr(){return{apikey:window.__K,Authorization:"Bearer "+window.__K,"Content-Type":"application/json"}}
 function ask(c){return fetch(window.__U+"/rest/v1/rpc/check_code",{method:"POST",headers:hdr(),body:JSON.stringify({p_code:c})}).then(function(r){if(!r.ok)throw 0;return r.json()})}
 function why(j){return j&&j.reason==="full"?"That code has been used up.":j&&j.reason==="off"?"That code isn\u2019t active right now.":"That code isn\u2019t valid."}
 window.codeRefresh=function(){if(!CODE)return;var c=codeCut();if(!c){msg("Code "+CODE.code+" applied. Add a service to see your saving.",1);return}
  var t="Code "+CODE.code+": "+CODE.pct+"% off regular prices, you save "+money(c)+".";if(plainCost()<cost())t+=" Heads up: today\u2019s sale prices come to "+money(plainCost())+", which is lower. Tap Remove to use the sale prices instead.";msg(t,1)};
 window.codeReset=function(){CODE=null;inp.value="";inp.disabled=false;btn.textContent="Apply";btn.disabled=false;msg("")};
 window.codeVal=function(){if(!CODE)return Promise.resolve(true);return ask(CODE.code).then(function(j){if(j&&j.ok&&+j.pct===CODE.pct)return true;var why0=why(j);window.codeReset();update();msg(why0+" It has been removed from your booking.",0);return false}).catch(function(){return false})};
 btn.onclick=function(){if(CODE){codeReset();update();return}var c=inp.value.trim();if(!c){msg("Type your code first.",0);return}
  btn.disabled=true;msg("Checking\u2026",1);
  ask(c).then(function(j){btn.disabled=false;if(j&&j.ok&&+j.pct>0){CODE={code:j.code,pct:+j.pct};inp.value=j.code;inp.disabled=true;btn.textContent="Remove";update()}else msg(why(j),0)}).catch(function(){btn.disabled=false;msg("Couldn\u2019t check the code. Check your connection and try again.",0)})};
 inp.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();btn.click()}})})();
update();
route();
