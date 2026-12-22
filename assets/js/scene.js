/* 3D cards, badges and counter stand (three.js r128). Needs main.js first. */
(async function(){
const canvas=$('#gl');let R;
try{R=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'})}catch(e){document.body.classList.add('no-gl');return}
const MOB=matchMedia('(max-width:900px)').matches;
R.setPixelRatio(Math.min(devicePixelRatio||1,MOB?1.5:1.75));R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.NoToneMapping;R.setClearColor(0,0);R.autoClear=false;
const FONT=AR?'"Zain","Unbounded"':'"Unbounded"';
try{await Promise.all([document.fonts.load('800 60px "Unbounded"'),AR?Promise.all([400,500,700,800].map(w=>document.fonts.load(w+' 60px "Zain"','وافلو'))):0])}catch(e){}
const PHOTO=new Image();PHOTO.src=$('#ph').src;try{await PHOTO.decode()}catch(e){}
const LOGO=new Path2D('M1084.96 327.99q-11.940 23.85-32.31 37.27a80 80 0 0 1-45.07 13.42q-24.28 0-41.37-11.82a74 74 0 0 1-15.83-14.75 161 161 0 0 1-17.09 12.95q-20.79 13.62-47.130 13.62-36.22 0-53.71-32.06-10.12-18.53-14.37-43.38a140 140 0 0 1-22.05 1.7 118 118 0 0 1-34.17-4.8q-11.94 18.83-26.34 38.86-16.47 22.85-28.4 31.26a46 46 0 0 1-27.16 8.42q-16.89 0-26.55-12.83a51 51 0 0 1-7.43-15.14 186 186 0 0 1-16.64 13.94q-18.94 14.03-36.63 14.03a39 39 0 0 1-24.9-9.02q-11.33-9.02-17.09-24.64-21.4 33.66-53.91 33.66-25.53 0-40.75-18.04t-15.23-47.28a127.5 127.5 0 0 1 15.22-60.7 143 143 0 0 1 4.8-8.32 249 249 0 0 1-34.84-4.3q-28.82 59.7-69.36 99.17t-80.05 39.47q-36.22 0-54.33-37.47t-20.58-100.38q-24.7 69.73-55.77 103.79t-66.06 34.06q-39.52 0-59.69-47.88T0 201.96q0-58.9 10.7-129.43 2.88-20.03 10.5-27.85t24.08-7.81q12.35 0 19.14 5.2t6.79 19.24q0 2.8-.82 10.82-12.35 82.15-12.35 139.85 0 53.7 9.47 82.95t25.52 29.25q14.4 0 34.78-29.45t40.54-87.36T202.5 69.33q3.29-18.43 12.14-25.45t24.08-7.01q12.75 0 18.73 5.4t5.97 16.24a48 48 0 0 1-.83 10.01 750 750 0 0 0-11.52 130.64q0 44.48 3.09 70.93t11.930 40.27 25.72 13.82q19.76 0 44.05-29.05t44.45-72.33q-25.11-15.23-37.87-39.47t-12.76-55.9 10.09-53.5 27.57-32.66a72.5 72.5 0 0 1 38.9-10.82q26.34 0 41.78 18.44t15.44 50.49q0 45.29-20.17 100.58 20.99 3.6 49.4 3.6a31 31 0 0 1 7.26.79q23.83-15.2 50.35-15.2 9.05 0 12.15 3.4t5.14 12.22a100 100 0 0 1 18.11-1.6q20.16 0 20.17 14.03 0 8.41-6.17 40.07-9.48 46.09-9.47 64.12 0 6 3.09 9.61a10 10 0 0 0 8.02 3.61q7.81 0 18.93-9.82a257 257 0 0 0 19.33-19.66q-3.28-43.61-3.28-77.91v-14.04q.4-13.22 7.4-18.43t21-5.2q10.7 0 15.85 4.6t5.14 15.42q0 46.09 5.76 119.82 24.7-35.66 37.04-56.9-6.17-11.62-6.17-27.65a60 60 0 0 1 6.17-26.45 56 56 0 0 1 16.88-20.83 39.5 39.5 0 0 1 24.28-8.02q11.94 0 19.35 8.22t7.4 23.84q0 18.03-9.87 41.27a244 244 0 0 0 28.43-3.54q.55-47.3 12.93-107.06 12.97-62.5 38.28-107.39T926.5 0q19.76 0 31.07 17.83t11.32 51.1q0 47.69-27.16 110.6t-73.68 124.62q2.88 16.43 9.47 23.44t17.29 7.01a48.6 48.6 0 0 0 29.63-9.42 116 116 0 0 0 9.81-8.26 104 104 0 0 1-2.4-22.39q0-30.45 11.73-54.3t31.89-37.27a80 80 0 0 1 45.28-13.42q24.29 0 41.57 11.82a73.3 73.3 0 0 1 25.93 31.06 100 100 0 0 1 8.65 41.27q0 30.46-11.94 54.3M408.72 83.95q-4.53-7.81-12.35-7.81-11.11 0-18.1 12.62t-7 35.87q0 39.27 25.92 58.1 16.06-44.88 16.05-74.14 0-16.82-4.52-24.64m115.45 155.08q-14.61 12.23-23.25 32.26a106 106 0 0 0-8.64 42.47q0 12.43 5.14 18.44t14.2 6 17.29-10.41 11.93-27.65l15.23-73.73q-17.28.4-31.9 12.62m387.51-82.95q17.29-47.08 17.29-85.95 0-30.45-11.530-30.46-9.47 0-21.4 33.26t-20.99 82.55a582 582 0 0 0-9.88 94.57q29.22-46.88 46.51-93.97m125.53 87.96q-8.23-11.21-19.75-11.22-14.82 0-24.49 14.63t-9.68 43.47q0 22.84 8.24 33.66 8.22 10.820 20.58 10.82 13.98 0 23.66-14.82t9.68-43.28q0-22.03-8.24-33.26');
const col=c=>new THREE.Color(c).convertSRGBToLinear();
const K='#0b0b0b',WH='#FFFFFF',C={grape:'#7B4DFF',gum:'#FF5DBE',lemon:'#F4EE7B',lime:'#38C36B',sky:'#2E9BF0',tang:'#FF7A3D',ink:K,cream:'#F7F2E8'};
// ---------- environment (soft studio) ----------
const pm=new THREE.PMREMGenerator(R);
const es=new THREE.Scene();{const g=new THREE.SphereGeometry(20,32,16);const cs=[];const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i)/20;const c=new THREE.Color().lerpColors(new THREE.Color('#5c5c62'),new THREE.Color('#cfcfd4'),(y+1)/2);cs.push(c.r,c.g,c.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(cs,3));es.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide})));
 const pl=(x,y,z,w,h,c)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)};
 pl(0,12,6,14,6,'#ffffff');pl(-12,4,4,6,10,'#ffe9f6');pl(12,2,2,6,10,'#e6f3ff');pl(0,-6,14,10,3,'#fff6c8')}
const ENV=pm.fromScene(es,.03).texture;
// ---------- helpers ----------
function rr(w,h,r){const s=new THREE.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
function faceGeo(shape,w,h){const g=new THREE.ShapeGeometry(shape,14);const p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)+w/2)/w,(p.getY(i)+h/2)/h);return g}
const plastic=(c,o={})=>new THREE.MeshPhysicalMaterial(Object.assign({color:col(c),roughness:.3,metalness:0,clearcoat:.7,clearcoatRoughness:.18,envMapIntensity:.85},o));
const POL={scallop:t=>1+.1*Math.cos(12*t),flower:t=>.74+.26*Math.abs(Math.cos(3.5*t)),burst:t=>{const k=Math.cos(16*t);return 1-.2*(1-Math.sign(k)*Math.pow(Math.abs(k),.35))/2},star:t=>{const k=Math.cos(5*t);return .62+.38*((Math.sign(k)*Math.pow(Math.abs(k),.5))+1)/2},blob:t=>1+.09*Math.sin(3*t)+.06*Math.cos(5*t+1)};
function polarShape(fn,R,N=200){const s=new THREE.Shape();for(let i=0;i<N;i++){const t=i/N*Math.PI*2,r=fn(t)*R;i?s.lineTo(r*Math.cos(t),r*Math.sin(t)):s.moveTo(r*Math.cos(t),r*Math.sin(t))}s.closePath();return s}
const GEO={};
function puffyGeo(k){if(GEO[k])return GEO[k];const g=new THREE.ExtrudeGeometry(polarShape(POL[k],.42),{depth:.04,bevelEnabled:true,bevelThickness:.2,bevelSize:.1,bevelSegments:7,curveSegments:24});g.center();g.computeVertexNormals();return GEO[k]=g}
function puffy(k,c,s=1){const m=new THREE.Mesh(puffyGeo(k),plastic(c,{roughness:.38,clearcoat:.5}));m.scale.setScalar(s);return m}
function squiggle(c,s=1,len=3,amp=.35,turns=2.2){const pts=[];for(let i=0;i<=60;i++){const u=i/60;pts.push(new THREE.Vector3((u-.5)*len,Math.sin(u*Math.PI*2*turns)*amp,Math.cos(u*Math.PI*2*turns)*amp*.25))}const cu=new THREE.CatmullRomCurve3(pts);const g=new THREE.TubeGeometry(cu,160,.13,18,false);const grp=new THREE.Group();const mat=plastic(c);grp.add(new THREE.Mesh(g,mat));const cap=new THREE.SphereGeometry(.13,18,12);[0,1].forEach(u=>{const m=new THREE.Mesh(cap,mat);m.position.copy(cu.getPoint(u));grp.add(m)});grp.scale.setScalar(s);return grp}
function donut(c,s=1){const m=new THREE.Mesh(new THREE.TorusGeometry(.42,.2,28,60),plastic(c));m.scale.setScalar(s);return m}
function ball(c,s=1){const m=new THREE.Mesh(new THREE.SphereGeometry(.4,40,28),plastic(c));m.scale.setScalar(s);return m}
function pill(c,s=1){const pts=[];const r=.24,h=.5;for(let i=0;i<=12;i++){const a=-Math.PI/2+i/12*Math.PI/2;pts.push(new THREE.Vector2(Math.cos(a)*r,Math.sin(a)*r-h/2))}for(let i=0;i<=12;i++){const a=i/12*Math.PI/2;pts.push(new THREE.Vector2(Math.cos(a)*r,Math.sin(a)*r+h/2))}const m=new THREE.Mesh(new THREE.LatheGeometry(pts,40),plastic(c));m.scale.setScalar(s);return m}
// ---------- canvas textures ----------
function stickerPath(x,fn,cx,cy,R,rot=0){x.beginPath();for(let i=0;i<=200;i++){const t=i/200*Math.PI*2,r=fn(t)*R;const X=cx+r*Math.cos(t+rot),Y=cy+r*Math.sin(t+rot);i?x.lineTo(X,Y):x.moveTo(X,Y)}x.closePath()}
function drawSticker(x,k,cx,cy,R,fill,rot=0){x.save();x.shadowColor='rgba(20,10,30,.28)';x.shadowBlur=R*.18;x.shadowOffsetY=R*.06;stickerPath(x,POL[k],cx,cy,R,rot);x.lineJoin='round';x.lineWidth=R*.14;x.strokeStyle='#fff';x.stroke();x.restore();x.save();stickerPath(x,POL[k],cx,cy,R,rot);x.fillStyle=fill;x.fill();x.clip();const g=x.createRadialGradient(cx-R*.35,cy-R*.4,R*.05,cx,cy,R*1.1);g.addColorStop(0,'rgba(255,255,255,.45)');g.addColorStop(.5,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(cx-R*1.5,cy-R*1.5,R*3,R*3);x.restore()}
function logo(x,X,Y,w,fill){x.save();x.translate(X,Y);const s=w/1096.9;x.scale(s,s);x.fillStyle=fill;x.fill(LOGO);x.restore()}
function nfc(x,X,Y,s,c){x.save();x.strokeStyle=c;x.lineWidth=s*.12;x.lineCap='round';for(let i=1;i<=3;i++){x.beginPath();x.arc(X,Y,s*.28*i,-Math.PI/4,Math.PI/4);x.stroke()}x.restore()}
function wavy(x,y,W,amp,c,lw,a=.45){x.save();x.globalAlpha=a;x.strokeStyle=c;x.lineWidth=lw;x.lineCap='round';x.beginPath();for(let X=-10;X<=W+10;X+=6){const Y=y+Math.sin(X/W*Math.PI*4)*amp;X===-10?x.moveTo(X,Y):x.lineTo(X,Y)}x.stroke();x.restore()}
function qr(x,X,Y,S,c){let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const n=21,u=S/n;x.fillStyle=c;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const f=(i<7&&j<7)||(i<7&&j>13)||(i>13&&j<7);if(f){const a=i%14,b=j%14;const ring=(a===0||a===6||b===0||b===6||(a>=2&&a<=4&&b>=2&&b<=4));if(ring)x.fillRect(X+j*u,Y+i*u,u+.5,u+.5)}else if(rnd()>.52)x.fillRect(X+j*u,Y+i*u,u+.5,u+.5)}}
function tex(cv){const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;t.anisotropy=R.capabilities.getMaxAnisotropy();return t}
function txt(x,s,X,Y,size,w,c,align){x.font=`${AR&&w===600?700:w} ${AR?size:Math.round(size*.74)}px ${FONT}`;x.fillStyle=c;x.textAlign=align||(AR?'right':'left');x.direction=AR?'rtl':'ltr';x.fillText(s,X,Y)}
function cardFront(o,name,role){const W=1024,H=646,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');x.fillStyle=o.c1;x.fillRect(0,0,W,H);
 const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'rgba(255,255,255,.16)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.08)');x.fillStyle=g;x.fillRect(0,0,W,H);
 const sx=AR?W*.2:W*.8;drawSticker(x,o.sh,sx,H*.2,190,o.c2,.3);drawSticker(x,'star',AR?W*.38:W*.62,H*.52,60,o.k==='lemon'?C.grape:C.lemon,.2);
 wavy(x,H*.6,W,22,o.ink,9);logo(x,AR?W-64-250:64,64,250,o.ink);
 nfc(x,AR?70:W-90,H-92,70,o.ink);
 txt(x,name||' ',AR?W-64:64,H-118,AR?80:70,800,o.ink);txt(x,(role||'').toUpperCase(),AR?W-64:64,H-62,AR?36:28,700,o.ink);
 return cv}
function cardBack(o){const W=1024,H=646,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');x.fillStyle=o.c2;x.fillRect(0,0,W,H);
 for(let i=0;i<5;i++)wavy(x,90+i*120,W,26,o.c1,22,.5);
 x.fillStyle='#fff';x.strokeStyle=K;x.lineWidth=6;x.beginPath();x.roundRect?x.roundRect(W/2-190,H/2-210,380,380,40):x.rect(W/2-190,H/2-210,380,380);x.fill();x.stroke();qr(x,W/2-150,H/2-170,300,K);
 txt(x,'wavlo.co/laila',W/2,H-42,34,700,K,'center');return cv}
function badgeTex(o,nm,rl){const W=560,H=800,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');x.fillStyle=o.c;x.fillRect(0,0,W,H);drawSticker(x,o.sh,W*.82,H*.1,150,o.c2,.2);wavy(x,H*.62,W,18,K,8,.3);
 x.fillStyle='#fff';x.beginPath();x.roundRect?x.roundRect(W/2-70,40,140,30,15):x.rect(W/2-70,40,140,30);x.fill();
 x.save();x.beginPath();x.arc(W/2,300,150,0,7);x.fillStyle='#fff';x.fill();x.beginPath();x.arc(W/2,300,136,0,7);x.clip();if(PHOTO.naturalWidth)x.drawImage(PHOTO,W/2-136,164,272,272);x.restore();
 txt(x,nm,W/2,560,AR?70:58,800,K,'center');txt(x,rl,W/2,612,AR?34:26,700,K,'center');logo(x,W/2-90,680,180,K);return cv}
function phoneScreen(prof,cover){const W=600,H=1300,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
 if(!prof){const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,C.grape);g.addColorStop(1,C.gum);x.fillStyle=g;x.fillRect(0,0,W,H);drawSticker(x,'flower',W*.85,H*.12,140,C.lemon,.2);drawSticker(x,'burst',W*.1,H*.86,120,C.sky);
  txt(x,'9:41',W/2,330,150,800,'#fff','center');txt(x,T('Sunday, 13 December','الأحد ١٣ ديسمبر'),W/2,400,AR?40:32,600,'#fff','center');
  x.fillStyle='rgba(255,255,255,.92)';x.beginPath();x.roundRect?x.roundRect(40,820,W-80,150,40):x.rect(40,820,W-80,150);x.fill();nfc(x,AR?W-110:110,895,60,C.grape);txt(x,T('Hold near a Wavlo card','قرّب بطاقة وافلو'),AR?W-170:170,885,AR?40:32,800,K);txt(x,T('Ready to read NFC','جاهز لقراءة NFC'),AR?W-170:170,930,AR?30:24,500,'#625B6B');return cv}
 x.fillStyle='#F7F2E8';x.fillRect(0,0,W,H);x.fillStyle=cover||C.grape;x.fillRect(0,0,W,380);drawSticker(x,'flower',AR?60:W-60,40,170,C.lemon,.2);drawSticker(x,'burst',AR?W-300:300,300,70,C.gum);wavy(x,170,W,20,'#fff',8,.5);
 x.save();x.beginPath();x.arc(AR?W-140:140,400,108,0,7);x.fillStyle='#F7F2E8';x.fill();x.beginPath();x.arc(AR?W-140:140,400,96,0,7);x.clip();if(PHOTO.naturalWidth)x.drawImage(PHOTO,(AR?W-140:140)-96,304,192,192);x.restore();
 const X=AR?W-44:44;txt(x,T('Laila Mansour','ليلى منصور'),X,590,AR?76:62,800,K);txt(x,T('Creative director · Cairo','مديرة إبداعية · القاهرة'),X,640,AR?34:28,500,'#625B6B');
 const pillR=(px,py,w,h,f,t,tc)=>{x.fillStyle=f;x.strokeStyle=K;x.lineWidth=4;x.beginPath();x.roundRect?x.roundRect(px,py,w,h,h/2):x.rect(px,py,w,h);x.fill();x.stroke();txt(x,t,px+w/2,py+h/2+11,AR?34:28,700,tc,'center')};
 pillR(44,690,300,84,K,T('Save contact','حفظ جهة الاتصال'),'#F7F2E8');pillR(360,690,196,84,C.lemon,T('Exchange','تبادل'),K);
 [['Instagram',C.gum],['LinkedIn',C.sky],['Behance',C.lemon],['WhatsApp',C.lime]].forEach(([l,c],i)=>{const y=810+i*112;x.fillStyle='#fff';x.strokeStyle=K;x.lineWidth=4;x.beginPath();x.roundRect?x.roundRect(44,y,W-88,92,30):x.rect(44,y,W-88,92);x.fill();x.stroke();x.fillStyle=c;x.beginPath();x.arc(AR?W-96:96,y+46,22,0,7);x.fill();x.stroke();txt(x,l,AR?W-136:136,y+56,30,700,K)});
 return cv}
// ---------- objects ----------
const CW=3.37,CH=2.125,CR=.2,CD=.035;
const CARD_SH=rr(CW,CH,CR),CARD_BODY=new THREE.ExtrudeGeometry(rr(CW-.04,CH-.04,CR-.02),{depth:CD,bevelEnabled:true,bevelThickness:.012,bevelSize:.02,bevelSegments:3,curveSegments:14});CARD_BODY.translate(0,0,-CD/2);
const CARD_FACE=faceGeo(CARD_SH,CW,CH);
function makeCard(o,name,role,fin='gloss'){const g=new THREE.Group();const edge=plastic(o.c1);const fm=plastic('#ffffff',{map:tex(cardFront(o,name,role))});const bm=plastic('#ffffff',{map:tex(cardBack(o))});
 const body=new THREE.Mesh(CARD_BODY,edge);const f=new THREE.Mesh(CARD_FACE,fm);f.position.z=CD/2+.013;const b=new THREE.Mesh(CARD_FACE,bm);b.rotation.y=Math.PI;b.position.z=-CD/2-.013;g.add(body,f,b);g.userData={o,edge,fm,bm,f,b};setFinish(g,fin);return g}
function setFinish(g,fin){const P={gloss:{roughness:.22,metalness:0,clearcoat:1,clearcoatRoughness:.08},matte:{roughness:.78,metalness:0,clearcoat:0,clearcoatRoughness:.5},metal:{roughness:.26,metalness:.65,clearcoat:.6,clearcoatRoughness:.15}}[fin];[g.userData.edge,g.userData.fm,g.userData.bm].forEach(m=>{Object.assign(m,P);m.needsUpdate=true})}
function retexture(g,o,name,role){const u=g.userData;u.o=o;u.edge.color.copy(col(o.c1));u.fm.map.dispose();u.bm.map.dispose();u.fm.map=tex(cardFront(o,name,role));u.bm.map=tex(cardBack(o));u.fm.needsUpdate=u.bm.needsUpdate=true}
function makePhone(bodyColor=K){const g=new THREE.Group();const W=1.55,H=3.2;const body=new THREE.ExtrudeGeometry(rr(W-.08,H-.08,.26),{depth:.1,bevelEnabled:true,bevelThickness:.05,bevelSize:.04,bevelSegments:5,curveSegments:16});body.translate(0,0,-.05);
 g.add(new THREE.Mesh(body,plastic(bodyColor,{roughness:.25,clearcoat:1})));
 const sw=W-.16,shh=H-.16;const sg=faceGeo(rr(sw,shh,.2),sw,shh);const sm=new THREE.MeshBasicMaterial({map:tex(phoneScreen(false))});sm.toneMapped=false;const s=new THREE.Mesh(sg,sm);s.position.z=.101;g.add(s);
 const notch=new THREE.Mesh(new THREE.ShapeGeometry(rr(.42,.1,.05)),new THREE.MeshBasicMaterial({color:0x111111}));notch.position.set(0,H/2-.2,.103);g.add(notch);
 const gl=new THREE.Mesh(sg,new THREE.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.08,roughness:.05,clearcoat:1}));gl.position.z=.104;g.add(gl);
 g.userData={sm,lock:sm.map,prof:tex(phoneScreen(true))};return g}
function rings(c){const g=new THREE.Group();for(let i=0;i<3;i++){const m=new THREE.Mesh(new THREE.TorusGeometry(.5,.035,12,64),new THREE.MeshBasicMaterial({color:col(c),transparent:true,opacity:0}));g.add(m)}g.userData.t=0;return g}
function animRings(g,p){g.children.forEach((m,i)=>{const q=(p-i*.18);const v=q>0&&q<1?q:0;m.scale.setScalar(.4+v*2.2);m.material.opacity=v>0?(1-v)*.9:0})}
function contactShadow(w=4,h=1.2,o=.35){const cv=document.createElement('canvas');cv.width=cv.height=128;const x=cv.getContext('2d');const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(30,15,50,1)');g.addColorStop(1,'rgba(30,15,50,0)');x.fillStyle=g;x.fillRect(0,0,128,128);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),transparent:true,opacity:o,depthWrite:false}));m.rotation.x=-Math.PI/2;return m}

const COLS=CARDS;
function cardFront(o,name,role){const W=1024,H=646,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');
 if(o.m){const g=x.createLinearGradient(0,0,W,H);[0,.32,.56,.8].forEach((s,i)=>g.addColorStop(s,o.m[i]));g.addColorStop(1,o.m[0]);x.fillStyle=g;x.fillRect(0,0,W,H);for(let y=0;y<H;y+=3){x.fillStyle=`rgba(${y%2?'255,255,255':'0,0,0'},${.02+((y*37)%7)*.006})`;x.fillRect(0,y,W,1.5)}
  x.save();x.beginPath();x.rect(0,0,W,H);x.clip();for(let i=0;i<5;i++)wavy(x,H*.5+i*26,W,30,o.ink,2.5,.2);x.restore()}
 else{x.fillStyle=o.c1;x.fillRect(0,0,W,H);const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'rgba(255,255,255,.1)');g.addColorStop(.6,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.1)');x.fillStyle=g;x.fillRect(0,0,W,H);for(let i=0;i<5;i++)wavy(x,H*.5+i*26,W,30,o.ink,2.5,.22)}
 logo(x,AR?W-314:64,64,250,o.ink);nfc(x,AR?70:W-90,120,70,o.ink);
 txt(x,name||' ',AR?W-64:64,H-112,AR?80:66,800,o.ink);txt(x,role||'',AR?W-64:64,H-58,AR?40:34,600,o.ink);return cv}
function cardBack(o){const W=1024,H=646,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');x.fillStyle=o.c2;x.fillRect(0,0,W,H);for(let i=0;i<5;i++)wavy(x,90+i*120,W,26,o.ink,3,.4);
 x.fillStyle='#fff';x.beginPath();x.roundRect(W/2-190,H/2-210,380,380,40);x.fill();qr(x,W/2-150,H/2-170,300,K);txt(x,'wavlo.co/laila',W/2,H-42,36,700,o.ink,'center');return cv}
/* views */
const views=[];
function view(id,fov=30,z=12,el){el=el||document.getElementById(id);const sc=new THREE.Scene();sc.environment=ENV;const cam=new THREE.PerspectiveCamera(fov,1,.1,100);cam.position.set(0,0,z);
 sc.add(new THREE.HemisphereLight(0xffffff,0x8a8a92,.42));const d=new THREE.DirectionalLight(0xffffff,.42);d.position.set(4,6,7);sc.add(d);const f=new THREE.DirectionalLight(0xffffff,.2);f.position.set(-6,-2,4);sc.add(f);
 const v={el,sc,cam,fb:id==='vCards'?el.closest('.fb'):null,mx:0,my:0,tmx:0,tmy:0,rect:null,update:null};el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();v.tmx=(e.clientX-r.left)/r.width*2-1;v.tmy=(e.clientY-r.top)/r.height*2-1});el.addEventListener('pointerleave',()=>{v.tmx=v.tmy=0});views.push(v);return v}
const ray=new THREE.Raycaster(),hit=(v,e,o)=>{const r=v.el.getBoundingClientRect();ray.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:-((e.clientY-r.top)/r.height*2-1)},v.cam);return ray.intersectObjects(o,true)[0]};
const fitZ=(v,b)=>{const a=v.rect.width/v.rect.height;v.cam.position.z=a<1.05?b*(1.05/a)*.92:b},upp=v=>2*Math.tan(v.cam.fov*Math.PI/360)*v.cam.position.z/v.rect.height,ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,lerp=(a,b,t)=>a+(b-a)*t;
const NM=()=>$('#nm').value,RL=()=>$('#rl').value,NM0=NM(),RL0=RL(),fin=o=>o.m?'metal':'matte';
const SF=setFinish;setFinish=function(g,f){if(f==='metal'){[g.userData.edge,g.userData.fm,g.userData.bm].forEach(m=>{Object.assign(m,{roughness:.5,metalness:.22,clearcoat:.3,clearcoatRoughness:.35});m.needsUpdate=true})}else{SF(g,f);if(f==='gloss')[g.userData.edge,g.userData.fm,g.userData.bm].forEach(m=>Object.assign(m,{roughness:.32,clearcoat:.6,clearcoatRoughness:.22}))}};
/* hero: the card sits in the sentence */
{const v=view('',26,14,$('#top')),gap=innerWidth<=700?$('#gap2'):$('#gap'),card=makeCard(CARDS[HERO[aud][0]],NM0,RL0,fin(CARDS[HERO[aud][0]]));v.sc.add(card);
 let ry=-.4,vy=0,rx=.16,drag=false,lx=0,mv=0,cur=HERO[aud][0],q=null;
 onHero=i=>{if(i===cur)return;cur=i;vy=11;clearTimeout(q);q=setTimeout(()=>{retexture(card,CARDS[i],NM0,RL0);setFinish(card,fin(CARDS[i]))},130)};
 v.el.addEventListener('pointerdown',e=>{if(e.target.closest('a,button')||!hit(v,e,[card]))return;drag=true;lx=e.clientX;mv=0});addEventListener('pointermove',e=>{if(!drag)return;const d=(e.clientX-lx)*.011;lx=e.clientX;mv+=Math.abs(d);ry+=d;vy=d*40});const up=()=>{if(drag&&mv<.04)vy=9;drag=false};addEventListener('pointerup',up);addEventListener('pointercancel',up);
 v.update=(t,dt)=>{const u=upp(v),r=v.rect,g=gap.getBoundingClientRect(),small=r.width<700,X=(g.left+g.width/2-r.left-r.width/2)*u,Y=-(g.top+g.height/2-(small?0:g.width*(AR?.12:.19))-r.top-r.height/2)*u,w=(small?Math.min(r.width*.66,300):g.width*.84)*u;
  if(!drag){ry+=vy*dt;vy*=Math.exp(-dt*2.6);if(Math.abs(vy)<1.6){const h=Math.round((ry+.35)/(Math.PI*2))*Math.PI*2-.35+v.mx*.5+Math.sin(t*.7)*.12;ry+=(h-ry)*Math.min(1,dt*3)}}
  const q=heroIn.p,Yc=-(innerHeight*.46-r.top-r.height/2)*u;card.scale.setScalar(w/CW*lerp(1.12,1,q));card.position.set(lerp(-(r.left+r.width/2-innerWidth/2)*u,X,q),lerp(Yc,Y,q)+Math.sin(t*1.2)*.05,1);card.rotation.set(rx-v.my*.2,ry+(q-1)*Math.PI*2,-.09*q+Math.sin(t*.8)*.02);
  v.mx+=(v.tmx-v.mx)*.06;v.my+=(v.tmy-v.my)*.06;}}
/* card story: a stack that fans open as it scrolls in */
{const v=view('vFan',26,10),G=new THREE.Group();v.sc.add(G);const D=AR?-1:1,cs=[1,0,3].map((c,i)=>{const m=makeCard(CARDS[c],NM0,RL0,'metal');m.position.z=(i-1)*.22;G.add(m);return m});let k=0,sp=0,h=0;
 v.el.addEventListener('pointerenter',()=>sp=1);v.el.addEventListener('pointerleave',()=>sp=0);
 v.update=(t,dt)=>{fitZ(v,11.2);const r=v.rect,g=ease(cl((innerHeight-r.top-r.height*.25)/(innerHeight*.62)));k=RM?1:k+(g-k)*Math.min(1,dt*6);h+=(sp-h)*Math.min(1,dt*5);const o=k*(1+h*.3);
  [[-.62,-.52,.2],[-.12,.02,.0],[.42,.2,-.15]].forEach(([x,y,z],i)=>{const m=cs[i];m.position.x=D*x*o;m.position.y=y*o+Math.sin(t*1.1+i*.7)*.035;m.rotation.z=D*z*o-(1-k)*.05});
  v.mx+=(v.tmx-v.mx)*.06;v.my+=(v.tmy-v.my)*.06;G.rotation.set(v.my*.14-.04,v.mx*.3-D*.12*(1-k),0)}}
/* showcase */
{const v=view('vCards',26,14),items=CARDS.map(o=>{const c=makeCard(o,NM0,RL0,fin(o));v.sc.add(c);return c}),D=AR?-1:1;let pos=scT;
 v.el.addEventListener('click',e=>{const i=items.findIndex(c=>c.visible&&hit(v,e,[c]));if(i<0)return;i===shown?toStudio():goCard(i)});
 v.update=(t,dt)=>{pos+=(scT-pos)*Math.min(1,dt*7);const u=upp(v),W=v.rect.width,sm=W<700,w=(sm?W*.72:Math.min(W*.36,520))*u/CW,gx=(sm?W*.72:Math.min(W*.37,540))*u;
  items.forEach((c,i)=>{const d=i-pos,a=Math.abs(d);c.visible=a<2.6;const k=cl(1-a);c.scale.setScalar(w*lerp(.56,1,ease(k)));c.position.set(D*Math.sign(d)*Math.min(a,1)*gx*.98+D*Math.sign(d)*Math.max(0,a-1)*gx*.62,(sm?.05:.03)*v.rect.height*u+Math.sin(t*1.1+i)*.05-cl(a)*.12,-cl(a,0,2)*.6);c.rotation.set(.1+v.my*.12*k,-D*cl(d,-1,1)*.65+k*(v.mx*.35+Math.sin(t*.8)*.1),lerp(D*Math.sign(d)*.12,-.05,k))});
  v.mx+=(v.tmx-v.mx)*.06;v.my+=(v.tmy-v.my)*.06}}
/* studio */
{const v=view('vStudio',28,10.4),card=makeCard(CARDS[S.c],NM(),RL(),fin(CARDS[S.c]));v.sc.add(card);const sh=contactShadow(4.2,1.1,.3);sh.position.y=-1.8;v.sc.add(sh);let ry=-.35,vy=0,drag=false,lx=0,mv=0,fl=0,ft=0;
 onStudio=w=>{const c=CARDS[S.c];if(w!=='fin')retexture(card,c,NM(),RL());setFinish(card,c.m?'metal':S.fin);if(w==='spin')ft+=Math.PI*2;if(w==='text'&&Math.cos(ry+ft)<0)ft+=Math.PI};
 v.el.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;mv=0;v.el.setPointerCapture(e.pointerId)});v.el.addEventListener('pointermove',e=>{if(!drag)return;const d=e.clientX-lx;lx=e.clientX;mv+=Math.abs(d);ry+=d*.012;vy=d*.4});const up=()=>{if(drag&&mv<5)ft+=Math.PI;drag=false};v.el.addEventListener('pointerup',up);v.el.addEventListener('pointercancel',()=>drag=false);
 v.update=(t,dt)=>{fitZ(v,10.4);if(!drag){ry+=vy*dt;vy*=Math.exp(-dt*3)}fl+=(ft-fl)*Math.min(1,dt*6);card.rotation.set(.12+Math.sin(t*.8)*.05,ry+fl+(drag?0:Math.sin(t*.6)*.22),-.04);card.position.y=Math.sin(t*1.2)*.07+.12}}
/* use cards */
function pod(id,b,z=7.2){const v=view(id,30,z),g=b();v.sc.add(g);let sp=0;const h=v.el.parentElement;h.addEventListener('pointerenter',()=>sp=1);h.addEventListener('pointerleave',()=>sp=0);let k=0,a=0;v.update=(t,dt)=>{fitZ(v,z);k+=(sp-k)*dt*3;a+=k*dt*2.6;if(!sp)a+=(Math.round(a/(Math.PI*2))*Math.PI*2-a)*dt*2;g.rotation.y=a+Math.sin(t*.8)*.28;g.position.y=Math.sin(t*1.2)*.06}}
pod('vU1',()=>{const g=new THREE.Group(),c=makeCard(CARDS[2],NM0,T('Product designer','مصممة منتجات'),'metal');c.rotation.set(-.15,0,.12);g.add(c);return g});
pod('vU2',()=>{const g=new THREE.Group();[[0,-.35,.42,-.5,-.2],[3,.25,-.3,.2,.1]].forEach(([i,x,y,z,r])=>{const c=makeCard(CARDS[i],i===3?T('Omar Khaled','عمر خالد'):NM0,T('Sales','المبيعات'),'metal');c.scale.setScalar(.92);c.position.set(x,y,z);c.rotation.z=r;g.add(c)});return g});
pod('vU3',()=>{const g=new THREE.Group(),B=new THREE.ExtrudeGeometry(rr(2.3,1.1,.3),{depth:.24,bevelEnabled:true,bevelThickness:.06,bevelSize:.06,bevelSegments:4});B.rotateX(-Math.PI/2);const m=new THREE.Mesh(B,plastic('#1b1b1d'));m.position.y=-1.5;g.add(m);const W=1.95,H=2.6,cv=document.createElement('canvas');cv.width=600;cv.height=800;const x=cv.getContext('2d');x.fillStyle='#f6f4ee';x.fillRect(0,0,600,800);x.fillStyle='#161617';x.fillRect(0,0,600,230);wavy(x,230,600,20,'#161617',40,1);logo(x,170,56,260,'#fff');txt(x,T('Menu here','المنيو هنا'),300,350,AR?92:80,800,K,'center');qr(x,190,400,220,K);nfc(x,290,712,60,K);
 const pl=new THREE.Group(),pg=new THREE.ExtrudeGeometry(rr(W-.04,H-.04,.16),{depth:.06,bevelEnabled:true,bevelThickness:.02,bevelSize:.02,bevelSegments:3});pg.translate(0,0,-.03);pl.add(new THREE.Mesh(pg,plastic('#fff')));const f=new THREE.Mesh(faceGeo(rr(W,H,.16),W,H),plastic('#fff',{map:tex(cv)}));f.position.z=.055;pl.add(f);pl.position.set(0,-.06,.1);pl.rotation.x=-.16;g.add(pl);g.scale.setScalar(.92);return g},7.7);
/* lanyards */
{const v=view('vTeams',30,13),G=new THREE.Group();v.sc.add(G);const bw=1.95,bh=2.8,sh=rr(bw,bh,.2),bb=new THREE.ExtrudeGeometry(rr(bw-.04,bh-.04,.18),{depth:.05,bevelEnabled:true,bevelThickness:.015,bevelSize:.02,bevelSegments:3});bb.translate(0,0,-.025);const bf=faceGeo(sh,bw,bh);
 const strap=c=>{const cv=document.createElement('canvas');cv.width=128;cv.height=1024;const x=cv.getContext('2d');x.fillStyle=c;x.fillRect(0,0,128,1024);x.save();x.translate(64,0);x.rotate(Math.PI/2);for(let i=0;i<5;i++)logo(x,i*210+20,-30,170,K);x.restore();return tex(cv)};
 function face(p){const W=560,H=804,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');const q=x.createLinearGradient(0,0,W,H);p.m.forEach((c,i)=>q.addColorStop(i/3,c));x.fillStyle=q;x.fillRect(0,0,W,H);for(let i=0;i<4;i++)wavy(x,H*.56+i*16,W,18,K,2.5,.3);x.fillStyle='#fff';x.beginPath();x.roundRect(W/2-65,34,130,26,13);x.fill();x.beginPath();x.arc(W/2,270,150,0,7);x.fill();
  x.save();x.beginPath();x.arc(W/2,270,138,0,7);x.clip();if(p.ph&&PHOTO.naturalWidth)x.drawImage(PHOTO,W/2-138,132,276,276);else{x.fillStyle='#161617';x.fillRect(0,0,W,H);txt(x,p.in,W/2,AR?325:328,170,800,'#fff','center')}x.restore();txt(x,p.nm,W/2,574,AR?92:84,800,K,'center');txt(x,p.rl,W/2,628,AR?46:38,600,K,'center');logo(x,W/2-85,690,170,K);return tex(cv)}
 const bs=[{nm:T('Laila','ليلى'),rl:T('Design','التصميم'),c:'#c39a4e',m:CARDS[0].m,ph:1},{nm:T('Omar','عمر'),in:T('O','ع'),rl:T('Sales','المبيعات'),c:'#b9bbbf',m:CARDS[1].m},{nm:T('Nour','نور'),in:T('N','ن'),rl:T('Engineering','الهندسة'),c:'#c88f7a',m:CARDS[2].m}].map((p,i)=>{const g=new THREE.Group(),L=1.9+(i===1?.75:i*.12);g.position.set((i-1)*2.08,3.6,i===1?.5:0);
  const s=new THREE.Mesh(new THREE.BoxGeometry(.27,L,.02),plastic('#fff',{map:strap('#DDF247'),roughness:.6,clearcoat:0}));s.position.y=-L/2;const c=new THREE.Mesh(new THREE.BoxGeometry(.38,.22,.12),new THREE.MeshStandardMaterial({color:0xd8d8dc,metalness:.8,roughness:.25}));c.position.y=-L-.05;const b=new THREE.Group();b.position.y=-L-.12-bh/2;const f=new THREE.Mesh(bf,plastic('#fff',{map:face(p)}));f.position.z=.045;const k=new THREE.Mesh(bf,plastic(p.c));k.rotation.y=Math.PI;k.position.z=-.045;b.add(new THREE.Mesh(bb,plastic(p.c)),f,k);g.add(s,c,b);g.userData={a:(i-1)*.1,v:0,ph:i*1.7};G.add(g);return g});
 let lm=0;v.update=(t,dt)=>{fitZ(v,12.4);const d=v.tmx-lm;lm=v.tmx;bs.forEach(b=>{const u=b.userData;u.v+=(-14*u.a-1.8*u.v+Math.sin(t*1.3+u.ph)*.3+d*24)*dt;u.a+=u.v*dt;b.rotation.z=u.a;b.rotation.y=Math.sin(t*.8+u.ph)*.3+v.mx*.35});v.mx+=(v.tmx-v.mx)*.05};v.el.addEventListener('click',()=>bs.forEach((b,i)=>b.userData.v+=(i%2?-1:1)*1.5))}
/* loop */
let last=performance.now()/1000,W0=0,H0=0,idle=false;
function loop(now){requestAnimationFrame(loop);const t=now/1000;let dt=Math.min(.05,Math.max(0,t-last));last=t;const W=innerWidth,H=canvas.clientHeight;if(W!==W0||H!==H0){R.setSize(W,H,false);W0=W;H0=H}
 const vis=views.filter(v=>{const r=v.rect=v.el.getBoundingClientRect();return r.bottom>0&&r.top<H&&r.width>2&&r.height>2});if(!vis.length&&idle)return;idle=!vis.length;R.setScissorTest(false);R.clear();R.setScissorTest(true);
 for(const v of vis){v.update(RM?0:t,dt);const r=v.rect;v.cam.aspect=r.width/r.height;v.cam.updateProjectionMatrix();const y=H-r.bottom;R.setViewport(r.left,y,r.width,r.height);const sx=v.fb?(v.fb._x||0):0;R.setScissor(r.left+sx,y,r.width-2*sx,r.height);R.render(v.sc,v.cam)}}
requestAnimationFrame(loop);window.__ready=true;
})();
