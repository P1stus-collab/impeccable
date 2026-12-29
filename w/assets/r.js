(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],D=document,RM=matchMedia('(prefers-reduced-motion:reduce)').matches,CS=D.documentElement.lang==='cs',lang=CS?'cz':'sk',SM=matchMedia('(max-width:940px)').matches;
const ss={get(k){try{return JSON.parse(sessionStorage.getItem(k))}catch(e){return null}},set(k,v){try{sessionStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{sessionStorage.removeItem(k)}catch(e){}}};

/* staré odkazy z jednostránkovej verzie */
const OLD={'#kontakt':'/kontakt/','#cennik':'/cennik/','#omne':'/o-mne/','#demo':'/ai-agenti/#demo','#faq':'/cennik/#faq','#proces':'/o-mne/'};
if(!CS&&D.body.dataset.page==='uvod'&&OLD[location.hash]){location.replace(OLD[location.hash]);return}

/* jazyk: slovenské stránky v koreni, české pod /cz/ */
const CZ_URL={'/':'/cz/','/automatizacie/':'/cz/automatizace/','/ai-agenti/':'/cz/ai-agenti/','/weby/':'/cz/weby/','/cennik/':'/cz/cenik/','/o-mne/':'/cz/o-mne/','/kontakt/':'/cz/kontakt/'},HASH={'#recenzie':'#recenze','#recenze':'#recenzie'};
const other=()=>{const p=location.pathname,u=CS?Object.keys(CZ_URL).find(k=>CZ_URL[k]===p):CZ_URL[p];return u?u+location.search+(HASH[location.hash]||location.hash):null};
const wantsCz=()=>{
 if(/bot|crawl|spider|lighthouse/i.test(navigator.userAgent))return false;
 try{const s=localStorage.getItem('lang');if(s)return s==='cz'}catch(e){}
 const tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'';
 if(tz==='Europe/Prague')return true;if(tz==='Europe/Bratislava')return false;
 return /^cs/i.test((navigator.languages||[navigator.language||'']).find(x=>/^(cs|sk)/i.test(x))||'')};
if(!CS&&wantsCz()){const u=other(),r=D.referrer;if(u){location.replace(u+(!location.hash&&r&&!r.startsWith(location.origin)?'#sr-ref='+encodeURIComponent(r):''));return}}
$$('.lang').forEach(g=>g.addEventListener('click',e=>{const l=e.target.dataset?.l;if(!l)return;try{localStorage.setItem('lang',l)}catch(x){}const u=l!==lang&&other();if(u)location.href=u}));

const L=CS?{loc:'cs-CZ',cur:'Kč',per:'Kč / h',perm:'Kč / měsíc',r:100,maxH:3000,maxM:500000,def:250,
 mo:x=>`asi ${x} měsíčně`,half:x=>`Kdyby odpadla polovina: ${x} ročně`,wd:n=>`mzda bez odvodů, ${n} ${n===1?'pracovní den':n<5?'pracovní dny':'pracovních dní'}`,
 tx:(h,e)=>`Ručním přepisováním strávíme asi ${h} h týdně, ročně nás to stojí kolem ${e}.`,
 day:n=>`${n} ${n===1?'den':n>1&&n<5?'dny':'dní'}`,sp:['Ruční práce vás stojí asi','Ruční prací strávíte'],so:['ročně na mzdě','pracovního času ročně'],
 sm:(d,r)=>`Je to ${d} pracovního času (${r} hodin), které mohly jít zákazníkům.`,sm0:r=>`To je ${r} hodin, které mohly jít zákazníkům.`,sh:x=>`Kdyby odpadla polovina, je to ${x} ročně.`,
 c1:x=>`Zdržuje nás: ${x}. `,c2:(h,e)=>`Ruční práce nám zabere asi ${h} h týdně${e?`, ročně nás to stojí kolem ${e}`:''}.`,c3:x=>` Údaje přenášíme mezi: ${x}.`,
 bk:[['Jakou službu si přejete?',['Pedikúra','Ošetření nehtů','Nevím, poraďte mi']],['Který den vám vyhovuje?',['Úterý','Středa','Pátek']],['V kolik?',['9:00','13:30','17:00']],['Potvrdit rezervaci?',['Ano, potvrdit','Začít znovu']]],
 b:['Online rezervace','hotovo',k=>`krok ${k} ze 4`,'Termín je zapsaný','Vyzkoušet znovu','Zjednodušená ukázka, nic se neodesílá.'],
 e:['Napište mi své jméno.','Zkontrolujte e-mail, např. jmeno@firma.cz.','Bez souhlasu vám nemůžu odpovědět.'],
 f:['Odesílám…','Děkuji! Poptávku jsem dostal a ozvu se vám do 24 hodin.','Poptávku se nepodařilo odeslat. Zkuste to prosím znovu, nebo mi napište na ruzbasan@stefanr.eu či na WhatsApp +420 703 699 903.']}
:{loc:'sk-SK',cur:'€',per:'€ / h',perm:'€ / mesiac',r:10,maxH:120,maxM:20000,def:10,
 mo:x=>`asi ${x} mesačne`,half:x=>`Keby odpadla polovica: ${x} ročne`,wd:n=>`mzda bez odvodov, ${n} ${n===1?'pracovný deň':n<5?'pracovné dni':'pracovných dní'}`,
 tx:(h,e)=>`Ručným prepisovaním strávime asi ${h} h týždenne, ročne nás to stojí okolo ${e}.`,
 day:n=>`${n} ${n===1?'deň':n>1&&n<5?'dni':'dní'}`,sp:['Ručná práca vás stojí asi','Ručnou prácou miniete'],so:['ročne na mzde','pracovného času ročne'],
 sm:(d,r)=>`Je to ${d} pracovného času (${r} hodín), ktoré mohli ísť zákazníkom.`,sm0:r=>`To je ${r} hodín, ktoré mohli ísť zákazníkom.`,sh:x=>`Keby odpadla polovica, je to ${x} ročne.`,
 c1:x=>`Zdržuje nás: ${x}. `,c2:(h,e)=>`Ručná práca nám zaberie asi ${h} h týždenne${e?`, ročne nás to stojí okolo ${e}`:''}.`,c3:x=>` Údaje prenášame medzi: ${x}.`,
 bk:[['Akú službu si želáte?',['Pedikúra','Ošetrenie nechtov','Neviem, poraďte mi']],['Ktorý deň vám vyhovuje?',['Utorok','Streda','Piatok']],['O koľkej?',['9:00','13:30','17:00']],['Potvrdiť rezerváciu?',['Áno, potvrdiť','Začať znova']]],
 b:['Online rezervácia','hotovo',k=>`krok ${k} zo 4`,'Termín je zapísaný','Vyskúšať znova','Zjednodušená ukážka, nič sa neodosiela.'],
 e:['Napíšte mi svoje meno.','Skontrolujte e-mail, napr. meno@firma.sk.','Bez súhlasu vám nemôžem odpovedať.'],
 f:['Odosielam…','Ďakujem! Dopyt som dostal a ozvem sa vám do 24 hodín.','Dopyt sa nepodarilo odoslať. Skúste to prosím znova, alebo mi napíšte na ruzbasan@stefanr.eu či na WhatsApp +420 703 699 903.']};
const N=x=>x.toLocaleString(L.loc),R=x=>Math.round(x/L.r)*L.r,M=x=>N(x)+' '+L.cur;

/* menu */
const nav=$('#nav'),menu=$('.menu'),dd=$('.dd'),ddb=$('.ddb');
if(nav&&menu&&dd&&ddb){
const op=o=>{dd.classList.toggle('open',o);ddb.setAttribute('aria-expanded',o)},mo=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o)};let ho=0,ht;
menu.onclick=()=>mo(!nav.classList.contains('open'));
ddb.onclick=()=>{if(Date.now()-ho>350)op(!dd.classList.contains('open'))};
dd.addEventListener('focusout',e=>{if(!dd.contains(e.relatedTarget)&&!dd.matches(':hover'))op(false)});
if(matchMedia('(hover:hover)').matches){dd.onmouseenter=()=>{clearTimeout(ht);if(!dd.classList.contains('open'))ho=Date.now();op(true)};dd.onmouseleave=()=>{ht=setTimeout(()=>op(false),180)}}
D.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&nav.contains(a))mo(false);if(a&&/^http/.test(a.getAttribute('href')||'')&&a.host!==location.host){a.target='_blank';a.rel='noopener'}if(!e.target.closest('.dd'))op(false)});
D.addEventListener('keydown',e=>{if(e.key==='Escape'){op(false);mo(false)}});
}

/* cesta objednávky */
const n=$$('.nd');if(n.length){let i=0;const s=()=>{n.forEach((x,k)=>{x.classList.toggle('lit',k===i%6);x.classList.toggle('done',k<i%6)});i++};if(RM)n.forEach(x=>x.classList.add('done'));else{s();setInterval(s,1100)}}
/* dnes / po prepojení */
if($('#pains'))$$('.sw button').forEach((b,i,a)=>b.onclick=()=>{a.forEach((x,k)=>x.setAttribute('aria-pressed',k===i));$('#pains').classList.toggle('po',!!i);$$('#pains p').forEach(q=>q.textContent=i?q.dataset.b:q.dataset.a)});
/* recenzie */
const rv=$('.rv');if(rv)$$('.ar button').forEach((b,i)=>b.onclick=()=>rv.scrollBy({left:(i?1:-1)*(rv.children[0].offsetWidth+18),behavior:RM?'auto':'smooth'}));
/* príklady */
const tb=$$('[role=tab]');tb.forEach((b,i)=>{b.onclick=()=>tb.forEach((x,k)=>{x.setAttribute('aria-selected',k===i);x.tabIndex=k===i?0:-1;$('#p'+k).hidden=k!==i});b.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const t=tb[(i+d+tb.length)%tb.length];t.focus();t.click()}}});
/* ukážka rezervácie */
const bk=$('#bk');if(bk){let k=0,v=[];const r=()=>{const done=k>3,[q,o]=L.bk[Math.min(k,3)];bk.innerHTML=`<header><span>${L.b[0]}</span><small>${done?L.b[1]:L.b[2](k+1)}</small></header><div class="bar"><i style="width:${Math.min(k+1,4)*25}%"></i></div><div class="q">${done?L.b[3]:q}</div>${v.length?`<div>${v.join(', ')}</div>`:''}<div class="o">${(done?[L.b[4]]:o).map(x=>`<button type="button">${x}</button>`).join('')}</div><small style="color:#5d6156;font-size:14.5px">${L.b[5]}</small>`;$$('button',bk).forEach((b,i)=>b.onclick=()=>{if(done||(k===3&&i)){k=0;v=[]}else{if(k<3)v.push(b.textContent);k++}r();$('button',bk).focus({preventScroll:true})})};r()}

/* kalkulačky: hodnoty aj veta pre formulár idú medzi stránkami cez sessionStorage (do zatvorenia karty) */
const S=Object.assign({h:5,w:L.def},ss.get('sr-kalk-'+lang)||{});let used=false;
const keep=tx=>{ss.set('sr-kalk-'+lang,{h:S.h,w:S.w});ss.set('sr-vypocet',{t:tx,l:lang})},toForm=el=>$$('a[href$="kontakt/"]',el).forEach(a=>a.addEventListener('click',()=>{if(used)ss.set('sr-skok',1)}));
const mb=$('#mini');if(mb){
 if(SM)$('.ticks',mb).after($('.stage'));
 const H=$('#mhr'),W=$('#mwg');H.value=S.h;W.value=S.w;let TX='',run=!RM;
 const s=k=>{const h=+H.value,w=+W.value,e=R(h*46*w),d=Math.round(h*46/8);$('#mho').textContent=h+' h';$('#mwo').innerHTML=`${N(w)} ${L.per}<small>${L.mo(M(R(w*2080/12)))}</small>`;$('#mn').textContent=M(R(e*k));$('#ms3').textContent=L.half(M(R(e/2)));$('#ms2').textContent=L.wd(d);[H,W].forEach(x=>x.style.setProperty('--v',(x.value-x.min)/(x.max-x.min)*100+'%'));TX=L.tx(h,M(e))};
 toForm(mb);[H,W].forEach(x=>x.oninput=()=>{run=false;used=true;S.h=+H.value;S.w=+W.value;s(1);keep(TX)});s(1);
 if(run){const t0=performance.now(),st=t=>{if(!run)return;const q=Math.min(1,Math.max(0,(t-t0)/1100));s(1-Math.pow(1-q,4));if(q<1)requestAnimationFrame(st)};requestAnimationFrame(st)}
}
const c=$('#calc');if(c){
 let mode='h';const hr=$('#hr'),wg=$('#wg');hr.value=S.h;wg.value=S.w;toForm(c);
 const s=()=>{const h=+hr.value,r=h*46,d=L.day(Math.round(r/8)),w=Math.min(mode==='m'?L.maxM:L.maxH,Math.max(0,parseFloat(wg.value)||0)),e=R(r*(mode==='m'?w*12/2080:w)),g=k=>$$(`[data-g=${k}] [aria-pressed=true]`,c).map(b=>b.textContent).join(', ');
  $('#ho').textContent=h+' h';hr.style.setProperty('--v',(h-1)/39*100+'%');$('#sp').textContent=L.sp[e?0:1];$('#so').innerHTML=`${e?M(e):d}<small>${L.so[e?0:1]}</small>`;$('#sm').textContent=e?L.sm(d,N(r)):L.sm0(N(r));$('#sh').textContent=e?L.sh(M(R(e/2))):'';$('#wm').hidden=!(mode==='h'&&parseFloat(wg.value)>L.maxH);
  S.h=h;S.w=Math.round((mode==='m'?w*12/2080:w)*100)/100||L.def;const a=g('w'),b=g('s');if(used)keep((a?L.c1(a):'')+L.c2(h,e?M(e):'')+(b?L.c3(b):''))},u=()=>{used=true;s()};
 $$('.op button',c).forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');u()});
 $$('[data-w]',c).forEach((b,_,all)=>b.onclick=()=>{if(b.dataset.w===mode)return;const v=parseFloat(wg.value)||0;mode=b.dataset.w;all.forEach(x=>x.setAttribute('aria-pressed',x===b));wg.value=v?(mode==='m'?Math.round(v*2080/12):Math.round(v*12/2080*100)/100):'';$('#wu').textContent=mode==='m'?L.perm:L.per;u()});
 wg.oninput=hr.oninput=u;$('#wm').onclick=()=>{const v=wg.value;$('[data-w=m]',c).click();wg.value=v;s();wg.focus()};s();
}

/* formulár */
const f=$('#f');if(f){
 if(SM)f.after($('#inf'));
 const V=k=>$('#'+k).value.trim(),arg=new URLSearchParams(location.search).get('s'),pre={web:'Nový web',auto:'Automatizácia',ai:'AI agent / chatbot'}[arg],sb=$('#send'),ok=$('#ok'),sbt=sb.textContent;
 if(pre)$('#service').value=pre;
 const x=ss.get('sr-vypocet');if(x&&x.t&&x.l===lang&&arg!=='web'&&!V('msg')){$('#msg').value=x.t;$('#cn').hidden=false;if(!pre)$('#service').value='Automatizácia'}
 if(ss.get('sr-skok')){ss.del('sr-skok');if(!$('#cn').hidden)requestAnimationFrame(()=>f.scrollIntoView({behavior:'instant',block:'start'}))}
 const T={name:()=>V('name')?'':L.e[0],email:()=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(V('email'))?'':L.e[1],gdpr:()=>$('#gdpr').checked?'':L.e[2]},ch=k=>{const m=T[k]();$('#e-'+k).textContent=m;$('#'+k).setAttribute('aria-invalid',!!m);return m};
 f.oninput=e=>{const k=e.target.id;if(T[k]&&e.target.getAttribute('aria-invalid')==='true')ch(k)};
 f.onsubmit=async e=>{e.preventDefault();ok.textContent='';ok.classList.remove('bad');const z=Object.keys(T).filter(ch);if(z.length){$('#'+z[0]).focus();return}
  sb.disabled=true;sb.textContent=L.f[0];
  const extra=[V('phone')&&'Telefón: '+V('phone'),'Ako si zavoláme: '+V('how'),'Kedy: '+V('when')].filter(Boolean).join('\n'),service=V('service');
  try{
   const r=await fetch('https://mojeautomatizace.eu/webhook/web-kontakt',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:V('name'),email:V('email'),service,msg:V('msg').slice(0,2700)+'\n\n'+extra,gdpr:true,website:$('#website').value,page:location.href,lang})});
   if(!r.ok)throw new Error(r.status);
   if(!$('#website').value)window.srMeranie?.('generate_lead',{sluzba:service,jazyk:lang});
   f.reset();$('#cn').hidden=true;ss.del('sr-vypocet');ok.textContent=L.f[1];
  }catch(err){ok.classList.add('bad');ok.textContent=L.f[2]}
  finally{sb.disabled=false;sb.textContent=sbt}};
}

/* chat a meranie */
for(const u of['/assets/chat.js?v=mail1229','/assets/meranie.js?v=ga1221']){const s=D.createElement('script');s.src=u;D.body.appendChild(s)}
const sc=()=>D.documentElement.classList.toggle('sc-scrolled',scrollY>260);addEventListener('scroll',sc,{passive:true});sc();
})();
