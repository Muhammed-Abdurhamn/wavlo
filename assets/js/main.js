/* Page behaviour: theme, audience switch, scroll effects, card studio, demo form */
const AR=document.documentElement.lang==='ar',$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],T=(e,a)=>AR?a:e,RT=document.documentElement;
const dig=s=>AR?String(s).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]).replace(/,/g,'٬'):String(s),money=n=>AR?dig(n.toLocaleString('en'))+' ج.م':'EGP '+n.toLocaleString('en');
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
/* nine cards: b/f = the showcase background and text */
const CARDS=[
 {k:'gold',n:T('Gold','ذهبي'),c1:'#c39a4e',c2:'#b08a42',ink:'#2b1f0c',m:['#a07a38','#f0d79a','#bd9450','#f5e3b2'],b:'#EFE4CB',f:'#0b0b0b'},
 {k:'silver',n:T('Silver','فضي'),c1:'#b9bbbf',c2:'#a7a9ad',ink:'#151618',m:['#94969b','#f1f1f2','#adafb4','#fafafa'],b:'#2A2D32',f:'#fff'},
 {k:'rose',n:T('Rose gold','ذهبي وردي'),c1:'#c88f7a',c2:'#b97f6b',ink:'#341a12',m:['#a56c59','#f3d0c1','#c68c77','#f7ddd1'],b:'#F1DDD4',f:'#0b0b0b'},
 {k:'carbon',n:T('Carbon','كربون'),c1:'#161617',c2:'#0d0d0e',ink:'#ecece6',m:['#2a2a2d','#0d0d0e','#1f1f21','#0b0b0c'],b:'#DDF247',f:'#0b0b0b'},
 {k:'gunmetal',n:T('Gunmetal','جرافيت'),c1:'#4b4e53',c2:'#3c3e42',ink:'#f0f1f2',m:['#33353a','#767a80','#45484d','#83878d'],b:'#D9DBDF',f:'#0b0b0b'},
 {k:'ivory',n:T('Ivory','عاجي'),c1:'#ece6d8',c2:'#ddd5c3',ink:'#2f2a21',b:'#3B352B',f:'#fff'},
 {k:'navy',n:T('Navy','كحلي'),c1:'#1d2f5c',c2:'#17264b',ink:'#e8edf8',b:'#CFD9EC',f:'#0b0b0b'},
 {k:'olive',n:T('Olive','زيتوني'),c1:'#454f2c',c2:'#384023',ink:'#ececd8',b:'#DEE2CE',f:'#0b0b0b'},
 {k:'burgundy',n:T('Burgundy','عنابي'),c1:'#651c2b',c2:'#521622',ink:'#f5e2df',b:'#ECD8D8',f:'#0b0b0b'}];
CARDS.forEach(c=>{c.p=c.m?1250:450;c.g=c.m?`linear-gradient(120deg,${c.m[0]},${c.m[1]} 34%,${c.m[2]} 58%,${c.m[3]} 80%,${c.m[0]})`:c.c1});
/* theme */
const ico={dark:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/>',light:'<path d="M20 14.500A8 8 0 0 1 9.500 4a8 8 0 1 0 10.500 10.500z"/>'};
function theme(t,s){RT.dataset.theme=t;$('#theme svg').innerHTML=ico[t];$('#theme').setAttribute('aria-label',t==='dark'?T('Light mode','الوضع الفاتح'):T('Dark mode','الوضع الداكن'));s&&store.set('wavlo-theme',t)}
theme(store.get('wavlo-theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
$('#theme').onclick=()=>theme(RT.dataset.theme==='dark'?'light':'dark',1);
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#links').classList.toggle('open'));
const shut=()=>{$('#links').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)};$$('#links a').forEach(a=>a.onclick=shut);addEventListener('keydown',e=>e.key==='Escape'&&shut());
/* marker words: letters in English, whole words in Arabic so the script stays joined */
$$('.mk').forEach(m=>{const t=m.textContent;m.setAttribute('aria-label',t);m.setAttribute('role','text');const parts=AR?t.split(/(\s+)/):[...t];m.innerHTML=parts.map((c,i)=>/^\s+$/.test(c)?'&nbsp;':`<i aria-hidden="true" style="--i:${i}">${c}</i>`).join('')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add(e.target.matches('.mk')?'on':'sn');io.unobserve(e.target)}}),{threshold:.35});$$('.mk,.rv').forEach(e=>io.observe(e));
/* count up */
const nio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;nio.unobserve(e.target);const el=e.target,n=+el.dataset.n;if(RM)return;const s=n?0:9,t0=performance.now();(function f(t){const k=cl((t-t0)/900);el.textContent=dig(Math.round(s+(n-s)*k));k<1&&requestAnimationFrame(f)})(t0)}),{threshold:.6});$$('[data-n]').forEach(e=>nio.observe(e));
/* hero chips: the ring fills, then the next card takes over */
let aud='me',hi=0,el0=0;const HERO={me:[0,1,2],team:[3,4,1]};let onHero=()=>{};
function chips(){$('#chips').innerHTML=HERO[aud].map((c,i)=>`<button class="chip" data-i="${i}" aria-pressed="${i===hi}" style="--c:${CARDS[c].g}"><b></b>${CARDS[c].n}<svg aria-hidden="true"><rect pathLength="100"/></svg></button>`).join('')}
function heroPick(i){hi=i;el0=0;$$('.chip').forEach((c,k)=>{c.setAttribute('aria-pressed',k===i);c.style.setProperty('--p',0)});onHero(HERO[aud][i])}
$('#chips').onclick=e=>{const b=e.target.closest('.chip');b&&heroPick(+b.dataset.i)};
/* plans */
const PL={me:[{n:T('Essential','الأساسية'),c:6,p:450,u:T('one-time','مرة واحدة'),f:T(['A card in any colour','Profile page with free edits','QR code on the back'],['بطاقة بأي لون','صفحة شخصية وتعديلات مجانية','كود QR في الضهر'])},{n:T('Signature','المميّزة'),c:0,p:1250,u:T('one-time','مرة واحدة'),h:1,f:T(['Metal card, engraved name','Contact exchange','Tap and visit stats'],['بطاقة معدن بالاسم محفور','تبادل جهات الاتصال','إحصائيات النقر والزيارات'])},{n:T('Duo','الثنائية'),c:1,p:1500,u:T('one-time','مرة واحدة'),f:T(['Metal card and a key tag','Personal and work profiles','Priority support'],['بطاقة معدن وميدالية مفاتيح','ملف شخصي وملف للشغل','أولوية في الدعم'])}],
team:[{n:T('Team','الفريق'),c:5,p:390,u:T('per card, from 5 cards','للبطاقة، من ٥ بطاقات'),f:T(['Cards in your colours','Admin dashboard','Move a card to someone new'],['بطاقات بألوان شركتك','لوحة تحكم للإدارة','نقل البطاقة لشخص جديد'])},{n:T('Company','الشركة'),c:3,p:1050,u:T('per card, from 20 cards','للبطاقة، من ٢٠ بطاقة'),h:1,f:T(['Custom metal cards','Company profile template','Team reports'],['بطاقات معدن مخصّصة','قالب موحّد لملفات الشركة','تقارير للفريق'])},{n:T('Enterprise','المؤسسات'),c:1,p:0,u:T('for 200 people and up','من ٢٠٠ شخص وأكتر'),f:T(['Everything in Company','CRM integration','Account manager'],['كل مزايا الشركة','ربط مع نظام CRM','مدير حساب'])}]};
function plans(){$('#pg').innerHTML=PL[aud].map(p=>{const c=CARDS[p.c];return `<article class="plan"><div class="pv" style="--v:${c.b}"><div class="pc" dir="ltr" style="--g:${c.g};--ge:${c.c1};--gi:${c.ink}"><svg viewBox="0 0 1096.9 378.68" aria-hidden="true"><use href="#wl"/></svg><em>${c.n}</em></div></div><div class="pb"><h3>${p.n}${p.h?`<span>${T('Popular','الأشهر')}</span>`:''}</h3><div class="pr">${p.p?money(p.p):T("Let's talk",'كلّمنا')}</div><small>${p.u}</small><ul>${p.f.map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn ${p.h?'lem':'line'}" href="${aud==='me'?'#studio':'#demo'}" data-c="${p.c}">${aud==='me'?T('Design this card','صمّم البطاقة دي'):T('Talk to us','كلّمنا')}</a></div></article>`}).join('')}
$('#pg').onclick=e=>{const a=e.target.closest('a');if(a&&aud==='me')studio(+a.dataset.c)};
/* one switch drives the hero, the buttons and the prices */
function setAud(a,s){aud=a;RT.dataset.aud=a;$$('.aud button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a===a));hi=0;el0=0;chips();plans();onHero(HERO[a][0]);s&&store.set('wavlo-aud',a)}
$$('.aud button').forEach(b=>b.onclick=()=>setAud(b.dataset.a,1));setAud(store.get('wavlo-aud')==='team'?'team':'me');
let lt=performance.now();if(!RM)(function tk(t){const d=Math.min(100,Math.max(0,t-lt));lt=t;if(scrollY<innerHeight*.6&&!$('#chips').matches(':hover,:focus-within')){el0+=d;if(el0>4200)heroPick((hi+1)%3);const c=$('.chip[aria-pressed=true]');c&&c.style.setProperty('--p',Math.min(1,el0/4200))}requestAnimationFrame(tk)})(lt);
/* scroll: tap scene and showcase */
let howP=0,scT=0,shown=-1;const N=CARDS.length;
function info(i){if(i===shown)return;shown=i;const c=CARDS[i],w=$('#win');w.style.setProperty('--b',c.b);w.style.setProperty('--f',c.f);w.classList.toggle('lt',c.f==='#fff');$('#gh').textContent=c.n;$('#cN').textContent=c.n;$('#cP').textContent=(c.m?T('Metal, engraved','معدن محفور'):T('Matte, printed','مطفية، مطبوعة'))+T(' · ','، ')+money(c.p);$('#cnt').textContent=(i+1)+' / '+N}
const pinP=(s,p)=>cl((p.offsetTop)/(s.offsetHeight-p.offsetHeight||1));
const phEl=$('#phone'),stEl=$('#tstage'),tc=$('#tcard');$('[data-ph]').src=$('#ph').src;
function tap(p){$('#tbar').style.transform=`scaleX(${p})`;const lp=(a,b,t)=>a+(b-a)*t,D=AR?-1:1,H=stEl.offsetHeight,W=stEl.offsetWidth,k=1-Math.pow(1-cl(p/.32),3),out=cl((p-.55)/.12),back=innerWidth<900?out*20-14:cl((p-.34)*3)*30+out*120;
 const toY=(H-phEl.offsetHeight)/2-H/2+phEl.offsetHeight*.03;tc.style.transform=`translate(${lp(D*Math.min(W*.42,190),0,k)}px,${lp(H*.12,toY,k)-back}px) rotateX(${lp(18,8,k)}deg) rotateY(${lp(-34*D,0,k)}deg) rotateZ(${lp(-20*D,0,k)}deg)`;
 tc.style.zIndex=k>.5?1:5;tc.style.opacity=1-out;$('#ripple').classList.toggle('on',p>.28&&p<.5);$('#notif').classList.toggle('on',p>.34&&p<.52);$('#prof').classList.toggle('on',p>=.5);$('#profin').style.transform=`translateY(${-cl((p-.64)/.22)*230}px)`;$('#stat').classList.toggle('on',p>.67);$('#toast').classList.toggle('on',p>.8)}
const FB=$$('.fb');
function bleed(){const H=innerHeight,W=innerWidth,R=W<700?36:64,X=W<700?12:Math.min(44,W*.03),ez=t=>t*t*(3-2*t);FB.forEach(e=>{const b=e.getBoundingClientRect();if(b.bottom<-80||b.top>H+80)return;
 /* 1 = rounded card, 0 = full width: opens on the way in, closes again on the way out */
 const a=1-cl((H-b.top)/Math.min(H*.85,b.height*.95)),z='in' in e.dataset?0:cl((H-b.bottom)/(H*.55)),p=RM?0:ez(Math.max(a,z));e.style.setProperty('--r',R*p+'px');e.style.setProperty('--x',X*p+'px');e._x=X*p})}
function onS(){bleed();const h=$('#how'),st=h.firstElementChild,hr=h.getBoundingClientRect();howP=cl(-hr.top/(h.offsetHeight-st.offsetHeight));tap(howP);const k=howP<.3?0:howP<.5?1:howP<.78?2:3;$$('#steps li').forEach((l,i)=>l.classList.toggle('on',i===k));
 const c=$('#cards'),w=$('#win'),r=c.getBoundingClientRect();scT=cl(-r.top/(c.offsetHeight-w.offsetHeight))*(N-1);info(Math.round(scT));
 const d=$('#demo').getBoundingClientRect(),sr=$('#studio').getBoundingClientRect(),m=innerHeight/2,inC=r.top<m&&r.bottom>m;$('#dock').classList.toggle('on',scrollY>innerHeight*.9&&!inC&&!(d.top<innerHeight&&d.bottom>0)&&!(sr.top<innerHeight*.7&&sr.bottom>0))}
addEventListener('scroll',onS,{passive:true});addEventListener('resize',onS);onS();
function goCard(i){i=cl(i,0,N-1);const c=$('#cards'),w=$('#win');scrollTo({top:c.getBoundingClientRect().top+scrollY+(c.offsetHeight-w.offsetHeight)*i/(N-1),behavior:RM?'auto':'smooth'})}
$('#pv').onclick=()=>goCard(shown-1);$('#nx').onclick=()=>goCard(shown+1);
const toStudio=()=>{studio(shown);$('#studio').scrollIntoView({behavior:RM?'auto':'smooth'})};$('#pick').onclick=toStudio;
/* studio */
const S={c:0,fin:'matte'};let onStudio=()=>{};
$('#sw').innerHTML=CARDS.map((c,i)=>`<button data-i="${i}" style="--c:${c.g}" aria-label="${c.n}"></button>`).join('');
function studio(i){S.c=i;const c=CARDS[i];$$('#sw button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));$('#sN').textContent=c.n;$('#pr').textContent=money(c.p);$('#stage').style.background=c.b;$('#stage').style.color=c.f;$('#fin').parentElement.style.display=c.m?'none':'';onStudio('spin')}
$('#sw').onclick=e=>{const b=e.target.closest('button');b&&studio(+b.dataset.i)};
$('#fin').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.fin=b.dataset.f;$$('#fin button').forEach(x=>x.setAttribute('aria-pressed',x===b));onStudio('fin')};
let tm;[$('#nm'),$('#rl')].forEach(i=>i.oninput=()=>{clearTimeout(tm);tm=setTimeout(()=>onStudio('text'),120)});studio(0);
$('#add').onclick=e=>{const b=e.currentTarget;b.textContent=T('Added ✓','تمت الإضافة ✓');setTimeout(()=>b.textContent=T('Add to bag','أضف للسلة'),1700)};
/* opening: the first screen fades in as loose pieces joined to the card, then every piece moves to its place */
const heroIn={p:1};
$$('#lang,footer .lg a').forEach(a=>a.addEventListener('click',()=>{try{sessionStorage.setItem('wavlo-switch','1')}catch(e){}}));
$$('.hero h1 .r span,.hero h1 .t1').forEach(e=>[...e.childNodes].forEach(n=>{if(n.nodeType!==3||!n.textContent.trim())return;const f=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(' ');return}const q=document.createElement('span');q.className='wd';q.textContent=w;f.append(q)});n.replaceWith(f)}));
if(RT.classList.contains('intro')){heroIn.p=0;const gl=$('#gl');gl.style.opacity=0;const t0=performance.now();
 (function wait(){const ok=window.__ready||document.body.classList.contains('no-gl');if((ok&&performance.now()-t0>650)||performance.now()-t0>3500||scrollY>40)requestAnimationFrame(open);else setTimeout(wait,60)})();
 function open(){const load=$('#load'),nav=$('.nav'),bar=$('.bar'),W=innerWidth,H=innerHeight,small=W<700,NS='http://www.w3.org/2000/svg';load.classList.add('out');RT.classList.remove('intro');setTimeout(()=>load.remove(),400);
  if(scrollY>40){heroIn.p=1;gl.style.opacity='';return}
  const pc=[...$$('.hero h1 .wd,.hero h1 .mk'),...$$('.bar>*'),$('.hero .seg'),$('.hero .sub'),...$$('.hero .ctas a'),...$$('.chip')].filter(e=>e&&e.offsetWidth&&getComputedStyle(e).display!=='none');
  const mk=$('.hero .mk');mk&&(mk.classList.add('hold'),mk.classList.remove('on'));const net=document.createElementNS(NS,'svg');net.id='net';net.setAttribute('aria-hidden','true');document.body.append(net);
  const cx=W/2,cy=H*.46,N=pc.length;const it=pc.map((e,i)=>{const b=e.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2,a=(i*2.39996)+.6,k=.76+.24*((i*7)%5)/4;/* golden angle keeps the loose pieces evenly spread */
   const hw=b.width/2+14,sx=Math.min(W-hw,Math.max(hw,cx+Math.cos(a)*W*(small?.42:.4)*k)),up=i%2,mq=Math.ceil(N/2),fq=(((i>>1)*3)%mq)/mq,sy=small?(up?44+fq*(cy-170):cy+120+fq*(H-cy-170)):Math.min(H-34,Math.max(34,cy+Math.sin(a)*H*.42*k));const l=document.createElementNS(NS,'path'),c=document.createElementNS(NS,'circle');c.setAttribute('r',4.5);net.append(l,c);e.style.opacity=0;return{e,x,y,dx:sx-x,dy:sy-y,r:((i*37)%25)-12,l,c,i}});
  const eio=t=>t<.5?8*t*t*t*t:1-Math.pow(-2*t+2,4)/2,out=t=>1-Math.pow(1-t,3);bar.style.setProperty('background','transparent');bar.style.setProperty('border-color','transparent');bar.style.backdropFilter=bar.style.webkitBackdropFilter='none';
  const slot=()=>{const q=small?$('#gap2'):$('#gap'),b=q.getBoundingClientRect();return[b.left+b.width/2,b.top+b.height/2-(small?0:b.width*(AR?.12:.19))]};
  let s0=0,done=false;const IN=700,HOLD=950,GO=1050,ST=22;
  const end=()=>{if(done)return;done=true;heroIn.p=1;gl.style.opacity='';bar.removeAttribute('style');it.forEach(o=>o.e.removeAttribute('style'));$$('.chip').forEach((c,i)=>{const h=HERO[aud][i];c.style.setProperty('--c',CARDS[h].g)});net.remove();mk&&(mk.classList.remove('hold'),mk.offsetWidth,mk.classList.add('on'));el0=0;['wheel','touchmove','keydown','pointerdown'].forEach(v=>removeEventListener(v,end))};
  ['wheel','touchmove','keydown','pointerdown'].forEach(v=>addEventListener(v,end,{passive:true}));
  (function fr(n){if(done)return;s0=s0||n;const t=n-s0;const cp=eio(cl((t-HOLD)/GO));heroIn.p=cp;gl.style.opacity=cl(t/IN);const[qx,qy]=slot(),ox=cx+(qx-cx)*cp,oy=cy+(qy-cy)*cp;let all=true;
   for(const o of it){const f=out(cl((t-120-o.i*ST)/IN)),g=eio(cl((t-HOLD-o.i*ST)/GO));if(g<1)all=false;const fl=(1-g)*6,x=o.dx*(1-g)+Math.sin(t/420+o.i)*fl,y=o.dy*(1-g)+Math.cos(t/480+o.i*1.7)*fl;o.e.style.opacity=f;o.e.style.translate=`${x}px ${y}px`;o.e.style.rotate=o.r*(1-g)+'deg';o.e.style.scale=.86+.14*g;
    const px=o.x+x,py=o.y+y,d=out(cl((t-300-o.i*ST)/600)),ex=ox+(px-ox)*d,ey=oy+(py-oy)*d,b=((o.i%2)*2-1)*Math.hypot(ex-ox,ey-oy)*.12,L=Math.hypot(ex-ox,ey-oy)||1,nx=-(ey-oy)/L*b,ny=(ex-ox)/L*b,op=d*(1-g)*.5;
    o.l.setAttribute('d',`M${ox} ${oy}C${ox+(ex-ox)*.33+nx} ${oy+(ey-oy)*.33+ny} ${ox+(ex-ox)*.66-nx} ${oy+(ey-oy)*.66-ny} ${ex} ${ey}`);o.l.style.opacity=op;const hh=o.e.offsetHeight/2+9;o.c.setAttribute('cx',ex);o.c.setAttribute('cy',ey+(oy<ey?-hh:hh)*d);o.c.style.opacity=Math.min(1,op*2)}
   all?end():requestAnimationFrame(fr)})(performance.now())}}
/* demo form */
$('#sz').onclick=e=>{const b=e.target.closest('button');b&&$$('#sz button').forEach(x=>x.setAttribute('aria-pressed',x===b))};
$('#form').onsubmit=e=>{e.preventDefault();const n=$('#fn').value.trim(),p=$('#fp').value.replace(/[^\d٠-٩]/g,'');if(!n||p.length<8){$('#er').textContent=T('Add your name and a phone number we can reach you on.','اكتب اسمك ورقم نقدر نوصلك عليه.');(n?$('#fp'):$('#fn')).focus();return}
 const d=document.createElement('div'),h=document.createElement('h3'),q=document.createElement('p');h.style.cssText='font:800 '+(AR?38:26.6)+'px/1.1 var(--disp)';h.textContent=T('Thanks, ','شكرًا يا ')+n.split(' ')[0]+T('.','.');q.style.marginTop='10px';q.textContent=T('This is a prototype, so nothing was sent.','ده نموذج أولي، فمفيش حاجة اتبعتت.');d.append(h,q);d.tabIndex=-1;$('#form').replaceChildren(d);d.focus()};
