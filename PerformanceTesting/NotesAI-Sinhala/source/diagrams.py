from chart_style import *

part("1. Fundamentals of Performance Testing")

# 1 queue animation
def queue(rate,seed,T=720,serve=12,dt=6):
    r=np.random.default_rng(seed); at=np.cumsum(r.exponential(60/rate,400)); at=at[at<T]; done=[]; free=0
    for a in at: free=max(free,a)+serve; done.append(free)
    done=np.array(done); ts=np.arange(0,T+1,dt)
    return ts/60,np.array([(at<=t).sum()-(done<=t).sum() for t in ts])
def pick(rate,lo,hi,mx):
    for s in range(500):
        t,q=queue(rate,s)
        if lo<=q[-1]<=hi and q.max()<=mx: return t,q
t,qa=pick(3.5,1,2,4); _,qb=pick(7,23,26,26)
F=[]
for i in range(0,len(t),2):
    fig=plt.figure(figsize=(9,5.2),dpi=90); ax=fig.add_axes([.02,.44,.96,.54]); ax.set_xlim(0,30); ax.set_ylim(0,6.6); ax.axis("off")
    for y,q,c,l in((4,qa,GREEN,"බර අඩුයි: විනාඩියකට 3.5 දෙනෙක් එනවා, cashier ට 5 දෙනෙකුගේ බිල් හදන්න පුළුවන්"),(.8,qb,RED,"බර වැඩියි: විනාඩියකට 7 දෙනෙක් එනවා, cashier ට බිල් හදන්න පුළුවන් 5 දෙනෙකුගේ විතරයි")):
        ax.text(.3,y+1.75,l,weight="bold",color=c,fontsize=11.5); box(ax,.3,y,2.7,1.3,BLUE,"Cashier\n(server)",10)
        ax.scatter(3.9+np.arange(q[i])*.97,[y+.65]*q[i],s=210,color=c)
        if q[i]==0: ax.text(3.8,y+.65,"පෝලිමක් නෑ",va="center",color=MUTE)
    g=fig.add_axes([.08,.11,.88,.27]); g.set_xlim(0,12); g.set_ylim(0,28); g.grid(color=GRID)
    g.plot(t[:i+1],qa[:i+1],color=GREEN,lw=2.5); g.plot(t[:i+1],qb[:i+1],color=RED,lw=2.5)
    g.set_xlabel("කඩේ ඇරලා ගිය විනාඩි ගාණ"); g.set_ylabel("බලාගෙන ඉන්න ගාණ")
    F.append(frame(fig)); plt.close(fig)
gif(F,"queue-overload.gif",130); print("queue final",qa[-1],qb[-1],"max",qa.max())

# 2 response time breakdown
fig,ax=plt.subplots(figsize=(10,3.7)); fig.subplots_adjust(.02,.02,.98,.98); ax.axis("off"); ax.set_xlim(-10,520); ax.set_ylim(0,5)
x=0
for w,c,l in((40,MUTE,"Request\nයනවා"),(120,ORANGE,"පෝලිමේ ඉන්නවා"),(60,BLUE,"App එකේ\nවැඩ"),(150,"#1C4A80","Database එකේ වැඩ"),(40,MUTE,"උත්තරය\nඑනවා"),(90,GREEN,"පිටුවේ ඉතුරු\nටික එනවා")):
    ax.add_patch(plt.Rectangle((x,2),w-1.5,1.05,fc=c)); ax.text(x+w/2,2.52,l,ha="center",va="center",color="white",fontsize=9 if w<70 else 10.5,weight="bold")
    ax.text(x+w/2,1.72,f"{w} ms",ha="center",va="center",color=MUTE,fontsize=10); x+=w
for x0,x1,y,l,c in((0,410,3.55,"Latency: click කරපු වෙලාවේ ඉඳන් උත්තරයේ පළවෙනි කෑල්ල එනකම් = 410 ms",BLUE),(0,500,.95,"Response time: click කරපු වෙලාවේ ඉඳන් සම්පූර්ණ උත්තරය එනකම් = 500 ms",INK)):
    ax.annotate("",xy=(x1,y),xytext=(x0,y),arrowprops=dict(arrowstyle="<->",color=c,lw=2)); ax.text((x0+x1)/2,y+(.35 if y>2 else -.38),l,ha="center",va="center",color=c,weight="bold",fontsize=12)
ax.text(0,4.65,"Click එකයි උත්තරයයි අතරේ වෙන දේවල් (උදාහරණ ගණන්)",fontsize=13,weight="bold")
save(fig,"response-time-breakdown.png")

# 3 percentiles
r=np.random.default_rng(7); n=10000; slow=r.random(n)<.07
v=np.where(slow,r.uniform(1500,5000,n),r.lognormal(np.log(220),.33,n)); avg=v.mean(); p50,p95,p99=np.percentile(v,[50,95,99])
print(f"avg {avg:.0f} p50 {p50:.0f} p95 {p95:.0f} p99 {p99:.0f}  slower-than-avg {np.mean(v>avg):.3f}  in 420-1400ms {np.mean((v>700)&(v<1400)):.4f}")
fig,ax=plt.subplots(figsize=(10,4.6)); fig.subplots_adjust(.08,.13,.97,.88)
ax.hist(v,bins=np.arange(0,5051,50),color="#9CC0E3"); top=ax.get_ylim()[1]; ax.set_xlim(0,5100); ax.set_ylim(0,top*1.1)
for val,l,c,h in((p50,"p50 (සාමාන්‍ය කෙනෙක්)",GREEN,1.02),(avg,"average",MUTE,.80),(p95,"p95",ORANGE,.60),(p99,"p99",RED,.60)):
    ax.plot([val,val],[0,top*h],color=c,lw=2.3); ax.text(val+45,top*h,f"{l}\n{val:,.0f} ms",color=c,weight="bold",va="top")
ax.annotate("හෙමින් එන කොටස: requests 100කින් 7කට\nතත්පර 1.5 ඉඳන් 5 වෙනකම් යනවා",xy=(2350,top*.02),xytext=(640,top*.27),color=INK,arrowprops=dict(arrowstyle="-|>",color=INK))
ax.set_xlabel("Response time (ms)"); ax.set_ylabel("Requests ගාණ"); ax.set_title("පරිගණකයෙන් හදපු requests 10,000ක්: හෙමින් ඒවා average එකෙන් හැංගෙනවා",loc="left",pad=12)
save(fig,"average-vs-percentiles.png")

# 4 test types
fig,axs=plt.subplots(2,4,figsize=(13,6)); fig.subplots_adjust(.03,.07,.985,.84,.14,.52)
P={"Smoke":([0,.05,.95,1],[0,.07,.07,0],"මේක වැඩ කරනවද?",GREEN),"Load":([0,.2,.8,1],[0,.7,.7,0],"කාර්යබහුල දවසකට ඔරොත්තු දෙනවද?",BLUE),
"Stress":([0,.15,.3,.45,.6,.85,1],[0,.7,.7,.95,.95,1.15,0],"Peak එකට උඩින් ගියොත්?",ORANGE),"Spike":([0,.35,.4,.55,.6,1],[.2,.2,1.25,1.25,.2,.2],"එකපාරටම සෙනඟ ආවොත්?",RED),
"Soak (endurance)":([0,.05,.96,1],[0,.55,.55,0],"පැය ගාණකට පස්සෙත් හොඳද?",BLUE),"Breakpoint":([0,.93],[0,1.3],"හරියටම කැඩෙන්නේ කොතනදිද?",RED)}
for a,(k,(x,y,s,c)) in zip(axs.flat,P.items()):
    a.fill_between(x,y,color=c,alpha=.18); a.plot(x,y,color=c,lw=2.6); a.set_title(k,loc="left",pad=20); a.text(0,1.045,s,transform=a.transAxes,color=MUTE,fontsize=10)
    if k=="Breakpoint": a.plot(.93,1.3,"x",color=RED,ms=12,mew=3)
a=axs[1,2]; a.bar(np.linspace(.1,.9,6),np.array([.12,.25,.42,.62,.88,1.2]),width=.1,color=GREEN,alpha=.45); a.plot([0,1],[.35,.35],color=BLUE,lw=2.6)
a.set_title("Volume",loc="left",pad=20); a.text(0,1.045,"Data ගොඩක් වැඩි වුණොත්?",transform=a.transAxes,color=MUTE,fontsize=10); a.text(.02,.41,"users",color=BLUE,fontsize=10); a.text(.52,1.1,"data",color=GREEN,fontsize=10)
a=axs[1,3]; xs=np.array([0,.25,.25,.5,.5,.75,.75,1]); a.plot(xs,[.3,.3,.6,.6,.9,.9,1.2,1.2],color=BLUE,lw=2.6); a.set_title("Scalability",loc="left",pad=20)
a.text(0,1.045,"Servers වැඩි කළාම වැඩක් වෙනවද?",transform=a.transAxes,color=MUTE,fontsize=10)
for i in range(4):
    for j in range(i+1): a.add_patch(plt.Rectangle((.045+i*.25,.04+j*.13),.16,.1,fc=MUTE,alpha=.55))
a.text(.02,.66,"users",color=BLUE,fontsize=10); a.text(.02,.18,"servers",color=MUTE,fontsize=10)
for a in axs.flat:
    a.set_ylim(0,1.4); a.set_xlim(0,1.02); a.set_xticks([]); a.set_yticks([]); a.set_xlabel("කාලය",fontsize=9.5,color=MUTE)
for a in axs.flat[:6]: a.axhline(.7,color=INK,lw=1,ls=(0,(4,4)),zorder=0)
fig.text(.03,.955,"හැම test එකකම හැඩය (උස = users ගාණ, කඩ ඉර = බලාපොරොත්තු වෙන peak එක)",fontsize=14,weight="bold"); save(fig,"test-types.png")

# 5 spike vs autoscaling
t=np.linspace(0,12,961); dem=np.interp(t,[0,3,4,12],[10,10,100,100]); react=20+20*np.clip(np.floor(t-4.5),0,5); warm=np.where(t<1.5,20,120.)
print("autoscale catches up at min",t[(t>3)&(react>=dem)&(dem>=100)][0]); F=[]
for i in list(range(20,960,20))+[960]:
    fig,axs=plt.subplots(1,2,figsize=(10,4.3),dpi=88,sharey=True); fig.subplots_adjust(.075,.13,.985,.8,.07)
    for a,cap,ti,su in((axs[0],react,"සෙනඟ ආවට පස්සේ servers එකතු කරනවා","Servers පටන් ගන්නකම් users ලාට errors එනවා"),(axs[1],warm,"සෙනඟ එන්න කලින් servers එකතු කරනවා","සෙනඟ එද්දී servers සූදානම්")):
        a.set_xlim(0,12); a.set_ylim(0,135); a.grid(color=GRID); a.fill_between(t[:i+1],cap[:i+1],dem[:i+1],where=dem[:i+1]>cap[:i+1],color=RED,alpha=.35,lw=0)
        a.step(t[:i+1],cap[:i+1],color=GREEN,lw=2.6,where="post"); a.plot(t[:i+1],dem[:i+1],color=BLUE,lw=2.6); a.set_title(ti,loc="left",pad=22); a.text(0,1.035,su,transform=a.transAxes,color=MUTE,fontsize=10); a.set_xlabel("විනාඩි")
    axs[0].set_ylabel("තත්පරයට requests (දහසින්)")
    axs[0].text(.2,121,"Users ලාට ඕනේ ප්‍රමාණය",color=BLUE,weight="bold"); axs[0].text(.2,110,"Servers වලට පුළුවන් ප්‍රමාණය",color=GREEN,weight="bold")
    if t[i]>6.5: axs[0].text(4.45,76,"Fail වෙන\nrequests",color=RED,weight="bold",fontsize=10)
    F.append(frame(fig)); plt.close(fig)
gif(F,"spike-vs-autoscaling.gif",110)

# 6 soak leak
h=np.linspace(0,40,2000); saw=.16*((h%1.6)/1.6); mem=np.minimum(2+.05*h+saw-.16*(h/40),4)
fig,ax=plt.subplots(figsize=(10,4.2)); fig.subplots_adjust(.08,.14,.97,.88); ax.plot(h,mem,color=BLUE,lw=1.8); ax.axhline(4,color=RED,lw=1.6,ls="--"); ax.text(.4,4.06,"Memory සීමාව: 4 GB",color=RED,weight="bold")
ax.axvspan(0,1,color=GREEN,alpha=.25); ax.annotate("පැයක load test එකක් නතර වෙන්නේ මෙතනින්.\nතාම leak වුණේ 50 MB විතරයි. අවුලක් පේන්නේ නෑ.",xy=(1,2.12),xytext=(2.5,3.3),color=GREEN,weight="bold",arrowprops=dict(arrowstyle="-|>",color=GREEN))
ax.plot(40,4,"x",color=RED,ms=14,mew=3.5); ax.text(40.6,3.1,"පැය 40කට පස්සේ\nකඩා වැටෙනවා",color=RED,weight="bold",ha="right"); ax.set_xlim(0,41.5); ax.set_ylim(1.7,4.3)
ax.set_xlabel("සාමාන්‍ය load එකක් එක්ක වැඩ කරපු පැය ගාණ"); ax.set_ylabel("පාවිච්චි වුණු memory (GB)"); ax.set_title("හෙමින් වෙන memory leak එකක්: හොයාගන්න soak test එකක්ම ඕනේ",loc="left"); ax.grid(color=GRID); save(fig,"soak-memory-leak.png")

# 7 open vs closed
r=np.random.default_rng(3); starts=[]
for u in range(500):
    z=r.uniform(0,5)
    while z<130: starts.append(z); z+=(r.uniform(4,16) if 40<=z<80 else .5)+r.uniform(3.5,5.5)
op=np.arange(0,130,.01); ed=np.arange(0,121,5); c=np.histogram(starts,ed)[0]/5; o=np.histogram(op,ed)[0]/5; m=ed[:-1]+2.5
sl=(m>50)&(m<80); print("closed normal",c[m<40].mean().round(2),"closed slow",c[sl].mean().round(2),"open",o.mean())
fig,ax=plt.subplots(figsize=(10,4.3)); fig.subplots_adjust(.08,.14,.97,.88); ax.axvspan(40,80,color=RED,alpha=.1); ax.text(60,149,"System එක හෙමින් වෙනවා\n(උත්තරයකට තත්පර 0.5 වෙනුවට\n10ක් විතර යනවා)",ha="center",va="top",color=RED,weight="bold",fontsize=10)
ax.plot(m,o,color=ORANGE,lw=2.8); ax.plot(m,c,color=BLUE,lw=2.8); ax.text(100,112,"Open: අලුත් users\nදිගටම එනවා",color=ORANGE,weight="bold",ha="center"); ax.text(62,51,"Closed: users 500ම\nබලාගෙන ඉන්නවා,\nඒ නිසා බර අඩු වෙනවා",color=BLUE,weight="bold",ha="center")
ax.set_ylim(0,155); ax.set_xlim(0,120); ax.grid(color=GRID); ax.set_xlabel("තත්පර"); ax.set_ylabel("තත්පරයකට යවන අලුත් requests"); ax.set_title("System එක හෙමින් වුණාම open සහ closed workloads හැසිරෙන්නේ දෙවිදිහකට",loc="left"); save(fig,"open-vs-closed.png")

# 8 virtual user timeline
fig,ax=plt.subplots(figsize=(10,3.9)); fig.subplots_adjust(.02,.13,.98,.88); ax.set_xlim(-5,36); ax.set_xticks(range(0,36,5)); ax.set_ylim(.3,3.75); ax.set_yticks([]); ax.spines["left"].set_visible(False)
for k,y in enumerate((3,2,1)):
    x=k*5; ax.text(-4.8,y,f"User {k+1}",va="center",weight="bold")
    if k: ax.plot([0,x-.2],[y,y],color=GRID,lw=2,ls=":")
    for nme,rt,th in(("මුල් පිටුව",1.2,5),("හොයනවා",1.8,7),("Cart එකට",1.2,4),("ගෙවනවා",2.4,0)):
        ax.add_patch(plt.Rectangle((x,y-.2),rt,.4,fc=BLUE)); ax.text(x+rt/2,y+.3,nme,ha="center",fontsize=9.5,color=BLUE,weight="bold"); x+=rt
        if th: ax.add_patch(plt.Rectangle((x,y-.2),th,.4,fc="#F3D3B0")); ax.text(x+th/2,y,"think time",ha="center",va="center",fontsize=9.5,color="#8A4B0D"); x+=th
ax.annotate("",xy=(10,.55),xytext=(0,.55),arrowprops=dict(arrowstyle="<->",color=INK,lw=1.8)); ax.text(10.5,.55,"ramp-up: users එකවර නෙවෙයි, එක්කෙනා පස්සේ එක්කෙනා එනවා",va="center",fontsize=10.5)
ax.set_xlabel("තත්පර"); ax.set_title("Virtual users තුන් දෙනෙක්: නිල් = උත්තරය එනකම් ඉන්නවා, තැඹිලි = කියවනවා, type කරනවා",loc="left"); save(fig,"virtual-user-timeline.png")

# 9 SLI SLO SLA
fig,ax=plt.subplots(figsize=(10,3.6)); fig.subplots_adjust(.01,.02,.99,.98); ax.axis("off"); ax.set_xlim(0,10); ax.set_ylim(0,3.6)
for x,c,a,b,d in((.1,BLUE,"SLI: මැනපු ගාණ","අපිට ලැබුණේ කොච්චරද?","\"මේ මාසේ checkouts වලින්\n96.2%ක් තත්පර 2කින්\nඉවර වුණා\""),(3.45,ORANGE,"SLO: අපේම ඉලක්කය","අපිට ඕනේ කොච්චරද?","\"Checkouts වලින් 95%ක්\nතත්පර 2කින් ඉවර\nවෙන්න ඕනේ\""),(6.8,RED,"SLA: ගිවිසුම","පොරොන්දුව මොකක්ද,\nකැඩුවොත් ගෙවන්නේ කොච්චරද?","\"90%ට වඩා අඩු වුණොත්,\nපාරිභෝගිකයන්ට 10%ක්\nආපහු දෙනවා\"")):
    ax.add_patch(FancyBboxPatch((x,.15),3.05,3.25,boxstyle="round,pad=0,rounding_size=.12",fc="white",ec=c,lw=2)); box(ax,x,2.7,3.05,.7,c,a,13)
    ax.text(x+1.52,2.2,b,ha="center",va="center",color=MUTE,fontsize=11); ax.text(x+1.52,1.0,d,ha="center",va="center",fontsize=12,weight="bold")
for x in(3.17,6.52): ax.text(x+.13,1.6,"›",ha="center",va="center",fontsize=22,color=MUTE)
save(fig,"sli-slo-sla.png")

# 10 process
fig,ax=plt.subplots(figsize=(11,4.6)); fig.subplots_adjust(.01,.01,.99,.99); ax.axis("off"); ax.set_xlim(0,11); ax.set_ylim(0,4.6); W,H=2.3,1.1
top=[("1. ඉලක්ක දාගන්න","ඇති තරම් වේගවත්\nකියන්නේ මොකක්ද?",BLUE),("2. Users model කරන්න","කවුද මොනවද කරන්නේ,\nකොච්චර නිතරද?",BLUE),("3. සූදානම් වෙන්න","Environment, test data,\nmonitoring",BLUE),("4. Scripts ලියන්න","User කෙනෙක් වගේ\nහැසිරෙන්න උගන්වන්න",BLUE)]
bot=[("8. හදලා මනින්න","එක දෙයක් වෙනස් කරලා\nආයෙත් test කරන්න",ORANGE),("7. ප්‍රතිඵල බලන්න","හෙමින්ම වැඩ කරන\nකොටස හොයන්න",ORANGE),("6. Test එක කරන්න","Load, stress, spike,\nsoak",ORANGE),("5. Smoke test","Users 1ක් 2ක්: scripts\nවැඩ කරනවද?",GREEN)]
def step(x,y,a,b,c):
    ax.add_patch(FancyBboxPatch((x,y),W,H,boxstyle="round,pad=0,rounding_size=.12",fc=c,ec="none")); ax.text(x+W/2,y+H*.74,a,ha="center",va="center",color="white",weight="bold",fontsize=12.5); ax.text(x+W/2,y+H*.32,b,ha="center",va="center",color="white",fontsize=10)
X=[.15+i*2.8 for i in range(4)]
for x,s in zip(X,top): step(x,3.2,*s)
for x,s in zip(X,bot): step(x,1.2,*s)
for i in range(3): arrow(ax,(X[i]+W+.04,3.75),(X[i+1]-.04,3.75)); arrow(ax,(X[i+1]-.04,1.75),(X[i]+W+.04,1.75))
arrow(ax,(X[3]+W/2,3.15),(X[3]+W/2,2.35)); arrow(ax,(X[0]+W/2,1.15),(X[2]+W/2,1.15),ORANGE,.28,2.4); ax.text((X[0]+X[2]+W)/2,.12,"ඉලක්ක සපුරනකම් ආයෙ ආයෙත් කරන්න",ha="center",color=ORANGE,weight="bold",fontsize=12)
save(fig,"testing-process.png")

# 11 bottleneck
fig,ax=plt.subplots(figsize=(11,4)); fig.subplots_adjust(.01,.02,.99,.98); ax.axis("off"); ax.set_xlim(0,11); ax.set_ylim(0,4)
S=[("Load balancer",1000,BLUE),("Web servers",500,BLUE),("App servers",300,BLUE),("Database",100,RED)]; x=.7; mid=2
for i,(nme,cap,c) in enumerate(S):
    hh=2.5*(cap/1000)**.62; ax.add_patch(plt.Rectangle((x,mid-hh/2),1.75,hh,fc=c,alpha=.9)); ax.text(x+.87,3.58,nme,ha="center",weight="bold",fontsize=12); ax.text(x+.87,mid,f"තත්පරයට\n{cap:,}" if cap>100 else "තත්පරයට 100",ha="center",va="center",color="white",weight="bold",fontsize=11.5)
    if i<3:
        h2=2.5*(S[i+1][1]/1000)**.62; ax.add_patch(Polygon([(x+1.75,mid-hh/2),(x+2.25,mid-h2/2),(x+2.25,mid+h2/2),(x+1.75,mid+hh/2)],fc="#BFD3E8"))
    x+=2.25
arrow(ax,(.05,mid),(.65,mid),INK); arrow(ax,(x-.45,mid),(x+.1,mid),RED,lw=2.6); ax.text(x+.2,mid,"යන්නේ\nතත්පරයට\n100යි",va="center",color=RED,weight="bold",fontsize=12)
ax.text(5.4,.3,"මුළු system එකේම වේගය තීරණය කරන්නේ පටුම කොටසයි",ha="center",fontsize=13,weight="bold"); save(fig,"bottleneck.png")

# 12 knee curve: exact mean value analysis, one resource (10 ms per request, 1 s think time)
D,Z=.01,1.; Q=0; N=np.arange(1,301); X_=[];R_=[]
for k in N: R=D*(1+Q); X=k/(R+Z); Q=X*R; X_.append(X); R_.append(R)
X_=np.array(X_);R_=np.array(R_)*1000
for k in(50,100,200,300): print("users",k,"tput",X_[k-1].round(1),"resp",R_[k-1].round(0))
F=[]
for i in list(range(5,300,6))+[299]:
    fig,axs=plt.subplots(2,1,figsize=(9,5.6),dpi=88,sharex=True); fig.subplots_adjust(.1,.1,.97,.9,hspace=.22)
    for a,y,l,ym,c in((axs[0],X_,"තත්පරයකට ඉවර\nවෙන requests",130,BLUE),(axs[1],R_,"Response time (ms)",2300,RED)):
        for x0,x1,z in((0,80,GREEN),(80,120,ORANGE),(120,306,RED)): a.axvspan(x0,x1,color=z,alpha=.1,lw=0)
        a.set_xlim(0,306); a.set_ylim(0,ym); a.plot(N[:i+1],y[:i+1],color=c,lw=3); a.plot(N[i],y[i],"o",color=c,ms=8); a.set_ylabel(l)
    for x0,l,z in((40,"සුවපහසුයි",GREEN),(100,"Knee",ORANGE),(210,"බර වැඩියි: users වැඩි වුණාට වැඩ වැඩි නෑ",RED)): axs[0].text(x0,118,l,ha="center",color=z,weight="bold",fontsize=10.5)
    axs[1].set_xlabel("එකවර ඉන්න users ගාණ"); fig.suptitle(f"Users {N[i]}:  තත්පරයට requests {X_[i]:.0f},  response time {R_[i]:,.0f} ms",x=.1,ha="left",weight="bold",fontsize=13)
    F.append(frame(fig)); plt.close(fig)
gif(F,"knee-curve.gif",120)
