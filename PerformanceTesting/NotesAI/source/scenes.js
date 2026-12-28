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
  T("People in the queue",330,334,{z:26,w:700,col:MUTE,al:1-m});T("Requests in the queue",330,334,{z:26,w:700,col:INK,al:m});
  st(330,"Arriving per minute",""+arr,over?RED:INK);st(620,"Can serve per minute",two?"10":"5",INK);st(930,"Waiting now",""+n,col);
  const X=70,Y=568,HH=150;L([[X,Y-HH],[X,Y],[1210,Y]],LINE,3);T("Queue length over time (30 times faster than real life)",X+16,Y-HH+14,{z:20,col:MUTE});
  L(this.h.filter((_,i)=>i%3==0).map(([a,v])=>[X+a*1140,Y-Math.min(v,24)/24*(HH-22)]),col,5)}};

V["average-vs-p95"]={init(){const r=rng(5),ix=[...Array(100).keys()];for(let i=99;i;i--){const j=Math.floor(r()*(i+1));[ix[i],ix[j]]=[ix[j],ix[i]]}this.slow=new Set(ix.slice(0,10));let f=0,s=90;this.rank=[...Array(100).keys()].map(i=>this.slow.has(i)?s++:f++)},
 draw(b,u,dur){const s=u*dur,srt=b<4?0:b>4?1:ez(u*1.6),X=110,Y=540,bw=10.6,hh=v=>v/8.2*330;
  for(let i=0;i<100;i++){const sl=this.slow.has(i),gx=165+(i%20)*50,gy=205+Math.floor(i/20)*58,bx=X+this.rank[i]*bw+bw/2,v=sl?8.2:.2,h=hh(v);
   const kn=sl?(b>=2):(b>=1),app=b?1:cl(s*2.2-i*.012);let col=kn?(sl?RED:LEAF):"#B8C5BD";
   const pop=kn&&b==(sl?2:1)?1+.25*Math.sin(Math.PI*cl(s*2)):1;
   if(srt<1){const x=mix(gx,bx,srt),y=mix(gy,Y-h/2,srt),w=mix(34*pop,bw-3,srt),H2=mix(34*pop,h,srt);R(x-w/2,y-H2/2,w,H2,col,Math.min(w,H2)/2,app)}else R(bx-(bw-3)/2,Y-h,bw-3,h,col,3)}
  if(b==1)T("90 people: 0.2 seconds",640,545,{z:34,w:700,col:LEAF,a:"center",al:cl(s*2)});
  if(b==2)T("10 people: 8.2 seconds",640,545,{z:34,w:700,col:RED,a:"center",al:cl(s*2)});
  if(b==3){T("(90 × 0.2 + 10 × 8.2) ÷ 100  =",590,552,{z:32,a:"right",al:cl(s*2),col:MUTE});H("1.0 second average",620,553,{z:34,al:cl(s*2-1)})}
  if(srt==1){L([[X-8,Y],[X+1068,Y]],INK,3);T("fastest",X,Y+32,{z:22,col:MUTE});T("slowest",X+1060,Y+32,{z:22,col:MUTE,a:"right"});
   const ay=Y-hh(1);L([[X,ay],[X+1060,ay]],MUTE,2.5,[8,8]);T("average 1.0 s: nobody is here",X+8,ay-12,{z:24,col:MUTE,w:600});
   const mk=(r,l,v,cc,al,ty)=>{const x=X+r*bw-bw/2;g.save();g.globalAlpha=al;L([[x,Y],[x,ty+14]],cc,3.5);H(l,x-14,ty+10,{z:40,col:cc,a:"right"});T(v,x-14,ty+46,{z:28,w:700,col:cc,a:"right"});g.restore()};
   if(b>=5)mk(50,"p50","0.2 seconds",LEAF,b>5?1:cl(s*2),280);if(b>=6)mk(95,"p95","8.2 seconds",RED,b>6?1:cl(s*2),150)}}};

const SH=[["Smoke","Does it work at all?",LEAF,[[0,0],[.05,.07],[.95,.07],[1,0]]],["Load","Can it handle a normal busy day?",SKY,[[0,0],[.2,.7],[.8,.7],[1,0]]],
["Stress","What happens above the peak?","#C77A12",[[0,0],[.15,.7],[.3,.7],[.45,.95],[.6,.95],[.72,1.15],[.86,1.15],[1,0]]],["Spike","Can it survive a sudden rush?",RED,[[0,.2],[.35,.2],[.4,1.25],[.55,1.25],[.6,.2],[1,.2]]],
["Soak","Is it still healthy hours later?",SKY,[[0,0],[.05,.55],[.96,.55],[1,0]]],["Volume","Can it cope with much more data?",LEAF,null],["Scalability","Do more servers serve more users?",SKY,null],["Breakpoint","Where exactly does it break?",RED,[[0,0],[.93,1.3]]]];
function part(p,t){const o=[p[0]];for(let i=1;i<p.length;i++){if(p[i][0]<=t)o.push(p[i]);else{const k=(t-p[i-1][0])/(p[i][0]-p[i-1][0]);if(k>0)o.push([t,mix(p[i-1][1],p[i][1],k)]);break}}return o}
function shape(k,x,y,w,h,t,lw){const [n,,col,p]=SH[k],Y=v=>y+h-v/1.4*h,XX=v=>x+v*w;L([[x,y],[x,y+h],[x+w,y+h]],LINE,lw*.6);
 if(p){L([[x,Y(.7)],[x+w,Y(.7)]],MUTE,lw*.4,[lw*1.6,lw*1.6]);const q=part(p,t);if(q.length>1){g.save();g.globalAlpha=.16;g.fillStyle=col;g.beginPath();g.moveTo(XX(q[0][0]),y+h);q.forEach(a=>g.lineTo(XX(a[0]),Y(a[1])));g.lineTo(XX(q.at(-1)[0]),y+h);g.fill();g.restore();L(q.map(a=>[XX(a[0]),Y(a[1])]),col,lw)}
  if(k==7&&t>=.93){const s=lw*2.4,X0=XX(.93),Y0=Y(1.3);L([[X0-s,Y0-s],[X0+s,Y0+s]],col,lw);L([[X0-s,Y0+s],[X0+s,Y0-s]],col,lw)}}
 if(k==5){[.12,.25,.42,.62,.88,1.2].forEach((v,i)=>{const a=ez(t*7-i);if(a>0)R(XX(.06+i*.155),Y(v*a),w*.105,v*a/1.4*h,LEAF,lw*.6,.55)});L([[x,Y(.35)],[XX(cl(t*1.3)),Y(.35)]],SKY,lw)}
 if(k==6){const s=[[0,.35],[.25,.35],[.2501,.65],[.5,.65],[.5001,.95],[.75,.95],[.7501,1.25],[1,1.25]];for(let i=0;i<4;i++)if(t>i*.25)for(let j=0;j<=i;j++)R(XX(.05+i*.25),Y(.13+j*.15),w*.15,.11/1.4*h,MUTE,lw*.5,.6);L(part(s,t).map(a=>[XX(a[0]),Y(a[1])]),SKY,lw)}}
V["eight-test-types"]={init(){},draw(b,u,dur){const k=b-1;
 if(b==0){L([[90,130],[90,430],[760,430]],LINE,4);const a=ez(u*1.6);L([[90,280],[90+670*a,280]],MUTE,3,[10,10]);T("expected peak",770,288,{z:26,w:600,col:MUTE,al:cl(u*3-.8)});T("number of users",106,150,{z:26,w:600,col:MUTE});T("time",770,438,{z:26,w:600,col:MUTE})}
 else if(b<=8){const a=cl(u*dur/.3);shape(k,90,130,670,300,ez(u*1.25),7);g.save();g.globalAlpha=a;H(SH[k][0],815,215,{z:46,col:INK});const ws=SH[k][1].split(" ");let l=[""];for(const w of ws){const t=l.at(-1)?l.at(-1)+" "+w:w;if(t.length>24)l.push(w);else l[l.length-1]=t}l.forEach((q,i)=>T(q,815,265+i*40,{z:31,col:MUTE}));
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
   R(m.x,300-h/2,170,h,col,14);T(m.n,m.x+85,300-h/2-18,{z:27,w:700,col,a:"center"});if(b>=1){H(Math.round(m.c).toLocaleString("en-US"),m.x+85,300,{z:36,col:"#fff",a:"center"});T("per second",m.x+85,328,{z:21,col:"#fff",a:"center",al:.9})}});
  s.forEach(m=>m.q.forEach(p=>D(p.x,p.y,8.5,YEL)));s.forEach(m=>m.q.forEach(p=>{g.strokeStyle=INK;g.lineWidth=1.5;g.beginPath();g.arc(p.x,p.y,8.5,0,7);g.stroke()}));
  L([[1152,300],[1215,300],[1215,520],[40,520],[40,300],[70,300]],LINE,5);this.back.filter(p=>p.ret).forEach(p=>{const L0=[63,220,1175,220,30],P=[[1152,300],[1215,300],[1215,520],[40,520],[40,300],[70,300]];let d=(1-p.t/1.15)*1708;for(let i=0;i<5;i++){if(d<=L0[i]){const k=d/L0[i];D(mix(P[i][0],P[i+1][0],k),mix(P[i][1],P[i+1][1],k),7,YEL);break}d-=L0[i]}});
  R(395,488,450,62,PAPER,0);T("users send their next request",620,527,{z:24,col:MUTE,a:"center"});
  const goal=want[lim];this.out+=(goal-this.out)*cl(dt*2.2);if(b>=2){const v=Math.abs(this.out-goal)<2?goal:Math.round(this.out/5)*5;T("Whole system:",880,74,{z:26,col:MUTE,a:"right"});H(v+" per second",896,76,{z:32,col:goal==100?RED:LEAF})}}};

// ---- Part 2 ----
const WAITING = "#D9822B";
function person(x, y, col, size = 1, al = 1) { D(x, y - 15 * size, 9 * size, col, al); R(x - 13 * size, y - 3 * size, 26 * size, 22 * size, col, 9 * size, al); }
function tick(x, y, size, col, al = 1) { g.save(); g.globalAlpha *= al; L([[x - size, y], [x - size * .25, y + size * .75], [x + size, y - size * .8]], col, size * .42); g.restore(); }
function cross(x, y, size, col, al = 1) { g.save(); g.globalAlpha *= al; L([[x - size * .8, y - size * .8], [x + size * .8, y + size * .8]], col, size * .42); L([[x - size * .8, y + size * .8], [x + size * .8, y - size * .8]], col, size * .42); g.restore(); }

V["one-script-many-users"] = {
  init() { this.phase = [0, .33, .66, .15, .8].map(p => p * 1.4); this.sent = 0; this.shown = [1, 0, 0, 0, 0]; },
  draw(b, u, dur, t, dt) {
    const sec = u * dur, five = b === 3 || b === 4, robot = b === 5;
    if (b === 6) return this.result(sec);
    if (sec <= dt && (b === 4 || b === 5)) this.sent = 0;

    // the list
    R(60, 118, 330, 250, "#fff", 14); g.save(); g.strokeStyle = LINE; g.lineWidth = 3; g.beginPath(); g.roundRect(60, 118, 330, 250, 14); g.stroke(); g.restore();
    T("The script", 84, 158, { z: 24, w: 700, col: MUTE });
    const now = this.phase[0] < .4 ? 0 : this.phase[0] < 1.25 ? 1 : 2;
    ["Open the home page", "Wait 1 second", "Start again"].forEach((line, i) => {
      const off = robot && i === 1, on = b === 0 ? sec > 3.2 + i * 1.6 && sec < 4.8 + i * 1.6 : b === 4 ? i === 1 : i === (robot ? 0 : now) && !five;
      if (on) R(74, 180 + i * 58, 302, 46, YEL, 9, .75);
      T(line, 92, 211 + i * 58, { z: 28, w: 600, col: off ? "#A9B6AF" : INK });
      if (off) L([[88, 202 + i * 58], [290, 202 + i * 58]], RED, 4);
    });

    // the shop
    R(960, 200, 250, 230, INK, 16); T("Tea shop", 1085, 325, { z: 34, w: 700, col: "#fff", a: "center" });
    const speed = b === 2 ? .22 : 1, start = b >= 1;
    this.shown = this.shown.map((v, i) => cl(v + ((i === 0 ? start || b === 0 : five) ? dt * 2.5 : -dt * 4)));
    const ys = [290, 160, 420, 225, 355];
    if (robot) {
      // no pause: one request directly after the other
      this.sent = Math.min(12047, this.sent + dt * 12047 / (dur * .62));
      const n = 15; for (let i = 0; i < n; i++) { const k = (t * 1.7 + i / n) % 1; D(mix(520, 950, k), ys[0] - 16, 8, RED, .9); D(mix(950, 520, k), ys[0] + 16, 8, "#E99A8D", .9); }
    } else ys.forEach((y, i) => {
      if (this.shown[i] < .02) return;
      if (start) this.phase[i] += dt * speed;
      while (this.phase[i] >= 1.4) this.phase[i] -= 1.4;
      const p = this.phase[i], al = this.shown[i];
      if (!start) return;
      if (p < .2) D(mix(520, 950, p / .2), y, 11, SKY, al);
      else if (p < .4) D(mix(950, 520, (p - .2) / .2), y, 11, LEAF, al);
      else { g.save(); g.globalAlpha = al; g.strokeStyle = WAITING; g.lineWidth = 6; g.beginPath(); g.arc(470, y, 30, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (p - .4)); g.stroke(); g.restore(); }
    });
    ys.forEach((y, i) => person(470, y, robot ? RED : INK, 1, this.shown[i]));

    // the stopwatch
    if (b === 2) {
      const p = this.phase[0], run = cl(p / .4), done = p >= .4;
      g.save(); g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.arc(735, 188, 50, 0, 7); g.stroke(); g.restore(); R(727, 124, 16, 14, INK, 3);
      const a = -Math.PI / 2 + Math.PI * 2 * run; L([[735, 188], [735 + Math.cos(a) * 36, 188 + Math.sin(a) * 36]], done ? LEAF : RED, 7);
      H((run * 1.7).toFixed(1) + " ms", 735, 415, { z: 38, col: done ? LEAF : INK, a: "center" });
    }
    const label = robot ? "Requests from one user in 10 seconds" : five ? "5 users, about 5 requests per second" : b >= 1 ? "1 user, about 1 request per second" : "";
    if (label) T(label, 60, 500, { z: 28, w: 600, col: robot ? RED : MUTE, al: cl(sec * 2) });
    if (robot) H(Math.round(this.sent).toLocaleString("en-US"), 60, 556, { z: 50, col: RED });
  },
  // 50 answers with the median, p95 and maximum of our own run with five users
  result(sec) {
    const at = q => { const k = [[0, .51], [.5, 1.21], [.9, 2.37], [.95, 3.6], [1, 5.11]], i = Math.max(1, k.findIndex(p => p[0] >= q)); return mix(k[i - 1][1], k[i][1], (q - k[i - 1][0]) / (k[i][0] - k[i - 1][0])); };
    const X = 90, Y = 530, w = 21, s = ez(sec / 1.6), r = rng(8);
    for (let i = 0; i < 50; i++) {
      const v = at(i / 49), h = v / 5.3 * 330, from = X + Math.floor(r() * 50) * w, x = mix(from, X + i * w, s), late = i >= 47;
      R(x, Y - h, w - 5, h, late && s === 1 ? RED : s === 1 && i === 24 ? LEAF : "#9DB4A8", 4);
    }
    L([[X - 10, Y], [X + 50 * w + 6, Y]], INK, 3);
    T("fastest answer", X, Y + 34, { z: 22, col: MUTE }); T("slowest answer", X + 50 * w, Y + 34, { z: 22, col: MUTE, a: "right" });
    const mark = (i, y, name, value, col, al) => { g.save(); g.globalAlpha = al; L([[X + i * w + 8, Y - at(i / 49) / 5.3 * 330 - 6], [X + i * w + 8, y + 62]], col, 3.5); H(name, X + i * w + 8, y + 18, { z: 34, col, a: "center" }); T(value, X + i * w + 8, y + 50, { z: 26, w: 700, col, a: "center" }); g.restore(); };
    mark(24, 300, "Median", "1.2 ms", LEAF, cl(sec * 2 - 3.6)); mark(47, 130, "p95", "3.6 ms", RED, cl(sec * 2 - 5.6));
    T("Errors: 0 of 50", X, 160, { z: 32, w: 700, col: LEAF, al: cl(sec * 2 - 7.6) });
  }
};

V["fast-but-wrong"] = {
  init() {},
  draw(b, u, dur) {
    const sec = u * dur, broken = b >= 1, open = b === 0 || b >= 3;
    // the browser window
    R(60, 112, 640, 460, "#fff", 16); g.save(); g.strokeStyle = b >= 3 ? RED : LINE; g.lineWidth = 4; g.beginPath(); g.roundRect(60, 112, 640, 460, 16); g.stroke(); g.restore();
    R(62, 114, 636, 52, "#E6ECE7", 14); [RED, YEL, LEAF].forEach((c, i) => D(90 + i * 28, 140, 8, c)); T("localhost:3000/products/17", 190, 148, { z: 22, col: MUTE });
    if (open) {
      const al = b === 3 ? cl(sec * 1.6) : 1;
      if (!broken) {
        H("Ginger Tea 100 g", 100, 250, { z: 42 }); T("Price: Rs. 400", 100, 318, { z: 30 });
        R(100, 352, 220, 62, INK, 12); T("Add to cart", 210, 392, { z: 27, w: 700, col: "#fff", a: "center" });
      } else {
        H("Sorry", 100, 250, { z: 42, col: RED, al }); T("Something went wrong.", 100, 318, { z: 30, al }); T("Please try again later.", 100, 360, { z: 30, al });
      }
    } else {
      // nobody has looked at the page yet
      [[420, 34], [250, 22], [220, 60]].forEach(([w, h], i) => R(100, 216 + i * 66, w, h, "#DDE5DF", 9));
      T("New version", 670, 548, { z: 24, w: 700, col: WAITING, a: "right", al: cl(sec * 2) });
    }
    if (b === 5 || b === 6) {
      const gone = cl(sec * 1.5 - .6); T("Is this text on the page?", 100, 452, { z: 24, col: MUTE }); T("\"Ginger Tea 100 g\"", 100, 494, { z: 30, w: 700 }); cross(430, 484, 20, RED, gone);
    }

    // what the test knows
    const row = (i, name, value, col, mark, al = 1) => {
      const y = 150 + i * 104; T(name, 760, y, { z: 24, col: MUTE, al }); H(value, 760, y + 46, { z: 38, col, al });
      if (mark === 1) tick(1180, y + 26, 22, LEAF, al); if (mark === -1) cross(1180, y + 26, 20, RED, al);
    };
    const quick = b === 1 ? ez(sec * .9 - 1.4) : broken ? 1 : 0;
    row(0, "Response time", Math.max(1, Math.round(mix(27, 1, quick))) + " ms", broken ? SKY : LEAF, 0);
    if (b === 0) T("the right page", 960, 194, { z: 26, col: MUTE });
    if (b >= 2) row(1, "Status code", "200", LEAF, 1, b === 2 ? cl(sec * 2) : 1);
    if (b >= 5) row(2, "Words on the page", "missing", RED, -1, b === 5 ? cl(sec * 1.5 - .6) : 1);
    if (b === 4) {
      // why the wrong page is so fast
      R(760, 400, 170, 90, INK, 12); T("Tea shop", 845, 453, { z: 26, w: 700, col: "#fff", a: "center" }); R(1040, 400, 170, 90, WAITING, 12, .45); T("Database", 1125, 453, { z: 26, w: 700, a: "center" });
      L([[940, 445], [1030, 445]], LINE, 6, [12, 12]); cross(985, 445, 18, RED, cl(sec * 1.5 - .4)); T("not asked", 985, 520, { z: 24, w: 600, col: RED, a: "center", al: cl(sec * 1.5 - .4) });
    }
    if (b >= 6) { const al = b === 6 ? ez(sec * 1.5 - .5) : 1; R(760, 470, 450, 84, RED, 14, al); H("FAILED", 985, 527, { z: 42, col: "#fff", a: "center", al }); }
    if (b === 7) { const k = .5 + .5 * Math.sin(sec * 4); g.save(); g.globalAlpha = .45 + .55 * k; g.strokeStyle = YEL; g.lineWidth = 7; g.beginPath(); g.roundRect(742, 220, 484, 196, 14); g.stroke(); g.restore(); }
  }
};

V["how-many-users"] = {
  init() { this.clock = 0; },
  draw(b, u, dur, t, dt) {
    const sec = u * dur;
    if (b === 0) {
      R(80, 190, 330, 250, INK, 18); T("Tea shop", 245, 330, { z: 42, w: 700, col: "#fff", a: "center" });
      H("15 visits per second", 480, 280, { z: 44, al: cl(sec * 2) }); H("? virtual users", 480, 380, { z: 44, col: WAITING, al: cl(sec * 1.5 - 2.4) });
      return;
    }
    if (b <= 3) {
      // two people enter every second and stay for four seconds
      this.clock += dt; const X = 190, W = 900, lanes = [235, 385, 310, 430, 270, 350];
      R(X, 180, W, 300, "#fff", 18); g.save(); g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.roundRect(X, 180, W, 300, 18); g.stroke(); g.restore();
      let inside = 0;
      for (let i = 0; i <= this.clock * 2; i++) {
        const age = this.clock - i / 2, x = X - 60 + (W + 120) * (age + .28) / 4.56; if (age > 4.5) continue;
        if (age >= 0 && age < 4) inside++;
        person(x, lanes[i % 6], b === 2 && i % 6 === 0 ? RED : SKY, 1.3, cl(age * 4 + 1) * cl((4.5 - age) * 3));
      }
      T("in: 2 per second", X, 160, { z: 28, w: 600, col: SKY }); if (b >= 2) T("each one stays 4 seconds", X + W / 2, 160, { z: 28, w: 600, col: RED, a: "center", al: b === 2 ? cl(sec * 2) : 1 });
      T("inside", X + W, 545, { z: 28, col: MUTE, a: "right" }); H(String(inside), X + W - 100, 552, { z: 60, col: INK, a: "right" });
      if (b === 3) H("2 × 4 = 8", X, 550, { z: 50, col: LEAF, al: cl(sec * 1.4 - 3) });
      return;
    }
    if (b === 4) {
      const cols = [["15", "visits per second", 200, .8], ["4", "seconds per visit", 590, 3.4], ["60", "virtual users", 985, 5.6]];
      cols.forEach(([n, l, x, at], i) => { const al = cl((sec - at) * 2); H(n, x, 240, { z: 92, col: i === 2 ? LEAF : INK, a: "center", al }); T(l, x, 290, { z: 28, col: MUTE, a: "center", al }); });
      H("×", 400, 225, { z: 56, col: MUTE, a: "center", al: cl((sec - 3.4) * 2) }); H("=", 795, 225, { z: 56, col: MUTE, a: "center", al: cl((sec - 5.6) * 2) });
      const n = Math.floor(cl((sec - 5.6) / 1.6) * 60); for (let i = 0; i < n; i++) person(110 + (i % 20) * 55.5, 380 + Math.floor(i / 20) * 66, LEAF, 1.05);
      return;
    }
    // the shape of the load test
    const X = 120, Y = 510, W = 1040, H0 = 300, shape = [[0, 0], [.19, 1], [.94, 1], [1, 0]], end = b === 5 ? .19 * ez(u * 1.1) : b === 6 ? mix(.19, .94, cl(u * 1.05)) : mix(.94, 1, cl(sec * .8));
    const line = part(shape, end), xy = ([x, y]) => [X + x * W, Y - y * H0];
    if (b >= 6) R(X + .19 * W, Y - H0 - 40, .75 * W, H0 + 40, LEAF, 0, .1);
    L([[X, 140], [X, Y], [X + W, Y]], INK, 4);
    g.save(); g.globalAlpha = .18; g.fillStyle = SKY; g.beginPath(); g.moveTo(X, Y); line.forEach(p => g.lineTo(...xy(p))); g.lineTo(xy(line.at(-1))[0], Y); g.fill(); g.restore(); L(line.map(xy), SKY, 8);
    const users = Math.round(line.at(-1)[1] * 60), [px, py] = xy(line.at(-1)); D(px, py, 13, SKY); H(users + " users", Math.min(px + 24, 930), Math.max(py - 26, 160), { z: 34, col: SKY });
    T("time", X + W, Y + 38, { z: 24, col: MUTE, a: "right" });
    T("ramp-up", X + 14, Y + 38, { z: 28, w: 700, col: WAITING }); if (b >= 6) T("2 minutes: measure here", X + .56 * W, Y - H0 / 2 + 10, { z: 34, w: 700, col: LEAF, a: "center", al: b === 6 ? cl(sec * 2) : 1 });
    if (b === 7) { const al = ez(sec * 1.2 - 1.6); R(X + .39 * W, Y - H0 / 2 + 40, .34 * W, 80, LEAF, 14, al); H("PASSED", X + .56 * W, Y - H0 / 2 + 94, { z: 42, col: "#fff", a: "center", al }); }
  }
};

V["find-the-limit"] = {
  // The numbers of busy connections and waiting requests are the measured ones from limit.js.
  init() { this.r = rng(21); this.slot = [...Array(10).keys()].map(() => ({ on: false, look: 0, t: 0, kind: 2 })); this.wait = 0; this.log = []; },
  draw(b, u, dur, t, dt, total) {
    const sec = u * dur, visits = [0, 20, 30, 40, 40, 40, 40, 40][b], repaired = b >= 6 || b === 5 && sec > 2.4, few = 2 + Math.floor(t / 1.7) % 2, need = [0, 6, 9, 10, 10, repaired ? few : 10, few, few][b];
    const grow = [0, 22, 70, 123, 165, 208, 251, 288, 294], at = cl(u / .92) * (grow.length - 1), k = Math.min(grow.length - 2, Math.floor(at));
    const goal = b === 2 ? 5 + 6 * Math.sin(sec * 2.2) : b === 3 ? mix(grow[k], grow[k + 1], at - k) : b === 4 || b === 5 && !repaired ? 290 : 0;
    this.wait += (goal - this.wait) * cl(dt * (repaired ? 1.6 : 7)); const waiting = Math.max(0, Math.round(this.wait)); this.log.push([t / total, waiting]);

    // the ten cashiers: when one has finished, the next piece of work goes to a free one
    this.slot.forEach(s => { s.t -= dt; if (s.t <= 0) s.on = false; });
    for (let on = this.slot.filter(s => s.on).length; on < need; on++) { const free = this.slot.filter(s => !s.on), s = free[Math.floor(this.r() * free.length)]; s.on = true; s.kind = this.r() < (repaired ? .42 : .88) ? 2 : 1; s.t = .6 + this.r() * .9; }
    this.slot.forEach(s => { s.look += ((s.on ? 1 : 0) - s.look) * cl(dt * 12); });
    const busy = this.slot.filter(s => s.on).length, full = need === 10;
    this.slot.forEach((s, i) => { const x = 716 + (i % 5) * 101, y = 190 + Math.floor(i / 5) * 104; R(x, y, 90, 92, "#fff", 12); g.save(); g.strokeStyle = MUTE; g.lineWidth = 3; g.beginPath(); g.roundRect(x, y, 90, 92, 12); g.stroke(); g.restore(); const pulse = b === 4 && s.kind === 2 ? .72 + .28 * Math.sin(sec * 5) : 1; R(x + 4, y + 4, 82, 84, s.kind === 2 ? WAITING : SKY, 9, s.look * pulse); });
    T(b === 0 ? "10 connections, like 10 cashiers" : `${busy} of 10 are busy`, 716, 168, { z: 27, w: 700, col: full ? RED : INK });
    if (b === 0) { R(60, 190, 380, 196, INK, 16); T("Tea shop", 250, 300, { z: 38, w: 700, col: "#fff", a: "center" }); L([[465, 288], [680, 288]], MUTE, 6); L([[655, 270], [682, 288], [655, 306]], MUTE, 6); T("questions", 572, 264, { z: 24, col: MUTE, a: "center" }); }

    // the queue
    if (b < 7) for (let i = 0; i < waiting; i++) D(672 - Math.floor(i / 10) * 20, 222 + (i % 10) * 19, 6.5, waiting > 40 ? RED : INK);
    if (visits) { T("new visits per second", 60, 130, { z: 24, col: MUTE }); H(String(visits), 60, 186, { z: 56, col: visits === 40 && !repaired ? RED : INK }); T("waiting", 400, 130, { z: 24, col: MUTE }); H(String(waiting), 400, 186, { z: 56, col: waiting > 40 ? RED : LEAF }); }

    // the length of the queue over time
    if (b >= 1 && b < 7) { const X = 60, Y = 570, HH = 130; L([[X, Y - HH], [X, Y], [670, Y]], LINE, 3); T("queue length over time", X + 14, Y - HH + 18, { z: 20, col: MUTE }); L(this.log.filter((_, i) => i % 3 === 0).map(([a, v]) => [X + (a - .08) / .8 * 610, Y - v / 300 * (HH - 24)]).filter(p => p[0] >= X && p[0] <= 670), waiting > 40 ? RED : LEAF, 5); }

    // how long each kind of work takes
    if (b >= 4) {
      const long = b === 4 ? 1 : b === 5 ? mix(1, .1, ez(sec - 1.8)) : .1, al = b === 4 ? cl(sec * 2) : 1;
      T("Search", 716, 456, { z: 25, w: 700, col: WAITING, al }); R(716, 468, 400 * long, 26, WAITING, 6, al); T(Math.round(250 * long) + " ms", 728 + 400 * long, 490, { z: 25, w: 700, col: WAITING, al });
      T("Everything else", 716, 530, { z: 25, w: 700, col: SKY, al }); R(716, 542, 40, 26, SKY, 6, al); T("25 ms", 768, 564, { z: 25, w: 700, col: SKY, al });
    }
    if (b === 7) ["Measure", "Find the slow part", "Repair one thing", "Measure again"].forEach((s, i) => { const al = cl(sec * 1.3 - i * .9), y = 226 + i * 82; R(60, y, 560, 64, i === 3 ? LEAF : INK, 12, al); T(`${i + 1}.  ${s}`, 90, y + 42, { z: 30, w: 700, col: "#fff", al }); });
  }
};
