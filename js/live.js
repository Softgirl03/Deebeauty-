/* Live data from the DeeBeauty backend. If it can't be reached, the site falls back to the settings in the script above. */
(function(){
var U="https://dqyfhjnbpxgzobahjmlq.supabase.co",K="sb_publishable_5ri762gal2XEt-Ir3b6UNQ_Csb48p2H",H={apikey:K,Authorization:"Bearer "+K};
function get(p){return fetch(U+"/rest/v1/"+p,{headers:H}).then(function(r){if(!r.ok)throw 0;return r.json()})}
window.__U=U;window.__K=K;var today=new Date().toISOString().slice(0,10);
var load=Promise.all([get("site_config?select=data&id=eq.1"),get("blocks?select=*&day=gte."+today),get("gallery?select=*&order=created_at.desc"),
 fetch(U+"/rest/v1/rpc/get_taken",{method:"POST",headers:{apikey:K,Authorization:"Bearer "+K,"Content-Type":"application/json"},body:"{}"}).then(function(r){if(!r.ok)throw 0;return r.json()}),
 get("reviews?select=name,stars,service,text,media&status=eq.approved&order=approved_at.desc.nullslast,created_at.desc&limit=100").catch(function(){return null})])
 .then(function(a){return{cfg:a[0][0].data,blocks:a[1],gal:a[2],taken:a[3],reviews:a[4]}}).catch(function(){return null});
var wait=new Promise(function(r){setTimeout(r,4000,null)});
var OVERRIDE='var R=window.__R;if(R){if(R.cfg.opay&&R.cfg.opay.number)CFG.opay=R.cfg.opay;CFG.hours=R.cfg.hours;CFG.days=R.cfg.days;if(R.cfg.starts&&R.cfg.starts.length)CFG.starts=R.cfg.starts.slice().sort(function(a,b){return a-b});if(R.cfg.dur)CFG.dur=R.cfg.dur;DISC=Array.isArray(R.cfg.discounts)?R.cfg.discounts:(R.cfg.promo&&R.cfg.promo.price?[{target:"nails",scope:"all",price:+R.cfg.promo.price,on:!!R.cfg.promo.on,text:R.cfg.promo.text||""}]:[]);'+
 'if(R.cfg.nails.types&&R.cfg.nails.types.length)NAILS.types=R.cfg.nails.types.map(function(t){var b=NAILS.types.filter(function(x){return x.n===t.n})[0]||{};return{n:t.n,d:t.d?t.d:(b.d||""),img:t.img?t.img:(b.img||""),p:t.p,t:t.t||b.t||{short:60,medium:75,long:90}}});NAILS.addons=R.cfg.nails.addons;if(R.cfg.nails.toes)NAILS.toes=R.cfg.nails.toes;SERVICES[0].items=R.cfg.lashes;'+
 'var pd=function(n){return(n<10?"0":"")+n},kk=function(d,m){return d+" "+pd(Math.floor(m/60))+":"+pd(m%60)};CFG.booked=[];'+
 'R.taken.forEach(function(b){for(var x=b.slot_min;x<b.slot_min+b.duration;x+=30)CFG.booked.push(kk(b.slot_date,x))});'+
 'R.blocks.forEach(function(b){if(b.slot_min==null){for(var x=0;x<1440;x+=30)CFG.booked.push(kk(b.day,x))}else CFG.booked.push(kk(b.day,b.slot_min))});'+
 'if(R.cfg.galleryBase){GALLERY=GALLERY.filter(function(g){var o=R.cfg.galleryBase[g.src];return!(o&&o.hide)});GALLERY.forEach(function(g){var o=R.cfg.galleryBase[g.src];if(o&&o.best!=null)g.best=!!o.best})}'+
 'if(R.gal&&R.gal.length)GALLERY=R.gal.map(function(g){return{src:g.url,cat:g.cat,best:g.best,video:g.kind==="video"}}).concat(GALLERY);if(R.cfg.lashImg)for(var lk in R.cfg.lashImg){var lv=R.cfg.lashImg[lk];if(lv===\"none\")delete LASHIMG[lk];else if(lv)LASHIMG[lk]=lv}if(R.cfg.photos){var P=R.cfg.photos,pv=function(k){var v=P[k];return v===undefined?undefined:(v===\"none\"?\"\":v)};NAILS.types.forEach(function(T){var v=pv(\"type:\"+T.n);if(v!==undefined)T.img=v});NAILS.shapes.forEach(function(S){var v=pv(\"shape:\"+S.n);if(v!==undefined)S.img=v});NAILS.lengths.forEach(function(L){var v=pv(\"len:\"+L.k);if(v!==undefined)L.img=v});var hv=pv(\"hero\");if(hv!==undefined){var hi=document.querySelector(\".hero-img\");if(hi){if(hv)hi.querySelector(\"img\").src=hv;else hi.style.display=\"none\"}}[[\"home-lashes\",\"--img-lash\"],[\"home-nails\",\"--img-nails\"]].forEach(function(c){var v=pv(c[0]);if(v!==undefined)document.documentElement.style.setProperty(c[1],v?\"url(\"+JSON.stringify(v)+\")\":\"none\")})}if(R.reviews)REVIEWS=R.reviews.map(function(r){return{name:r.name,stars:r.stars,service:r.service||"",text:r.text,media:Array.isArray(r.media)?r.media:[]}})}\n';
var SEND=function(){var U=window.__U,K=window.__K,att=0;
 window.submitBooking=function(ref,rc){
  var n=att++,sx=n?"-"+n:"",cl=codeLine(),g0=[$("inspo1").files[0],$("inspo2").files[0]].filter(Boolean),g1=[$("inspo3").files[0],$("inspo4").files[0]].filter(Boolean),pad=function(v){return(v<10?"0":"")+v},
   d=day.getFullYear()+"-"+pad(day.getMonth()+1)+"-"+pad(day.getDate()),note=$("note").value.trim(),
   bad="We couldn’t save your booking. Please try again or message Dee on WhatsApp.";
  function ext(f){return(f.name.split(".").pop()||"jpg").toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,5)||"jpg"}
  function put(f,p,bk){bk=bk||"inspo";return fetch(U+"/storage/v1/object/"+bk+"/"+p,{method:"POST",headers:{apikey:K,Authorization:"Bearer "+K,"Content-Type":f.type||"image/jpeg"},body:f}).then(function(r){return r.ok?(bk==="inspo"?U+"/storage/v1/object/public/inspo/"+p:p):""}).catch(function(){return""})}
  return put(rc,ref+sx+"."+ext(rc),"proofs").then(function(rpath){
   if(!rpath)return{ok:false,error:"We couldn’t upload your receipt. Check your connection and try again."};
   return Promise.all([Promise.all(g0.map(function(f,i){return put(f,ref+sx+"-"+(i+1)+"."+ext(f))})),Promise.all(g1.map(function(f,i){return put(f,ref+sx+"-t"+(i+1)+"."+ext(f))}))]).then(function(r){
    var a=r[0].filter(Boolean),t=r[1].filter(Boolean),ln=[];
    if(a.length)ln.push((t.length?"Nail inspo: ":"Inspo: ")+a.join(" "));if(t.length)ln.push("Toe inspo: "+t.join(" "));
    var extra=ln.join("\n");
    return fetch(U+"/functions/v1/create-booking",{method:"POST",headers:{apikey:K,Authorization:"Bearer "+K,"Content-Type":"application/json"},
     body:JSON.stringify({ref:ref,name:$("name").value.trim(),email:$("email").value.trim(),phone:$("phone").value.trim(),services:namesB().join(", "),slot_date:d,slot_min:time,duration:dur(),total:cost(),paid:due(),plan:payMode,notes:note+(extra?(note?"\n":"")+extra:"")+(cl?"\nDiscount code: "+window.codeInfo.code+" (-"+money(cl.c)+")":""),method:"opay",proof_path:rpath})})
    .then(function(res){return res.json().catch(function(){return{}}).then(function(j){if(res.ok)return{ok:true};var er=(j&&j.error)||bad;if(!window.codeInfo)return{ok:false,error:er};return fetch(U+"/rest/v1/rpc/check_code",{method:"POST",headers:{apikey:K,Authorization:"Bearer "+K,"Content-Type":"application/json"},body:JSON.stringify({p_code:window.codeInfo.code})}).then(function(r){return r.json()}).then(function(c){return{ok:false,error:c&&c.ok?er:"That discount code is no longer available. Please remove it and try again."}}).catch(function(){return{ok:false,error:er}})})})})})
  .catch(function(){return{ok:false,error:bad}})}};
var FILES=["/js/site.js","/js/map.js","/js/motion.js","/js/nav.js","/js/qr.js"];
var code=Promise.all(FILES.map(function(f){return fetch(f).then(function(r){if(!r.ok)throw 0;return r.text()})}));
Promise.all([Promise.race([load,wait]),code]).then(function(a){var R=a[0],js=a[1];
 window.__R=R;
 js[0]=js[0].replace("/* ======================== */","/* ======================== */\n"+OVERRIDE);
 js.forEach(function(t,i){var e=document.createElement("script");e.textContent=t;document.body.appendChild(e);if(i===0&&R){var g=document.createElement("script");g.textContent="("+SEND.toString()+")()";document.body.appendChild(g)}})})
})();
