// ============ Votar list v6.8 - app.js - PWA + SETUP AUTO-FILL FIXED ============
function getBD(){
  let d = null;
  try{ if(typeof window!=='undefined' && window.BD_DATA) d = window.BD_DATA; }catch(e){}
  try{ if(!d && typeof BD_DATA!=='undefined' && BD_DATA) d = BD_DATA; }catch(e){}
  if(d && Object.keys(d).length) return d;
  return {
    "সিলেট":{
      "হবিগঞ্জ":{
        "মাধবপুর":["বাঘাসুরা","আদাঐর","আন্দিউড়া","বহরা","বুল্লা","ছাতিয়াইন","চৌমুহনী","ধর্মঘর","জগদীশপুর","শাহজাহানপুর","আমু"],
        "হবিগঞ্জ সদর":["হবিগঞ্জ সদর","লস্করপুর"],
        "বানিয়াচং":["বানিয়াচং","বড়ইউড়ি"],
        "চুনারুঘাট":["চুনারুঘাট","আহম্মদাবাদ"],
        "লাখাই":["লাখাই","বামৈ"],
        "নবীগঞ্জ":["নবীগঞ্জ","আউশকান্দি"],
        "বাহুবল":["বাহুবল","মিরপুর"],
        "আজমিরীগঞ্জ":["আজমিরীগঞ্জ","বদলপুর"]
      },
      "সিলেট":{"সিলেট সদর":["সিলেট সদর"],"গোলাপগঞ্জ":["গোলাপগঞ্জ"]},
      "মৌলভীবাজার":{"মৌলভীবাজার সদর":["মৌলভীবাজার সদর"],"শ্রীমঙ্গল":["শ্রীমঙ্গল"]},
      "সুনামগঞ্জ":{"সুনামগঞ্জ সদর":["সুনামগঞ্জ সদর"],"ছাতক":["ছাতক"]}
    },
    "ঢাকা":{"ঢাকা":{"ঢাকা সদর":["সুত্রাপুর"],"সাভার":["সাভার","আশুলিয়া"]},"গাজীপুর":{"গাজীপুর সদর":["গাজীপুর সদর"]}},
    "চট্টগ্রাম":{"চট্টগ্রাম":{"চট্টগ্রাম সদর":["কোতোয়ালি"]},"কুমিল্লা":{"কুমিল্লা সদর":["কুমিল্লা সদর"]}},
    "রাজশাহী":{"রাজশাহী":{"রাজশাহী সদর":["রাজশাহী সদর"]}},
    "খুলনা":{"খুলনা":{"খুলনা সদর":["খুলনা সদর"]}},
    "বরিশাল":{"বরিশাল":{"বরিশাল সদর":["বরিশাল সদর"]}},
    "রংপুর":{"রংপুর":{"রংপুর সদর":["রংপুর সদর"]}},
    "ময়মনসিংহ":{"ময়মনসিংহ":{"ময়মনসিংহ সদর":["ময়মনসিংহ সদর"]}}
  };
}
const EN2BN = {"Sylhet":"সিলেট","Dhaka":"ঢাকা","Chattogram":"চট্টগ্রাম","Chittagong":"চট্টগ্রাম","Rajshahi":"রাজশাহী","Khulna":"খুলনা","Barishal":"বরিশাল","Barisal":"বরিশাল","Rangpur":"রংপুর","Mymensingh":"ময়মনসিংহ","Habiganj":"হবিগঞ্জ","Madhabpur":"মাধবপুর","Baghasura":"বাঘাসুরা","Sylhet District":"সিলেট"};
function bdKey(obj, want){
  if(!obj) return null;
  if(obj[want]) return want;
  for(let k in obj){ if(EN2BN[k]===want) return k; if(k.toLowerCase()===String(want).toLowerCase()) return k; }
  return Object.keys(obj)[0]||null;
}
const WARDS={"০১নং ওয়ার্ড":["ফতেহপুর","রিয়াজনগর","তাজপুর","রাধাপুর","শাহজীবাজার (বাঘাসুরা অংশ)"],"০২নং ওয়ার্ড":["বাখরনগর","কাউড়া","দাসপাড়া","লক্ষীপুর","ধীতপুরা"],"০৩নং ওয়ার্ড":["রূপনগর","নোয়াগাঁও","কালিকাপুর","উজ্জলপুর","গংগানগর"],"০৪নং ওয়ার্ড":["মানিকপুর","সুন্দরপুর","রতনপুর","ভাটি-সুন্দরপুর","রামচন্দ্রপুর","হারুনপুর"],"০৫নং ওয়ার্ড":["হরিতলা","উজিরপুর","শিবপুর","শাহ্পুর","কালিনগর","জয়নগর"],"০৬নং ওয়ার্ড":["সাতপাড়িয়া","ভাটি-শিবজয়নগর","শিবজয়নগর"],"০৭নং ওয়ার্ড":["বাঘাসুরা (পূর্বাংশ)","সাবাশপুর"],"০৮নং ওয়ার্ড":["বাঘাসুরা (পশ্চিম অংশ)"],"০৯নং ওয়ার্ড":["পুরাইকলা"]};
function norm(s){
  s=String(s||'').trim().toLowerCase();
  s=s.replace(/\s+/g,' ');
  let bn={'০':'0','১':'1','২':'2','৩':'3','৪':'4','৫':'5','৬':'6','৭':'7','৮':'8','৯':'9'};
  s=s.split('').map(c=>bn[c]||c).join('');
  s=s.replace(/মিয়া/g,'মিয়া').replace(/মিঞা/g,'মিয়া').replace(/মিয়া/g,'মিয়া');
  s=s.replace(/য়/g,'য়').replace(/য/g,'য়').replace(/ড়/g,'র').replace(/ঢ়/g,'র');
  s=s.replace(/মোছাঃ/g,'').replace(/মোঃ/g,'').replace(/মো:/g,'').replace(/মুহাম্মদ/g,'').replace(/মোহাম্মদ/g,'').replace(/আব্দুল/g,'আবদুল');
  s=s.replace(/বেগম/g,'').replace(/খাতুন/g,'').replace(/আক্তার/g,'').replace(/আকতার/g,'');
  s=s.replace(/নং/g,'').replace(/নম্বর/g,'').replace(/ওয়ার্ড/g,'').replace(/ward/gi,'');
  s=s.replace(/[.,।\-_()]/g,' ').replace(/\s+/g,' ').trim();
  return s;
}
function normSearch(s){
  s=String(s||'').trim().toLowerCase().replace(/\s+/g,' ');
  let bn={'০':'0','১':'1','২':'2','৩':'3','৪':'4','৫':'5','৬':'6','৭':'7','৮':'8','৯':'9'};
  s=s.split('').map(c=>bn[c]||c).join('');
  s=s.replace(/মিয়া/g,'মিয়া').replace(/মিঞা/g,'মিয়া');
  s=s.replace(/য়/g,'য়');
  return s;
}
function isSameWard(a,b){ return norm(a)===norm(b) || norm(a).includes(norm(b)) || norm(b).includes(a); }
function isSameVillage(a,b){ if(!b||b==='all') return true; let na=norm(a), nb=norm(b); return na===nb || na.includes(nb) || nb.includes(na); }
let villageToWard={}; Object.keys(WARDS).forEach(w=>WARDS[w].forEach(v=>villageToWard[v]=w));
villageToWard["বাঘাসুরা"]="০৭নং ওয়ার্ড"; villageToWard["বাঘাসুরা পূর্ব"]="০৭নং ওয়ার্ড"; villageToWard["সাতপাড়িয়া"]="০৬নং ওয়ার্ড";
let defaultVoters=[[1042,"মোছাঃ ডলি বেগম","362492000481","মোঃ মাসুক মিয়া","হুসনাহারা বেগম","গৃহিণী","11/07/1994","বাঘাসুরা, মাধবপুর, হবিগঞ্জ","০৭নং ওয়ার্ড","বাঘাসুরা (পূর্বাংশ)"],[1043,"রাবেয়া খাতুন","362492000488","আব্দুল মালেক","বকুল বেগম","গৃহিণী","20/08/1992","বাঘাসুরা, মাধবপুর, হবিগঞ্জ","০৭নং ওয়ার্ড","বাঘাসুরা (পূর্বাংশ)"],[1049,"মোছাঃ সুমা আক্তার চৌঃ","362492000495","মোঃ মাসুক মিয়া চৌঃ","রাহেলা খাতুন","ছাত্র/ছাত্রী","10/07/1997","বাঘাসুরা, মাধবপুর, হবিগঞ্জ","০৭নং ওয়ার্ড","বাঘাসুরা (পূর্বাংশ)"],[1083,"মিনারা বেগম","362492000510","মোঃ হাসিম মিয়া","মোছাঃ সুফিয়া বেগম","গৃহিণী","05/07/1980","সাতপাড়িয়া, মাধবপুর, হবিগঞ্জ","০৬নং ওয়ার্ড","সাতপাড়িয়া"]];
let voters=JSON.parse(localStorage.getItem('baghasura_voters')||'null')||defaultVoters;
let tokenData=JSON.parse(localStorage.getItem('baghasura_token')||'{}');
let profile=JSON.parse(localStorage.getItem('baghasura_profile')||'null');
let filterSettings=JSON.parse(localStorage.getItem('baghasura_filter')||'null')||{ward:'all',village:'all'};
let centers=JSON.parse(localStorage.getItem('baghasura_centers')||'{}');
let userWards=JSON.parse(localStorage.getItem('baghasura_user_wards')||'null')||WARDS;
let tokenSettings=JSON.parse(localStorage.getItem('baghasura_token_settings')||'null')||{title:'বাঘাসুরা ইউনিয়ন - মেম্বার পদপ্রার্থী',memberName:'সাবিত হাফিজ্জী - মেম্বার',slogan:'ভোট দিন - উন্নয়নের পক্ষে',note:'এই টোকেনটা ভোটের দিন সাথে আনবেন',phone:'',pic:'',symbolPic:'',symbolName:'তালা মার্কা'};
let filter='all', current=null, currentIdx=-1;
let myArea=JSON.parse(localStorage.getItem('baghasura_area')||'null')||{div:'সিলেট',dist:'হবিগঞ্জ',upa:'মাধবপুর',uni:'বাঘাসুরা'};
let searchTimer=null, lastPct=-1;
function tokenKey(v){ let id=String(v[2]||'').trim(); if(id) return 'V'+id; return 'S'+v[0]+'|'+v[1]; }
let lastTokenAt={};
function showToast(msg){ let t=document.getElementById('toast'); if(!t) return; t.innerText=msg; t.classList.add('show'); setTimeout(()=>t.classList.remove('show'),2200); }
function saveToken(){localStorage.setItem('baghasura_token',JSON.stringify(tokenData));}
function getFilteredVoters(){ return voters.filter(v=>{ if(filterSettings.ward!=='all' && !isSameWard(v[8], filterSettings.ward)) return false; if(filterSettings.village!=='all' && !isSameVillage(v[9], filterSettings.village)) return false; return true; }); }
function getCenterByWard(ward){
  if(!ward) return null;
  if(centers[ward]) return centers[ward];
  let nw=norm(ward);
  for(let k in centers){ if(norm(k)===nw) return centers[k]; }
  return null;
}
function getCenterText(ward){ let c=getCenterByWard(ward); if(!c) return ''; return `🏫 ${c.name}${c.room?' • '+c.room:''}`; }
function guessWardVillage(addr){ addr=addr||""; for(let v in villageToWard){ if(addr.includes(v)) return {ward:villageToWard[v], village:v}; } for(let w in userWards){ for(let vv of userWards[w]){ if(addr.includes(vv)) return {ward:w, village:vv}; } } if(addr.includes("বাঘাসুরা")) return {ward:"০৭নং ওয়ার্ড", village:"বাঘাসুরা (পূর্বাংশ)"}; return {ward:Object.keys(userWards)[0]||"০৭নং ওয়ার্ড", village:(userWards[Object.keys(userWards)[0]]||[])[0]||"বাঘাসুরা (পূর্বাংশ)"}; }
function toEn(s){ let m={'০':'0','১':'1','২':'2','৩':'3','৪':'4','৫':'5','৬':'6','৭':'7','৮':'8','৯':'9'}; return String(s||'').split('').map(c=>m[c]||c).join(''); }
function formatWard(w){ let s=String(w||'').trim(); if(!s) return '—'; if(s.includes('ওয়ার্ড')) return s; let bn={'0':'০','1':'১','2':'২','3':'৩','4':'৪','5':'৫','6':'৬','7':'৭','8':'৮','9':'৯'}; let d=s.replace(/\D/g,'').split('').map(c=>bn[c]||c).join(''); if(d.length==1) d='০'+d; return d+'নং ওয়ার্ড'; }
function updateStats(animate){
  let fv=getFilteredVoters();
  let done=fv.filter(v=>tokenData[tokenKey(v)]?.done).length;
  let total=fv.length, left=total-done;
  let doneEl=document.getElementById('doneCount'), leftEl=document.getElementById('leftCount'), totalEl=document.getElementById('total');
  if(doneEl && doneEl.innerText!=String(done)){ doneEl.innerText=done; doneEl.classList.remove('bump'); void doneEl.offsetWidth; doneEl.classList.add('bump'); }
  if(leftEl) leftEl.innerText=left;
  if(totalEl) totalEl.innerText=total;
  let pct=total?Math.round(done/total*100):0;
  let fill=document.getElementById('progressFill');
  if(fill && lastPct!==pct){
    requestAnimationFrame(()=>{ fill.style.width=pct+'%'; });
    if(animate && pct>lastPct){ fill.classList.remove('grow'); void fill.offsetWidth; fill.classList.add('grow'); }
    lastPct=pct;
  }
  let pt=document.getElementById('progressText'); if(pt) pt.innerText=pct+'% সম্পন্ন • '+done+' জন দিছি • এই ফিল্টারে মোট '+total+' জন';
}
function setFilter(f,btn){filter=f;document.querySelectorAll('.chips button').forEach(b=>b.classList.remove('active'));if(btn)btn.classList.add('active');doSearch();}
function onSearchInput(){ clearTimeout(searchTimer); searchTimer=setTimeout(doSearch,150); }
function doSearch(){
  let qEl=document.getElementById('q'); let qRaw=qEl?qEl.value.trim():''; let listEl=document.getElementById('list'); if(!listEl) return;
  let qWords=normSearch(qRaw).split(' ').filter(w=>w.length>0);
  let list=getFilteredVoters().filter(v=>{
    let done=tokenData[tokenKey(v)]?.done;
    if(filter=='done' && !done) return false;
    if(filter=='pending' && done) return false;
    if(!qWords.length) return true;
    let hay=normSearch(v[1]+' '+v[3]+' '+v[4]+' '+v[2]+' '+v[9]+' '+v[8]);
    return qWords.every(w=> hay.includes(w));
  });
  listEl.innerHTML=list.slice(0,50).map(v=>{
    let idx=voters.indexOf(v);
    let done=tokenData[tokenKey(v)]?.done; let cTxt=getCenterText(v[8]);
    return `<div class="card ${done?'done':'pending'}" data-idx="${idx}"><div class="avatar">${done?'✅':'👤'}</div><div onclick="openPop(${idx})" style="flex:1;cursor:pointer"><b>${v[1]}</b><br><small>ক্রমিক: ${v[0]} • ভোটার: ${v[2]}<br>পিতা: ${v[3]} • মাতা: ${v[4]}</small><br><span class="tag">${v[8]} • ${v[9]}</span>${cTxt?`<br><span class="centerTag">${cTxt}</span>`:''}<br><span class="statusPill ${done?'done':'pending'}" data-pill="${idx}">${done?'✅ টোকেন দিছি • '+tokenData[tokenKey(v)].date:'⏳ টোকেন বাকি'}</span></div><button class="tokenBtn ${done?'done':'pending'}" data-tokenbtn="${idx}" onclick="quickToken(${idx},event)">${done?'✅ দিছি':'টোকেন দাও'}</button></div>`;
  }).join('')||'<p style="text-align:center;color:#94a3b8;padding:20px">এই ফিল্টারে কাউরে পাই নাই</p>';
  updateStats(false);
}
function quickToken(idx,e){
  if(e) e.stopPropagation();
  let nowMs=Date.now();
  if(lastTokenAt[idx] && nowMs-lastTokenAt[idx] < 400) return;
  lastTokenAt[idx]=nowMs;
  let v=voters[idx]; if(!v) return;
  let key=tokenKey(v);
  let btn=document.querySelector(`[data-tokenbtn="${idx}"]`);
  let card=document.querySelector(`.card[data-idx="${idx}"]`);
  let pill=document.querySelector(`[data-pill="${idx}"]`);
  let now=new Date().toLocaleDateString('bn-BD');
  let isDone=!!tokenData[key]?.done;
  if(isDone){ delete tokenData[key]; } else { tokenData[key]={done:true,date:now}; }
  saveToken();
  if(btn){ btn.className='tokenBtn '+(isDone?'pending':'done')+' justDone'; btn.innerText=isDone?'টোকেন দাও':'✅ দিছি'; setTimeout(()=>btn.classList.remove('justDone'),500); }
  if(card){ card.classList.toggle('done',!isDone); card.classList.toggle('pending',isDone); let av=card.querySelector('.avatar'); if(av) av.innerText=!isDone?'✅':'👤'; }
  if(pill){ pill.className='statusPill '+(!isDone?'done':'pending'); pill.innerText=!isDone?('✅ টোকেন দিছি • '+now):'⏳ টোকেন বাকি'; }
  updateStats(true);
  if(filter!=='all'){ setTimeout(doSearch,350); }
  if(currentIdx===idx){ openPop(idx); }
}
function voucherHTML(v, editable){ let t=tokenSettings, pic=t.pic||profile?.pic||''; let click=(f)=> editable ? `onclick="editField('${f}',event)" class="editable"` : ''; let photoClick= editable ? `onclick="document.getElementById('candPicInput').click();event.stopPropagation()"` : ''; let symClick= editable ? `onclick="document.getElementById('symbolPicInput').click();event.stopPropagation()"` : ''; let symHTML = t.symbolPic ? `<img src="${t.symbolPic}">` : `<span style="font-size:42px">🔒</span>`; let c=getCenterByWard(v[8]); return `<div class="voucher"><div class="v-top" style="background:linear-gradient(135deg,#059669,#064e3b);padding:16px 14px 10px;text-align:center"><div ${click('title')} style="background:#fff;color:#064e3b;display:inline-block;padding:2px 10px;border-radius:99px;font-weight:700;font-size:13px">── ${t.title} ──</div><div><span class="v-token-glow" style="background:#064e3b;border:3px solid #facc15;border-radius:999px;color:#fff;font-size:36px;font-weight:800;padding:4px 18px;margin:8px 0;display:inline-block">টোকেন: <span style="color:#facc15;font-size:42px">${v[0]}</span></span></div><div ${click('memberName')} style="color:#fff;font-weight:700;font-size:19px">── ${t.memberName} ──</div></div><div style="display:flex;gap:10px;padding:10px 12px;background:#ecfdf5;align-items:center"><div class="v-photo" style="border:3px solid #facc15" ${photoClick}>${pic?`<img src="${pic}">`:'📷<br><small style="font-size:11px">ছবি দাও</small>'}</div><div style="flex:1;text-align:center"><div class="v-circle" style="border:3px solid #facc15" ${symClick}>${symHTML}</div><div ${click('symbolName')} style="background:#064e3b;color:#fff;padding:3px 10px;border-radius:999px;font-weight:700;margin-top:6px;display:inline-block">${t.symbolName}</div><div ${click('slogan')} style="font-weight:700;margin-top:6px">${t.slogan}</div></div></div><div ${click('note')} style="background:#064e3b;color:#fff;border-radius:999px;padding:6px;text-align:center;font-weight:700;margin:0 12px 10px">${t.note}</div><div style="border-top:3px dashed #111;height:10px;background:#fff"></div><div style="padding:10px 14px;background:#fff"><div style="background:#064e3b;color:#fff;border-radius:999px;padding:5px;text-align:center;font-weight:800;font-size:18px;margin-bottom:8px">ভোটার স্লিপ</div><div style="display:flex;margin-bottom:5px"><div style="background:#166534;color:#fff;padding:5px 9px;border-radius:999px 0 0 999px;font-weight:700;min-width:88px;text-align:center">👤 নাম:</div><div style="flex:1;border:1.5px solid #ddd;border-left:none;padding:5px 9px;border-radius:0 999px 999px 0;font-weight:700">${v[1]}</div></div><div style="display:flex;margin-bottom:5px"><div style="background:#166534;color:#fff;padding:5px 9px;border-radius:999px 0 0 999px;font-weight:700;min-width:88px;text-align:center">🎫 টোকেন:</div><div style="flex:1;border:1.5px solid #ddd;border-left:none;padding:5px 9px;border-radius:0 999px 999px 0;font-weight:700">${v[0]}</div></div><div style="display:flex;margin-bottom:5px"><div style="background:#166534;color:#fff;padding:5px 9px;border-radius:999px 0 0 999px;font-weight:700;min-width:88px;text-align:center">🪪 ভোটার:</div><div style="flex:1;border:1.5px solid #ddd;border-left:none;padding:5px 9px;border-radius:0 999px 999px 0;font-weight:700">${v[2]}</div></div><div style="display:flex;margin-bottom:5px"><div style="background:#166534;color:#fff;padding:5px 9px;border-radius:999px 0 0 999px;font-weight:700;min-width:88px;text-align:center">👨 পিতা:</div><div style="flex:1;border:1.5px solid #ddd;border-left:none;padding:5px 9px;border-radius:0 999px 999px 0;font-weight:700">${v[3]}</div></div><div style="display:flex;margin-bottom:5px"><div style="background:#166534;color:#fff;padding:5px 9px;border-radius:999px 0 0 999px;font-weight:700;min-width:88px;text-align:center">👩 মাতা:</div><div style="flex:1;border:1.5px solid #ddd;border-left:none;padding:5px 9px;border-radius:0 999px 999px 0;font-weight:700">${v[4]}</div></div><div style="display:flex;margin-bottom:5px"><div style="background:#166534;color:#fff;padding:5px 9px;border-radius:999px 0 0 999px;font-weight:700;min-width:88px;text-align:center">📍 ওয়ার্ড:</div><div style="flex:1;border:1.5px solid #ddd;border-left:none;padding:5px 9px;border-radius:0 999px 999px 0;font-weight:700">${v[8]}</div></div><div style="display:flex;margin-bottom:5px"><div style="background:#166534;color:#fff;padding:5px 9px;border-radius:999px 0 0 999px;font-weight:700;min-width:88px;text-align:center">🏠 গ্রাম:</div><div style="flex:1;border:1.5px solid #ddd;border-left:none;padding:5px 9px;border-radius:0 999px 999px 0;font-weight:700">${v[9]}</div></div>${c?`<div style="display:flex;margin-bottom:5px"><div style="background:#1e40af;color:#fff;padding:5px 9px;border-radius:999px 0 0 999px;font-weight:700;min-width:88px;text-align:center">🏫 কেন্দ্র:</div><div style="flex:1;border:1.5px solid #ddd;border-left:none;padding:5px 9px;border-radius:0 999px 999px 0;font-weight:700">${c.name}${c.room?' • '+c.room:''}</div></div>`:''}<div ${click('phone')} style="background:#064e3b;color:#fff;border-radius:999px;padding:8px;text-align:center;font-weight:800;margin-top:8px">📞 ${t.phone||'মোবাইল নম্বর দিতে ক্লিক করো'}</div></div></div>`; }
function editField(field, e){ if(e) e.stopPropagation(); let val=prompt('✏️ এডিট করো:', tokenSettings[field]||''); if(val===null) return; tokenSettings[field]=val; localStorage.setItem('baghasura_token_settings',JSON.stringify(tokenSettings)); refreshTokenPreview(); }
function refreshTokenPreview(){ let demo=[1042,"মোছাঃ ডলি বেগম","362492000481","মোঃ মাসুক মিয়া","হুসনাহারা বেগম","","","বাঘাসুরা","০৭নং ওয়ার্ড","বাঘাসুরা (পূর্বাংশ)"]; let el=document.getElementById('tokenPreview'); if(el) el.innerHTML=voucherHTML(demo,true); }
function uploadCandPic(e){ let f=e.target.files[0]; if(!f) return; let r=new FileReader(); r.onload=function(){ tokenSettings.pic=r.result; localStorage.setItem('baghasura_token_settings',JSON.stringify(tokenSettings)); refreshTokenPreview(); }; r.readAsDataURL(f); }
function uploadSymbolPic(e){ let f=e.target.files[0]; if(!f) return; let r=new FileReader(); r.onload=function(){ tokenSettings.symbolPic=r.result; localStorage.setItem('baghasura_token_settings',JSON.stringify(tokenSettings)); refreshTokenPreview(); showToast('✅ প্রতীক PNG বসছে!'); }; r.readAsDataURL(f); }
function openPop(i){
  currentIdx=i; current=voters[i]; let v=current; if(!v) return;
  let done=tokenData[tokenKey(v)]?.done;
  let el=(id)=>document.getElementById(id);
  let cc=getCenterByWard(v[8]);
  if(el('headerTokenNumber')) el('headerTokenNumber').innerText=v[0];
  if(el('voterNameDisplay')) el('voterNameDisplay').innerText=v[1];
  if(el('voterNoDisplay')) el('voterNoDisplay').innerText=toEn(v[2]);
  if(el('fatherNameDisplay')) el('fatherNameDisplay').innerText=v[3];
  if(el('motherNameDisplay')) el('motherNameDisplay').innerText=v[4];
  if(el('professionDisplay')) el('professionDisplay').innerText=getProfession(v);
  if(el('dobDisplay')) el('dobDisplay').innerText=v[6]||'—';
  if(el('unionDisplay')) el('unionDisplay').innerText=myArea.uni+' ইউনিয়ন';
  if(el('wardVillageDisplay')){ el('wardVillageDisplay').innerText=formatWard(v[8])+' • '+v[9]; el('wardVillageDisplay').title=formatWard(v[8])+' • '+v[9]; }
  if(el('voterAreaDisplay')) el('voterAreaDisplay').innerText=v[9]+' • '+formatWard(v[8])+' • '+v[7];
  if(el('statusText')) el('statusText').innerText=done?('টোকেন দিছি • '+tokenData[tokenKey(v)].date):'টোকেন দেওয়া হয় নাই';
  if(el('statusBadgeTag')){ el('statusBadgeTag').innerText=done?'সক্রিয়':'বাকি'; el('statusBadgeTag').className='text-[10px] font-semibold px-2 py-0.5 rounded-full '+(done?'bg-emerald-600 text-white':'bg-rose-600 text-white'); }
  if(el('statusBanner')){ el('statusBanner').className='flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs font-bold '+(done?'bg-emerald-50/90 border border-emerald-200/80 text-emerald-800':'bg-rose-50/90 border border-rose-200/80 text-rose-800'); }
  if(el('centerText')) el('centerText').innerText=cc?cc.name+(cc.room?' • '+cc.room:''):'এই ওয়ার্ডের কেন্দ্র এখনো সেট করা নাই';
  if(el('centerBadge')) el('centerBadge').innerText=cc?cc.name:'সেট করা নাই';
  if(el('toggleStatusBtn')){ el('toggleStatusBtn').innerText=done?'❌ টোকেন দেওয়া হয় নাই':'✅ টোকেন দিছি - টিক দাও'; el('toggleStatusBtn').className='py-2.5 rounded-xl font-bold text-xs '+(done?'bg-rose-50 text-rose-700 border':'bg-emerald-600 text-white'); }
  if(el('popTokenBig')) el('popTokenBig').innerHTML=`<div style="font-size:13px;font-weight:700">🎫 ${tokenSettings.title}</div><div style="font-size:38px;font-weight:800">টোকেন: ${v[0]}</div>`;
  if(el('popName')) el('popName').innerText=v[1];
  if(el('popArea')) el('popArea').innerText=`${v[9]} • ${v[8]} • ${v[7]}`;
  if(el('popCenter')) el('popCenter').innerText=getCenterText(v[8])||'🏫 এই ওয়ার্ডের কেন্দ্র এখনো সেট করা হয় নাই';
  if(el('popStatus')){ el('popStatus').innerText=done?'✅ টোকেন দিছি • '+tokenData[tokenKey(v)].date:'⏳ টোকেন এখনো দেওয়া হয় নাই'; el('popStatus').style.background=done?'#dcfce7':'#fef3c7'; el('popStatus').style.color=done?'#166534':'#92400e'; }
  if(el('popRows')) el('popRows').innerHTML=`<div class="row"><span>টোকেন নং</span><span>${v[0]}</span></div><div class="row"><span>নাম</span><span>${v[1]}</span></div><div class="row"><span>ভোটার নং</span><span>${v[2]}</span></div><div class="row"><span>পিতার নাম</span><span>${v[3]}</span></div><div class="row"><span>মাতার নাম</span><span>${v[4]}</span></div><div class="row"><span>পেশা</span><span>${v[5]}</span></div><div class="row"><span>জন্ম তারিখ</span><span>${v[6]}</span></div><div class="row"><span>ইউনিয়ন</span><span>${myArea.uni} ইউনিয়ন</span></div><div class="row"><span>ওয়ার্ড</span><span>${v[8]}</span></div><div class="row"><span>গ্রাম</span><span>${v[9]}</span></div>`;
  if(el('tokenToggle')) el('tokenToggle').innerText=done?'❌ টোকেন দেওয়া হয় নাই':'✅ টোকেন দিছি - টিক দাও';
  let sc=el('scissorsWrapper'), tr=el('cutTrail');
  if(sc && tr){ sc.classList.remove('scissors-cutting'); tr.classList.remove('cut-trail-active'); void sc.offsetWidth; if(done){ sc.classList.add('scissors-cutting'); tr.classList.add('cut-trail-active'); } else { sc.style.left='0%'; tr.style.width='0%'; } }
  if(el('modal')) el('modal').classList.add('open');
  if(window.lucide) try{ lucide.createIcons(); }catch(e){}
}
function copyVoterId(){
  let txt=document.getElementById('voterNoDisplay')?.innerText||'';
  if(!txt) return;
  if(navigator.clipboard) navigator.clipboard.writeText(txt).then(()=>showToast('ভোটার নম্বর কপি হয়েছে')).catch(()=>showToast(txt));
  else showToast(txt);
}
function closePop(){let m=document.getElementById('modal'); if(m) m.classList.remove('open');}
function toggleToken(){ if(currentIdx<0) return; quickToken(currentIdx,{stopPropagation:()=>{}}); }
function getText(v){ let cc=getCenterByWard(v[8]); return `🎫 *টোকেন: ${v[0]}*\n━━━━━━━━━━━━━━\n${tokenSettings.title}\n${tokenSettings.memberName}\n${tokenSettings.slogan}\n\n👤 নাম: ${v[1]}\n🎫 টোকেন নং: ${v[0]}\n🪪 ভোটার নং: ${v[2]}\n👨 পিতা: ${v[3]}\n👩 মাতা: ${v[4]}\n📍 ${v[8]} • ${v[9]}\n🏫 কেন্দ্র: ${cc?cc.name:''}\n\n${tokenSettings.note}\n📞 ${tokenSettings.phone||profile?.phone||''}`; }
function printSlip(){ if(!current) return; let p=document.getElementById('printArea'); if(!p) return; p.innerHTML=`<div style="padding:10px;background:#fff">${voucherHTML(current,false)}</div>`; p.style.display='block'; window.print(); setTimeout(()=>{p.style.display='none';},600); }
function printOne(){ if(!current) return; let v=current; let cc=getCenterByWard(v[8]); let p=document.getElementById('printArea'); if(!p) return; p.innerHTML=`<div style="border:2px solid #059669;padding:18px;max-width:500px;margin:auto"><div style="background:#f59e0b;color:#fff;padding:14px;text-align:center;border-radius:10px"><div>🎫 টোকেন</div><div style="font-size:48px;font-weight:900">টোকেন: ${v[0]}</div><div>${tokenSettings.memberName}</div></div><p><b>নাম:</b> ${v[1]}</p><p><b>ভোটার নং:</b> ${v[2]}</p><p><b>পিতা:</b> ${v[3]}</p><p><b>মাতা:</b> ${v[4]}</p><p><b>ওয়ার্ড:</b> ${v[8]} • <b>গ্রাম:</b> ${v[9]}</p><p><b>কেন্দ্র:</b> ${cc?cc.name:''}</p><p><b>টোকেন:</b> ${tokenData[tokenKey(v)]?.done?'✅ দিছি':'⏳ বাকি'}</p></div>`; p.style.display='block'; window.print(); setTimeout(()=>{p.style.display='none';},600); }
function shareOne(){ if(!current) return; window.open('https://wa.me/?text='+encodeURIComponent(getText(current)),'_blank'); }
function familyKey(v){ return norm(v[3])+'|'+norm(v[4])+'|'+norm(v[7])+'|'+norm(v[9]); }
function showFamily(){ if(!current) return; let v=current; let family=voters.filter(x=> familyKey(x)===familyKey(v)); closePop(); renderFamilyList(family, v); }
function renderFamilyList(family, v){
  let listEl=document.getElementById('list'); if(!listEl) return;
  listEl.innerHTML=`<div class="familyHead">👨‍👩‍👧 ${family[0]?.[1]||v[1]} এর পরিবার<br><span style="font-weight:400;font-size:13px">বাবা: ${v[3]} + মা: ${v[4]}<br>🏠 ${v[7]} • ${family.length} জন</span></div>`+family.map(f=>{ let idx=voters.indexOf(f); let done=tokenData[tokenKey(f)]?.done; return `<div class="card ${done?'done':'pending'}" data-idx="${idx}"><div class="avatar">${done?'✅':'👤'}</div><div onclick="openPop(${idx})" style="flex:1;cursor:pointer"><b>${f[1]}</b><br><small>টোকেন: ${f[0]} • ${f[8]} • ${f[9]}<br>মা: ${f[4]}</small></div><button class="tokenBtn ${done?'done':'pending'}" data-tokenbtn="${idx}" onclick="quickToken(${idx},event)">${done?'✅ দিছি':'টোকেন দাও'}</button></div>`; }).join('')+`<div style="text-align:center;margin-top:12px"><button onclick="doSearch();document.getElementById('q').value='';" style="padding:12px 18px;border-radius:14px;border:1px solid #059669;background:#fff;color:#059669;font-weight:700">⬅️ লিস্টে ফিরে যাও</button></div>`;
}
function toggleProfileForm(open){ let pf=document.getElementById('profileForm'); let wb=document.getElementById('profileEditBtnWrap'); if(pf) pf.style.display=open?'block':'none'; if(wb) wb.style.display=open?'none':'block'; if(!profile){ if(pf) pf.style.display='block'; if(wb) wb.style.display='none'; } }
function toggleArea(open){ let ac=document.getElementById('areaClosed'); let ao=document.getElementById('areaOpen'); if(ac) ac.style.display=open?'none':'flex'; if(ao) ao.style.display=open?'block':'none'; if(open) buildWardSelect(); }
function toggleWardVillage(open){ let a=document.getElementById('wardVillageClosed'); let b=document.getElementById('wardVillageOpen'); if(a) a.style.display=open?'none':'flex'; if(b) b.style.display=open?'block':'none'; if(open) renderWardVillageList(); else updateWardVillageClosedText(); }
function updateWardVillageClosedText(){ let el=document.getElementById('wardVillageClosedSub'); if(!el) return; let totalWard=Object.keys(userWards).length; let totalVillage=Object.values(userWards).reduce((a,b)=>a+b.length,0); el.innerText=`${totalWard} টা ওয়ার্ড • ${totalVillage} টা গ্রাম সেট করা আছে`; }
function saveWardVillage(){ saveUserWards(); buildWardSelect(); toggleWardVillage(false); showToast('✅ ওয়ার্ড ও গ্রাম সেভ হইছে!'); }
function toggleCenterEditor(open){ let a=document.getElementById('centerClosed'); let b=document.getElementById('centerOpen'); if(a) a.style.display=open?'none':'flex'; if(b) b.style.display=open?'block':'none'; if(open){ renderCenters(); let cw=document.getElementById('centerWard'); if(cw){ cw.innerHTML=Object.keys(userWards).map(w=>`<option>${w}</option>`).join(''); onCenterWardChange(); } } else updateCenterClosedText(); }
function updateCenterClosedText(){ let keys=Object.keys(centers); let el=document.getElementById('centerClosedSub'); if(!el) return; if(!keys.length) el.innerText='এখনো কোনো কেন্দ্র সেট করা হয় নাই'; else el.innerText=keys.length+' টা ওয়ার্ডের কেন্দ্র সেট করা আছে'; }
function updateAreaLabel(){ let w=filterSettings.ward, v=filterSettings.village; let a=document.getElementById('areaCurrent'); let b=document.getElementById('areaCurrentSub'); if(!a||!b) return; if(w==='all'){ a.innerText='🌍 পুরা ইউনিয়ন'; b.innerText='সব ওয়ার্ড • সব গ্রাম দেখতেছো'; } else { a.innerText=`📍 ${w} • ${v==='all'?'সব গ্রাম':v}`; b.innerText=getFilteredVoters().length+' জন ভোটার এই এলাকায়'; } }
function toggleTokenEditor(open){ let a=document.getElementById('tokenClosed'); let b=document.getElementById('tokenOpen'); if(a) a.style.display=open?'none':'flex'; if(b) b.style.display=open?'block':'none'; if(open) refreshTokenPreview(); }
function buildWardSelect(){ let sel=document.getElementById('setWard'); if(!sel) return; sel.innerHTML='<option value="all">🌍 সব ওয়ার্ড - পুরা ইউনিয়ন</option>'+Object.keys(userWards).map(w=>`<option value="${w}" ${filterSettings.ward===w?'selected':''}>${w}</option>`).join(''); onWardChange(); }
function onWardChange(){ let wardEl=document.getElementById('setWard'); if(!wardEl) return; let ward=wardEl.value; let vsel=document.getElementById('setVillage'); if(!vsel) return; if(ward==='all'){ vsel.innerHTML='<option value="all">সব গ্রাম</option>'; } else { vsel.innerHTML='<option value="all">সব গ্রাম - এই ওয়ার্ডের সব গ্রাম</option>'+(userWards[ward]||[]).map(v=>`<option value="${v}" ${filterSettings.village===v?'selected':''}>${v}</option>`).join(''); } updateFilterPreview(); }
function updateFilterPreview(){ let w=document.getElementById('setWard'); let v=document.getElementById('setVillage'); let p=document.getElementById('filterPreview'); if(!w||!v||!p) return; p.innerText=w.value==='all'?'প্রিভিউ: পুরা ইউনিয়ন দেখাইবো':`প্রিভিউ: ${w.value} • ${v.value==='all'?'সব গ্রাম':v.value}`; }
function saveFilter(){ let ward=document.getElementById('setWard').value; let village=document.getElementById('setVillage').value; filterSettings={ward,village}; localStorage.setItem('baghasura_filter',JSON.stringify(filterSettings)); doSearch(); updateAreaLabel(); toggleArea(false); showToast('✅ ফিল্টার সেভ হইছে'); }
function clearFilter(){ filterSettings={ward:'all',village:'all'}; localStorage.setItem('baghasura_filter',JSON.stringify(filterSettings)); buildWardSelect(); doSearch(); updateAreaLabel(); toggleArea(false); showToast('🌍 পুরা ইউনিয়ন দেখাইতেছি'); }
function saveTokenSettings(){ localStorage.setItem('baghasura_token_settings',JSON.stringify(tokenSettings)); toggleTokenEditor(false); showToast('💾 টোকেন ডিজাইন সেভ হইছে!'); }
function saveUserWards(){ localStorage.setItem('baghasura_user_wards', JSON.stringify(userWards)); }
function addWard(){ let name=document.getElementById('newWardName').value.trim(); if(!name){ showToast('ওয়ার্ডের নাম লিখো'); return; } if(userWards[name]){ showToast('এই ওয়ার্ড আগেই আছে'); return; } userWards[name]=[]; saveUserWards(); document.getElementById('newWardName').value=''; renderWardVillageList(); buildWardSelect(); showToast('✅ '+name+' যোগ হইছে!'); }
function addVillage(){ let ward=document.getElementById('villageWardSelect').value; let village=document.getElementById('newVillageName').value.trim(); if(!ward){ showToast('আগে ওয়ার্ড বাছো'); return; } if(!village){ showToast('গ্রামের নাম লিখো'); return; } if((userWards[ward]||[]).includes(village)){ showToast('এই গ্রাম আগেই আছে'); return; } userWards[ward].push(village); saveUserWards(); document.getElementById('newVillageName').value=''; renderWardVillageList(); buildWardSelect(); showToast('✅ '+ward+' এ '+village+' যোগ হইছে!'); }
function deleteVillage(ward, village){ userWards[ward]=userWards[ward].filter(v=>v!==village); saveUserWards(); renderWardVillageList(); buildWardSelect(); }
function deleteWard(ward){ if(!confirm(ward+' + এর সব গ্রাম ডিলিট করবা?')) return; delete userWards[ward]; saveUserWards(); renderWardVillageList(); buildWardSelect(); }
function renderWardVillageList(){ let sel=document.getElementById('villageWardSelect'); if(sel) sel.innerHTML=Object.keys(userWards).map(w=>`<option>${w}</option>`).join(''); let box=document.getElementById('wardVillageList'); if(!box) return; box.innerHTML=Object.keys(userWards).map(w=>`<div style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:10px;margin-top:8px"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:13px">${w} • ${userWards[w].length} টা গ্রাম</b><button onclick="deleteWard('${w}')" style="background:#fee2e2;color:#dc2626;border:none;padding:6px 10px;border-radius:8px;font-size:12px">🗑️ ওয়ার্ড ডিলিট</button></div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${userWards[w].map(v=>`<span style="background:#fdf2f8;border:1px solid #fbcfe8;padding:5px 8px;border-radius:999px;font-size:12px">${v} <b onclick="deleteVillage('${w}','${v}')" style="cursor:pointer;color:#dc2626">✕</b></span>`).join('') || '<small style="color:#94a3b8">এখনো গ্রাম যোগ করা হয় নাই</small>'}</div></div>`).join(''); updateWardVillageClosedText(); }
function onCenterWardChange(){
  let ward=document.getElementById('centerWard')?.value;
  let c=ward?getCenterByWard(ward):null;
  let n=document.getElementById('centerName'), r=document.getElementById('centerRoom'), a=document.getElementById('centerAddress');
  if(n) n.value=c?c.name:'';
  if(r) r.value=c?(c.room||''):'';
  if(a) a.value=c?(c.addr||''):'';
}
function saveCenter(){ let ward=document.getElementById('centerWard').value; let name=document.getElementById('centerName').value.trim(); let room=document.getElementById('centerRoom').value.trim(); let addr=document.getElementById('centerAddress').value.trim(); if(!name){ showToast('কেন্দ্রের নাম লিখো'); return; } centers[ward]={name,room,addr}; localStorage.setItem('baghasura_centers',JSON.stringify(centers)); document.getElementById('centerName').value=''; document.getElementById('centerRoom').value=''; document.getElementById('centerAddress').value=''; renderCenters(); doSearch(); toggleCenterEditor(false); showToast('✅ '+ward+' এর কেন্দ্র সেভ হইছে!'); }
function renderCenters(){ let box=document.getElementById('centerList'); if(!box) return; let keys=Object.keys(centers); if(!keys.length){ box.innerHTML='<p style="font-size:12px;color:#64748b;text-align:center">এখনো কোনো কেন্দ্র সেট করা হয় নাই।</p>'; } else { box.innerHTML=keys.map(w=>`<div class="centerItem"><div style="width:38px;height:38px;border-radius:12px;background:#dbeafe;display:flex;align-items:center;justify-content:center;font-size:18px">🏫</div><div style="flex:1"><b style="font-size:13px">${w}</b><br><small style="color:#334155">${centers[w].name}</small><br><small style="color:#64748b">${centers[w].room||''} ${centers[w].addr||''}</small></div><button onclick="editCenter('${w}')" style="background:#0f172a;color:#fff;border:none;padding:7px 10px;border-radius:9px;font-size:12px;cursor:pointer">✏️</button><button onclick="deleteCenter('${w}')" style="background:#fee2e2;color:#dc2626;border:none;padding:7px 10px;border-radius:9px;font-size:12px;cursor:pointer">🗑️</button></div>`).join(''); } updateCenterClosedText(); }
function editCenter(ward){ let a=document.getElementById('centerWard'); if(a) a.value=ward; onCenterWardChange(); }
function deleteCenter(ward){ if(!confirm(ward+' এর কেন্দ্র ডিলিট করবা?')) return; delete centers[ward]; localStorage.setItem('baghasura_centers',JSON.stringify(centers)); renderCenters(); doSearch(); showToast('🗑️ কেন্দ্র ডিলিট হইছে'); }
let setupFirstLoad = true;
function fillSetup(){
  let DATA=getBD();
  let divSel=document.getElementById('setupDiv'); if(!divSel) return;
  setupFirstLoad = true;
  let divs=Object.keys(DATA);
  divSel.innerHTML = '<option value="">— বিভাগ বাছো —</option>' + divs.map(k=>`<option value="${k}" ${ (myArea.div===k || EN2BN[k]===myArea.div)?'selected':''}>${EN2BN[k]||k}</option>`).join('');
  if(!divSel.value) divSel.value = "";
  onSetupDiv(true);
  setupFirstLoad = false;
}
function onSetupDiv(isFirst){
  let DATA=getBD();
  let divKey=document.getElementById('setupDiv').value;
  let distSel=document.getElementById('setupDist'); if(!distSel) return;
  if(!divKey){
    distSel.innerHTML='<option value="">— আগে বিভাগ বাছো —</option>';
    document.getElementById('setupUpa').innerHTML='<option value="">— আগে জেলা বাছো —</option>';
    document.getElementById('setupUni').innerHTML='<option value="">— আগে উপজেলা বাছো —</option>';
    return;
  }
  let dists=Object.keys(DATA[divKey]||{});
  let sel = (isFirst || setupFirstLoad) ? myArea.dist : '';
  distSel.innerHTML = '<option value="">— জেলা বাছো —</option>' + dists.map(k=>`<option value="${k}" ${ (sel===k || EN2BN[k]===sel)?'selected':''}>${EN2BN[k]||k}</option>`).join('');
  if(!distSel.value && sel) distSel.value = "";
  onSetupDist(isFirst);
}
function onSetupDist(isFirst){
  let DATA=getBD();
  let divKey=document.getElementById('setupDiv').value;
  let distKey=document.getElementById('setupDist').value;
  let upaSel=document.getElementById('setupUpa'); if(!upaSel) return;
  if(!distKey){
    upaSel.innerHTML='<option value="">— আগে জেলা বাছো —</option>';
    document.getElementById('setupUni').innerHTML='<option value="">— আগে উপজেলা বাছো —</option>';
    return;
  }
  let upas=Object.keys(DATA[divKey]?.[distKey]||{});
  let sel = (isFirst || setupFirstLoad) ? myArea.upa : '';
  upaSel.innerHTML = '<option value="">— উপজেলা বাছো —</option>' + upas.map(k=>`<option value="${k}" ${ (sel===k || EN2BN[k]===sel)?'selected':''}>${EN2BN[k]||k}</option>`).join('');
  onSetupUpa(isFirst);
}
function onSetupUpa(isFirst){
  let DATA=getBD();
  let divKey=document.getElementById('setupDiv').value;
  let distKey=document.getElementById('setupDist').value;
  let upaKey=document.getElementById('setupUpa').value;
  let uniSel=document.getElementById('setupUni'); if(!uniSel) return;
  if(!upaKey){ uniSel.innerHTML='<option value="">— আগে উপজেলা বাছো —</option>'; return; }
  let list=DATA[divKey]?.[distKey]?.[upaKey]||[];
  let names=list.map(u=> typeof u==='string'?u:(u.name||u.union||u));
  let sel = (isFirst || setupFirstLoad) ? myArea.uni : '';
  uniSel.innerHTML = '<option value="">— ইউনিয়ন বাছো —</option>' + names.map(u=>`<option ${sel===u?'selected':''}>${EN2BN[u]||u}</option>`).join('');
}
function saveSetup(){
  let divEl=document.getElementById('setupDiv'), distEl=document.getElementById('setupDist'), upaEl=document.getElementById('setupUpa'), uniEl=document.getElementById('setupUni');
  let custom=document.getElementById('setupUniCustom').value.trim();
  if(!divEl.value || !distEl.value || !upaEl.value || (!uniEl.value && !custom)){
    showToast('⚠️ বিভাগ, জেলা, উপজেলা বাছো + ইউনিয়ন বাছো অথবা নিচে লিখো');
    return;
  }
  let divTxt=divEl.options[divEl.selectedIndex]?.text||divEl.value;
  let distTxt=distEl.options[distEl.selectedIndex]?.text||distEl.value;
  let upaTxt=upaEl.options[upaEl.selectedIndex]?.text||upaEl.value;
  myArea={div:divTxt,dist:distTxt,upa:upaTxt,uni:custom||uniEl.value};
  localStorage.setItem('baghasura_area',JSON.stringify(myArea));
  let m=document.getElementById('setupModal'); if(m) m.classList.remove('open');
  applyArea(); showToast('✅ '+myArea.uni+' সেট হইছে!');
}
function applyArea(){ let h=document.getElementById('headerUnion'); if(h) h.innerText=myArea.uni+' ইউনিয়ন'; let h2=document.getElementById('headerArea'); if(h2) h2.innerText=`${myArea.uni} • ${myArea.upa} • ${myArea.dist}`; let sb=document.getElementById('settingsAreaBtn'); if(sb) sb.innerText=myArea.uni; let sb2=document.getElementById('settingsAreaBtn2'); if(sb2) sb2.innerText=myArea.uni; let fl=document.getElementById('filterUnionLabel'); if(fl) fl.value=myArea.uni+' ইউনিয়ন'; tokenSettings.title=`${myArea.uni} - মেম্বার পদপ্রার্থী`; }
function checkSetup(){ if(!localStorage.getItem('baghasura_area')){ fillSetup(); let m=document.getElementById('setupModal'); if(m) m.classList.add('open'); } else { applyArea(); } }
function openSettingsPage(){
  try{
    let sm=document.getElementById('settingsModal'); if(sm) sm.classList.remove('open');
    let ids=['mainHeader','mainStats','mainProgress','mainWrap','mainFooter'];
    ids.forEach(id=>{ let e=document.getElementById(id); if(e) e.style.display='none'; });
    let ms=document.getElementById('mainStats'); if(ms) ms.style.display='none';
    let popup=document.getElementById('settingsPopup');
    let content=document.getElementById('settingsPageContent');
    if(popup && content){ content.appendChild(popup); popup.style.maxHeight='none'; popup.style.borderRadius='20px'; popup.style.padding='16px'; popup.style.marginTop='12px'; }
    let sp=document.getElementById('settingsPage'); if(sp) sp.style.display='block';
    window.scrollTo({top:0});
    buildWardSelect(); updateAreaLabel(); renderProfile(); renderCenters(); renderWardVillageList(); renderDevCard();
  }catch(e){ alert('Settings খুলতে সমস্যা: '+e.message); }
}
function closeSettingsPage(){
  try{
    let popup=document.getElementById('settingsPopup');
    let sm=document.getElementById('settingsModal');
    if(popup && sm){ sm.appendChild(popup); popup.style.maxHeight=''; popup.style.borderRadius=''; popup.style.padding=''; popup.style.marginTop=''; }
    let sp=document.getElementById('settingsPage'); if(sp) sp.style.display='none';
    let show=(id,d)=>{ let e=document.getElementById(id); if(e) e.style.display=d; };
    show('mainHeader',''); show('mainStats','flex'); show('mainProgress','block'); show('mainWrap','block'); show('mainFooter','block');
    window.scrollTo({top:0});
  }catch(e){}
}
function openSettings(){ openSettingsPage(); }
function closeSettings(){ closeSettingsPage(); }
function isFemale(v){ let name=(v[1]||''); if(/মোছাঃ|বেগম|খাতুন|আক্তার|আকতার|পারভীন/.test(name)) return true; if(/গৃহিণী|গৃহিনী/.test(v[5]||'')) return true; if(/মোঃ|মো:/.test(v[1]||'')) return false; return false; }
function getProfession(v){ let prof=String(v[5]||'').trim(); if(prof.includes('ছাত্র')) return isFemale(v)?'ছাত্রী':'ছাত্র'; return prof||'—'; }
function renderProfile(){
  let topName=document.getElementById('topName'), topAvatar=document.getElementById('topAvatar');
  if(profile){
    if(topName) topName.innerText=profile[1].split(' ')[0];
    if(topAvatar) topAvatar.innerHTML=profile.pic?`<img src="${profile.pic}">`:profile[1].charAt(0);
    let el=(id)=>document.getElementById(id);
    if(el('profileNameBig')) el('profileNameBig').innerText=profile[1];
    if(el('profileMetaBig')) el('profileMetaBig').innerText=getProfession(profile)+' • '+profile[9]+' • '+formatWard(profile[8]);
    if(el('profilePhoneBig')) el('profilePhoneBig').innerText=profile.phone||'—';
    if(el('profilePhoneBig2')) el('profilePhoneBig2').innerText=profile.phone||'—';
    if(el('profileNidBig')) el('profileNidBig').innerText=toEn(profile[2]);
    if(el('profileVoterBig')) el('profileVoterBig').innerText=toEn(profile[0]);
    if(el('profileFatherBig')) el('profileFatherBig').innerText=profile[3];
    if(el('profileMotherBig')) el('profileMotherBig').innerText=profile[4];
    if(el('profileWardBig')) el('profileWardBig').innerText=formatWard(profile[8]);
    if(el('profileVillageBig')) el('profileVillageBig').innerText=profile[9];
    if(el('profileAvatarBig')) el('profileAvatarBig').innerHTML=profile.pic?`<img src="${profile.pic}">`:'<svg viewBox="0 0 100 100"><circle cx="50" cy="31" r="22"/><path d="M7 91c2-24 18-36 43-36s41 12 43 36H7Z"/></svg>';
    if(el('profilePhone')) el('profilePhone').value=profile.phone||'';
    if(el('profileWard')) el('profileWard').value=profile.ward||'';
    if(el('profileAvatar')) el('profileAvatar').innerHTML=profile.pic?`<img src="${profile.pic}">`:'👤';
    if(el('profileName')) el('profileName').innerText=profile[1];
    if(el('profileSub')) el('profileSub').innerText=`মেম্বার • ${profile[9]||''} • ${formatWard(profile[8])} • ${profile.phone||''}`;
    if(el('profileDetails')) el('profileDetails').innerHTML=`<div class="row"><span>ক্রমিক / টোকেন</span><span>${profile[0]}</span></div><div class="row"><span>ভোটার নং</span><span>${profile[2]}</span></div><div class="row"><span>পিতা</span><span>${profile[3]}</span></div><div class="row"><span>মাতা</span><span>${profile[4]}</span></div><div class="row"><span>ওয়ার্ড</span><span>${formatWard(profile[8])}</span></div><div class="row"><span>গ্রাম</span><span>${profile[9]||''}</span></div>`;
    toggleProfileForm(false);
  } else {
    let el=(id)=>document.getElementById(id);
    if(el('profileNameBig')) el('profileNameBig').innerText='প্রোফাইল সেট করো';
    if(el('profileDetails')) el('profileDetails').innerHTML='<p style="color:#64748b">এখনো প্রোফাইল সেট করো নাই।</p>';
    toggleProfileForm(true);
  }
}
function searchProfile(){ let q=document.getElementById('profileSearch').value.trim().toLowerCase(); let box=document.getElementById('profileResults'); if(!box) return; if(q.length<2){box.innerHTML='';return;} let res=voters.filter(v=>normSearch(v[1]+' '+v[3]+' '+v[2]).includes(normSearch(q))).slice(0,6); box.innerHTML=res.map(v=>`<div class="miniItem" onclick="setProfile(${voters.indexOf(v)})"><div><b>${v[1]}</b><br><small>${v[8]} • ${v[9]} • পিতা: ${v[3]}</small></div><span style="background:#059669;color:#fff;padding:6px 10px;border-radius:10px;font-size:12px">সেট করো →</span></div>`).join('')||'<p style="text-align:center;color:#94a3b8">পাই নাই</p>'; }
function setProfile(i){ let p=voters[i].slice(); p.pic=profile?.pic||null; p.phone=profile?.phone||''; p.ward=profile?.ward||''; profile=p; localStorage.setItem('baghasura_profile',JSON.stringify(profile)); renderProfile(); let b=document.getElementById('profileResults'); if(b) b.innerHTML=''; let s=document.getElementById('profileSearch'); if(s) s.value=''; showToast('✅ প্রোফাইল সেট: '+profile[1]); }
function saveProfileExtra(){ if(!profile){showToast('আগে নাম সার্চ দিয়া প্রোফাইল সেট করো');return;} let phone=document.getElementById('profilePhone').value.trim(); let ward=document.getElementById('profileWard').value.trim(); if(phone) profile.phone=phone; if(ward) profile.ward=ward; localStorage.setItem('baghasura_profile',JSON.stringify(profile)); renderProfile(); closeSettings(); showToast('✅ প্রোফাইল সেভ হইছে!'); }
function uploadProfilePic(e){ let f=e.target.files[0]; if(!f) return; let r=new FileReader(); r.onload=function(){ if(!profile){showToast('আগে প্রোফাইল সেট করো');return;} profile.pic=r.result; localStorage.setItem('baghasura_profile',JSON.stringify(profile)); renderProfile(); }; r.readAsDataURL(f); }
function uploadExcel(e){ let f=e.target.files[0]; if(!f) return; let r=new FileReader(); r.onload=function(ev){ try{ let wb=XLSX.read(ev.target.result,{type:'array'}); let ws=wb.Sheets[wb.SheetNames[0]]; let rows=XLSX.utils.sheet_to_json(ws,{header:1}); let newList=[]; let seen=new Set(); let dup=0; for(let i=1;i<rows.length;i++){ let row=rows[i]; if(!row[1]) continue; let addr=String(row[7]||myArea.uni); let ward=String(row[8]||'').trim(); let vill=String(row[9]||'').trim(); if(!ward||!vill){ let g=guessWardVillage(addr); ward=ward||g.ward; vill=vill||g.village; } let vNo=String(row[2]||'').trim(); if(vNo && seen.has(vNo)){ dup++; continue; } if(vNo) seen.add(vNo); newList.push([row[0]||i,String(row[1]||'').trim(),vNo,String(row[3]||'').trim(),String(row[4]||'').trim(),String(row[5]||''),String(row[6]||''),addr,ward,vill]); } if(!newList.length){showToast('Excel এ ডাটা পাই নাই');return;} voters=newList; localStorage.setItem('baghasura_voters',JSON.stringify(voters)); lastPct=-1; doSearch(); let es=document.getElementById('excelStatus'); if(es) es.innerText=`✅ ${newList.length} জন আপলোড হইছে! ${dup?('• '+dup+' জন ডাবল বাদ দিছি'):''}`; showToast('✅ '+newList.length+' জন আপলোড হইছে'); }catch(err){showToast('সমস্যা: '+err.message);} }; r.readAsArrayBuffer(f); }
function resetVoters(){ if(confirm('আগের লিস্ট ফিরায়া আনবা?')){ localStorage.removeItem('baghasura_voters'); voters=defaultVoters; lastPct=-1; doSearch(); } }
let devPhoto = localStorage.getItem('dev_photo') || '';
function renderDevCard(){ let box=document.getElementById('devPhotoBox'); if(box && devPhoto) box.innerHTML=`<img src="${devPhoto}">`; }
function uploadDevPhoto(e){ let f=e.target.files[0]; if(!f) return; let r=new FileReader(); r.onload=function(){ devPhoto=r.result; localStorage.setItem('dev_photo',devPhoto); renderDevCard(); showToast('✅ তোমার ছবি বসছে!'); }; r.readAsDataURL(f); }
function bindThreeDot(){
  let dots=document.querySelectorAll('.threeDot');
  dots.forEach(d=>{
    d.onclick=function(e){ e.stopPropagation(); openSettingsPage(); };
  });
}
try{ buildWardSelect(); updateAreaLabel(); renderProfile(); renderCenters(); renderWardVillageList(); doSearch(); checkSetup(); applyArea(); renderDevCard(); bindThreeDot(); }catch(e){ console.log('init error', e); }
document.addEventListener('DOMContentLoaded', bindThreeDot);
// ===== ★ PWA - Votar list - Service Worker রেজিস্টার ★ =====
if('serviceWorker' in navigator){
  window.addEventListener('load', ()=>{
    navigator.serviceWorker.register('sw.js').catch(e=>console.log('SW fail',e));
  });
}