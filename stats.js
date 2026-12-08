/* Anonymous visitor counts for Dee's dashboard. No names, no IP addresses, no cookies: only a random id kept in the visitor's browser. */
(function(){
 try{
  var U=window.__U,K=window.__K,ua=navigator.userAgent||"";
  if(!U||!K||!/^https?:$/.test(location.protocol)||/^(localhost|127\.)/.test(location.hostname))return;
  if(navigator.doNotTrack==="1"||navigator.webdriver||/bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|whatsapp\/|curl|wget/i.test(ua))return;
  var vid;try{vid=localStorage.getItem("dbv");if(!vid){var a=new Uint8Array(12);crypto.getRandomValues(a);vid=[].map.call(a,function(x){return("0"+x.toString(16)).slice(-2)}).join("");localStorage.setItem("dbv",vid)}}catch(e){}
  if(!vid)vid="t"+Math.random().toString(36).slice(2,12)+Date.now().toString(36);
  var _f=window.fetch.bind(window);
  function send(rows){rows.forEach(function(r){r.vid=vid});_f(U+"/rest/v1/site_events",{method:"POST",headers:{apikey:K,Authorization:"Bearer "+K,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify(rows),keepalive:true}).catch(function(){})}
  function source(){var q=new URLSearchParams(location.search),u=(q.get("utm_source")||q.get("ref")||"").toLowerCase(),r="";
   try{r=document.referrer?new URL(document.referrer).hostname.replace(/^www\./,"").toLowerCase():""}catch(e){}
   if(r&&r===location.hostname.replace(/^www\./,"").toLowerCase())r="";
   var t=u||r;if(!t)return"direct";
   if(/instagram|^ig$/.test(t))return"instagram";if(/whatsapp|wa\.me/.test(t))return"whatsapp";
   if(/google|bing|duckduckgo|yahoo/.test(t))return"search";if(/facebook|^fb|messenger/.test(t))return"facebook";
   if(/tiktok/.test(t))return"tiktok";if(/twitter|^t\.co$|^x\.com$/.test(t))return"twitter";if(/snapchat/.test(t))return"snapchat";return"other"}
  var w=Math.min(screen.width||innerWidth,innerWidth),device=w<=640?"mobile":w<=1024?"tablet":"desktop",first=true;
  try{first=!sessionStorage.getItem("dbs");sessionStorage.setItem("dbs","1")}catch(e){}
  if(first)send([{kind:"visit",source:source(),device:device}]);
  // which parts of the site people look at (each counted once per visit)
  var seen={},map={services:"services",gallery:"gallery",reviews:"reviews",book:"book",visit:"visit",svcL:"lashes",svcN:"nails"};
  function watch(){if(!window.IntersectionObserver)return;Object.keys(map).forEach(function(id){var el=document.getElementById(id);if(!el||el.__w)return;el.__w=1;
   new IntersectionObserver(function(es,io){es.forEach(function(e){if(e.isIntersecting&&!seen[id]){seen[id]=1;send([{kind:"section",label:map[id]}]);io.disconnect()}})},{threshold:.15}).observe(el)})}
  watch();setTimeout(watch,3000);setTimeout(watch,8000);
  // picked a service
  var sb=document.getElementById("selBar");
  if(sb&&window.MutationObserver){var picked=0,mark=function(){if(!sb.hidden&&!picked){picked=1;send([{kind:"pick"}])}};new MutationObserver(mark).observe(sb,{attributes:true,attributeFilter:["hidden"]});mark()}
  // finished a booking
  window.fetch=function(u){var p=_f.apply(null,arguments);try{if(String(u&&u.url||u).indexOf("/functions/v1/create-booking")>-1)p.then(function(r){if(r&&r.ok)send([{kind:"booked"}])},function(){})}catch(e){}return p};
 }catch(e){}
})();
