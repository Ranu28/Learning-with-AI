// Drawings for the Performance Testing videos. Helpers (T, H, R, L, D, ez, cl, mix, rng) are explained in tools/README.md.
V["why-queues-grow"]={init(){this.r=rng(11);this.q=[];this.out=[];this.next=.2;this.des=[{p:null,t:0},{p:null,t:0}];this.h=[];this.o2=0},
 draw(b,u,dur,t,dt,tot){const S=30,arr=b<2?3:7,two=b>=5&&(b>5||u*dur>.6);this.o2=cl(this.o2+(two?dt*2:0));
  this.next-=dt*S/60*arr;while(this.next<=0){this.q.push({x:1340,y:266});this.next+=.55+.9*this.r()}
  this.des.forEach((d,i)=>{if(i&&!two)return;d.t-=dt*S;if(d.t<=0){if(d.p){d.p.a=1;this.out.push(d.p);d.p=null}if(this.q.length){d.p=this.q.shift();d.t=Math.max(12+Math.max(d.t,-dt*S),1)}else d.t=0}});
  const n=this.q.length,sp=Math.min(50,900/Math.max(1,n));this.q.forEach((p,i)=>{p.x+=((330+i*sp)-p.x)*cl(dt*7);p.y+=(266-p.y)*cl(dt*7)});
  this.des.forEach((d,i)=>{if(d.p){d.p.x+=(255-d.p.x)*cl(dt*14);if(d.p.x<345)d.p.y+=((i?340:216)-d.p.y)*cl(dt*14)}});
  this.out.forEach(p=>{p.x-=dt*260;p.a-=dt*2.2});this.out=this.out.filter(p=>p.a>0);this.h.push([t/tot,n]);
  const over=arr>(two?10:5),col=over?RED:LEAF,m=ez(b==6?u*3:b>6?1:0);
  const desk=(y,al)=>{R(70,y-46,150,92,INK,12,al);T("Cashier",145,y,{z:28,w:700,col:"#fff",a:"center",al:al*(1-m),b:"middle"});T("Server",145,y,{z:28,w:700,col:YEL,a:"center",al:al*m,b:"middle"})};
  const pp=p=>D(p.x,p.y,18,col,p.a??1);this.out.forEach(pp);desk(216,1);desk(340,this.o2);
  this.des.forEach(d=>d.p&&pp(d.p));this.q.forEach(pp);
  const st=(x,l,v,cc)=>{T(l,x,130,{z:22,col:MUTE});H(v,x,170,{z:34,col:cc})};
  T("පෝලිමේ ඉන්න අය",330,334,{z:26,w:700,col:MUTE,al:1-m});T("පෝලිමේ ඉන්න requests",330,334,{z:26,w:700,col:INK,al:m});
  st(330,"විනාඩියකට එන ගාණ",""+arr,over?RED:INK);st(620,"විනාඩියකට පුළුවන් ගාණ",two?"10":"5",INK);st(930,"දැන් බලාගෙන ඉන්න ගාණ",""+n,col);
  const X=70,Y=568,HH=150;L([[X,Y-HH],[X,Y],[1210,Y]],LINE,3);T("වෙලාව යද්දී පෝලිම වෙනස් වෙන හැටි (ඇත්තට වඩා 30 ගුණයක් වේගෙන්)",X+16,Y-HH+14,{z:20,col:MUTE});
  L(this.h.filter((_,i)=>i%3==0).map(([a,v])=>[X+a*1140,Y-Math.min(v,24)/24*(HH-22)]),col,5)}};

V["average-vs-p95"]={init(){const r=rng(5),ix=[...Array(100).keys()];for(let i=99;i;i--){const j=Math.floor(r()*(i+1));[ix[i],ix[j]]=[ix[j],ix[i]]}this.slow=new Set(ix.slice(0,10));let f=0,s=90;this.rank=[...Array(100).keys()].map(i=>this.slow.has(i)?s++:f++)},
 draw(b,u,dur){const s=u*dur,srt=b<4?0:b>4?1:ez(u*1.6),X=110,Y=540,bw=10.6,hh=v=>v/8.2*330;
  for(let i=0;i<100;i++){const sl=this.slow.has(i),gx=165+(i%20)*50,gy=205+Math.floor(i/20)*58,bx=X+this.rank[i]*bw+bw/2,v=sl?8.2:.2,h=hh(v);
   const kn=sl?(b>=2):(b>=1),app=b?1:cl(s*2.2-i*.012);let col=kn?(sl?RED:LEAF):"#B8C5BD";
   const pop=kn&&b==(sl?2:1)?1+.25*Math.sin(Math.PI*cl(s*2)):1;
   if(srt<1){const x=mix(gx,bx,srt),y=mix(gy,Y-h/2,srt),w=mix(34*pop,bw-3,srt),H2=mix(34*pop,h,srt);R(x-w/2,y-H2/2,w,H2,col,Math.min(w,H2)/2,app)}else R(bx-(bw-3)/2,Y-h,bw-3,h,col,3)}
  if(b==1)T("90 දෙනෙක්: තත්පර 0.2",640,545,{z:34,w:700,col:LEAF,a:"center",al:cl(s*2)});
  if(b==2)T("10 දෙනෙක්: තත්පර 8.2",640,545,{z:34,w:700,col:RED,a:"center",al:cl(s*2)});
  if(b==3){T("(90 × 0.2 + 10 × 8.2) ÷ 100  =",590,552,{z:32,a:"right",al:cl(s*2),col:MUTE});H("average එක තත්පර 1.0",620,553,{z:34,al:cl(s*2-1)})}
  if(srt==1){L([[X-8,Y],[X+1068,Y]],INK,3);T("වේගවත්ම",X,Y+32,{z:22,col:MUTE});T("හෙමින්ම",X+1060,Y+32,{z:22,col:MUTE,a:"right"});
   const ay=Y-hh(1);L([[X,ay],[X+1060,ay]],MUTE,2.5,[8,8]);T("average තත්පර 1.0: මෙතන කවුරුවත් නෑ",X+8,ay-12,{z:24,col:MUTE,w:600});
   const mk=(r,l,v,cc,al,ty)=>{const x=X+r*bw-bw/2;g.save();g.globalAlpha=al;L([[x,Y],[x,ty+14]],cc,3.5);H(l,x-14,ty+10,{z:40,col:cc,a:"right"});T(v,x-14,ty+46,{z:28,w:700,col:cc,a:"right"});g.restore()};
   if(b>=5)mk(50,"p50","තත්පර 0.2",LEAF,b>5?1:cl(s*2),280);if(b>=6)mk(95,"p95","තත්පර 8.2",RED,b>6?1:cl(s*2),150)}}};

const SH=[["Smoke","මේක වැඩ කරනවද?",LEAF,[[0,0],[.05,.07],[.95,.07],[1,0]]],["Load","කාර්යබහුල දවසකට ඔරොත්තු දෙනවද?",SKY,[[0,0],[.2,.7],[.8,.7],[1,0]]],
["Stress","Peak එකට උඩින් ගියොත් මොකද වෙන්නේ?","#C77A12",[[0,0],[.15,.7],[.3,.7],[.45,.95],[.6,.95],[.72,1.15],[.86,1.15],[1,0]]],["Spike","එකපාරටම එන සෙනඟකට ඔරොත්තු දෙනවද?",RED,[[0,.2],[.35,.2],[.4,1.25],[.55,1.25],[.6,.2],[1,.2]]],
["Soak","පැය ගාණකට පස්සෙත් හොඳට වැඩ කරනවද?",SKY,[[0,0],[.05,.55],[.96,.55],[1,0]]],["Volume","Data ගොඩක් වැඩි වුණාට ඔරොත්තු දෙනවද?",LEAF,null],["Scalability","Servers වැඩි කළාම වැඩක් වෙනවද?",SKY,null],["Breakpoint","හරියටම කැඩෙන්නේ කොතනදිද?",RED,[[0,0],[.93,1.3]]]];
function part(p,t){const o=[p[0]];for(let i=1;i<p.length;i++){if(p[i][0]<=t)o.push(p[i]);else{const k=(t-p[i-1][0])/(p[i][0]-p[i-1][0]);if(k>0)o.push([t,mix(p[i-1][1],p[i][1],k)]);break}}return o}
function shape(k,x,y,w,h,t,lw){const [n,,col,p]=SH[k],Y=v=>y+h-v/1.4*h,XX=v=>x+v*w;L([[x,y],[x,y+h],[x+w,y+h]],LINE,lw*.6);
 if(p){L([[x,Y(.7)],[x+w,Y(.7)]],MUTE,lw*.4,[lw*1.6,lw*1.6]);const q=part(p,t);if(q.length>1){g.save();g.globalAlpha=.16;g.fillStyle=col;g.beginPath();g.moveTo(XX(q[0][0]),y+h);q.forEach(a=>g.lineTo(XX(a[0]),Y(a[1])));g.lineTo(XX(q.at(-1)[0]),y+h);g.fill();g.restore();L(q.map(a=>[XX(a[0]),Y(a[1])]),col,lw)}
  if(k==7&&t>=.93){const s=lw*2.4,X0=XX(.93),Y0=Y(1.3);L([[X0-s,Y0-s],[X0+s,Y0+s]],col,lw);L([[X0-s,Y0+s],[X0+s,Y0-s]],col,lw)}}
 if(k==5){[.12,.25,.42,.62,.88,1.2].forEach((v,i)=>{const a=ez(t*7-i);if(a>0)R(XX(.06+i*.155),Y(v*a),w*.105,v*a/1.4*h,LEAF,lw*.6,.55)});L([[x,Y(.35)],[XX(cl(t*1.3)),Y(.35)]],SKY,lw)}
 if(k==6){const s=[[0,.35],[.25,.35],[.2501,.65],[.5,.65],[.5001,.95],[.75,.95],[.7501,1.25],[1,1.25]];for(let i=0;i<4;i++)if(t>i*.25)for(let j=0;j<=i;j++)R(XX(.05+i*.25),Y(.13+j*.15),w*.15,.11/1.4*h,MUTE,lw*.5,.6);L(part(s,t).map(a=>[XX(a[0]),Y(a[1])]),SKY,lw)}}
V["eight-test-types"]={init(){},draw(b,u,dur){const k=b-1;
 if(b==0){L([[90,130],[90,430],[760,430]],LINE,4);const a=ez(u*1.6);L([[90,280],[90+670*a,280]],MUTE,3,[10,10]);T("බලාපොරොත්තු වෙන peak එක",770,288,{z:26,w:600,col:MUTE,al:cl(u*3-.8)});T("users ගාණ",106,150,{z:26,w:600,col:MUTE});T("කාලය",770,438,{z:26,w:600,col:MUTE})}
 else if(b<=8){const a=cl(u*dur/.3);shape(k,90,130,670,300,ez(u*1.25),7);g.save();g.globalAlpha=a;H(SH[k][0],815,215,{z:46,col:INK});const ws=SH[k][1].split(" ");let l=[""];for(const w of ws){const t=l.at(-1)?l.at(-1)+" "+w:w;if(t.length>20)l.push(w);else l[l.length-1]=t}l.forEach((q,i)=>T(q,815,265+i*40,{z:31,col:MUTE}));
  if(k==5){R(815,365,24,24,LEAF,5,.55);T("data",850,386,{z:24,col:MUTE});R(935,374,34,7,SKY,3);T("users",980,386,{z:24,col:MUTE})}if(k==6){R(815,365,24,24,MUTE,5,.6);T("servers",850,386,{z:24,col:MUTE});R(955,374,34,7,SKY,3);T("users",1000,386,{z:24,col:MUTE})}g.restore()}
 const big=b==9?ez(u*2.2):0;for(let i=0;i<8;i++){const x0=60+i*146,y0=470,w0=126,h0=70,x1=70+(i%4)*292,y1=125+Math.floor(i/4)*232,w1=250,h1=150;const x=mix(x0,x1,big),y=mix(y0,y1,big),w=mix(w0,w1,big),h=mix(h0,h1,big);
  if(b==9&&i==0){g.save();g.globalAlpha=big;g.strokeStyle=YEL;g.lineWidth=8;g.beginPath();g.roundRect(x-14,y-18,w+28,h+66,16);g.stroke();g.restore()}
  if(i<k||b==9)shape(i,x,y,w,h,1,mix(3,4.5,big));else L([[x,y],[x,y+h],[x+w,y+h]],LINE,2);
  T(SH[i][0],x,y+h+mix(26,34,big),{z:mix(20,26,big),w:i==k?800:600,col:i==k||b==9?INK:MUTE})}}};

V["find-the-bottleneck"]={init(){const r=rng(3);this.s=[{q:[],a:0,n:"Web servers",c:500,x:300},{q:[],a:0,n:"App servers",c:300,x:640},{q:[],a:0,n:"Database",c:100,x:980}];this.back=[];this.k=0;this.out=0;
  this.more=0;for(let i=0;i<8;i++)this.back.push({t:-i*.3-.2,x:60,y:300})},
 draw(b,u,dur,t,dt){const s=this.s,sec=u*dur;if(b==2&&!this.more){this.more=1;for(let i=0;i<34;i++)this.back.push({t:-i*.07-.1,x:60,y:300})}const want=[b>=3&&(b>3||sec>1.2)?1000:500,300,b>=4&&(b>4||sec>1)?400:100];
  s.forEach((m,i)=>{m.c+= (want[i]-m.c)*cl(dt*5);if(Math.abs(m.c-want[i])<1)m.c=want[i];m.a+=dt*want[i]/25;if(!m.q.length)m.a=Math.min(m.a,1);while(m.a>=1&&m.q.length){const h=m.q[0];if(Math.abs(h.x-h.tx)>40)break;m.a-=1;m.q.shift();h.w=0;if(i<2){s[i+1].q.push(h)}else{h.t=1.15;h.ret=1;this.back.push(h)}}});
  this.back.forEach(p=>{p.t+=p.ret?-dt:dt});this.back=this.back.filter(p=>{if(p.ret?p.t<=0:p.t>=0){if(p.ret){p.x=60;p.y=300}p.ret=0;s[0].q.push(p);return false}return true});
  const hh=v=>60+v*.27,lim=want.indexOf(Math.min(...want)),show=b>=2;
  s.forEach((m,i)=>{const h=hh(m.c),col=show&&i==lim?RED:INK;m.q.forEach((p,j)=>{const cN=5,cx=Math.floor(j/cN),cy=cx%2?cN-1-j%cN:j%cN;p.tx=m.x-24-cx*22;p.ty=300+(cy-2)*24;p.x+=(p.tx-p.x)*cl(dt*9);p.y+=(p.ty-p.y)*cl(dt*9)});
   R(m.x,300-h/2,170,h,col,14);T(m.n,m.x+85,300-h/2-18,{z:27,w:700,col,a:"center"});if(b>=1){H(Math.round(m.c).toLocaleString("en-US"),m.x+85,300,{z:36,col:"#fff",a:"center"});T("තත්පරයට",m.x+85,328,{z:21,col:"#fff",a:"center",al:.9})}});
  s.forEach(m=>m.q.forEach(p=>D(p.x,p.y,8.5,YEL)));s.forEach(m=>m.q.forEach(p=>{g.strokeStyle=INK;g.lineWidth=1.5;g.beginPath();g.arc(p.x,p.y,8.5,0,7);g.stroke()}));
  L([[1152,300],[1215,300],[1215,520],[40,520],[40,300],[70,300]],LINE,5);this.back.filter(p=>p.ret).forEach(p=>{const L0=[63,220,1175,220,30],P=[[1152,300],[1215,300],[1215,520],[40,520],[40,300],[70,300]];let d=(1-p.t/1.15)*1708;for(let i=0;i<5;i++){if(d<=L0[i]){const k=d/L0[i];D(mix(P[i][0],P[i+1][0],k),mix(P[i][1],P[i+1][1],k),7,YEL);break}d-=L0[i]}});
  R(395,488,450,62,PAPER,0);T("users ඊළඟ request එක යවනවා",620,527,{z:24,col:MUTE,a:"center"});
  const goal=want[lim];this.out+=(goal-this.out)*cl(dt*2.2);if(b>=2){const v=Math.abs(this.out-goal)<2?goal:Math.round(this.out/5)*5;T("මුළු system එක:",880,74,{z:26,col:MUTE,a:"right"});H("තත්පරයට "+v,896,76,{z:32,col:goal==100?RED:LEAF})}}};
