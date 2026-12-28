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

# ---- Part 2 ----
part("2. First Tests with k6")

def people(ax,x,y,n,on,c,r=.105,gap=.29,row=5):
    """n little people in rows of five. The first "on" people are coloured, the others are grey."""
    for i in range(n):
        px,py,col=x+(i%row)*gap,y-(i//row)*.62,c if i<on else "#D3DAD7"
        ax.add_patch(Circle((px,py),r,fc=col,ec="none")); ax.add_patch(FancyBboxPatch((px-r*1.1,py-r*3.1),r*2.2,r*1.75,boxstyle=f"round,pad=0,rounding_size={r*.8}",fc=col,ec="none"))

# 13 k6 and the practice shop
fig,ax=plt.subplots(figsize=(11,4.5)); fig.subplots_adjust(.01,.01,.99,.99); ax.axis("off"); ax.set_xlim(0,11); ax.set_ylim(0,4.5)
ax.add_patch(FancyBboxPatch((.1,.1),10.8,4.3,boxstyle="round,pad=0,rounding_size=.18",fc="#EEF2F0",ec=GRID,lw=2)); ax.text(.4,4.0,"ඔබේම පරිගණකය",weight="bold",fontsize=13,color=MUTE)
for x,w,c,a,b in((.4,2.9,BLUE,"k6","දෙවෙනි terminal එක:  k6 run load.js"),(5.1,2.3,GREEN,"පුහුණු තේ කඩේ","පළවෙනි terminal එක:  node shop.js"),(8.4,2.2,ORANGE,"Database","බොරු database එකක්")):
    ax.add_patch(FancyBboxPatch((x,1.0),w,2.6,boxstyle="round,pad=0,rounding_size=.12",fc="white",ec=c,lw=2.5)); box(ax,x,2.95,w,.65,c,a,13.5); ax.text(x+w/2,.62,b,ha="center",va="center",fontsize=10.5,color=MUTE)
people(ax,.86,2.62,10,10,BLUE,gap=.49); ax.text(1.85,1.22,"බොරු users ගොඩක්",ha="center",va="center",fontsize=10.5)
for i,l in enumerate(("Home","Search","Product","Cart","Pay")): ax.text(6.25,2.68-i*.35,l,ha="center",va="center",fontsize=11.5)
for i in range(10): ax.add_patch(plt.Rectangle((8.62+(i%5)*.37,2.35-(i//5)*.42),.28,.3,fc=ORANGE if i<4 else "white",ec=ORANGE,lw=1.5))
ax.text(9.5,1.5,"Connections 10ක්:\n4කට වැඩ, 6ක් නිදහස්",ha="center",va="center",fontsize=10.5)
arrow(ax,(3.4,2.75),(5.0,2.75),BLUE,lw=2.6); ax.text(4.2,2.93,"requests",ha="center",color=BLUE,weight="bold",fontsize=11); arrow(ax,(5.0,2.3),(3.4,2.3),GREEN,lw=2.6); ax.text(4.2,1.98,"උත්තර",ha="center",color=GREEN,weight="bold",fontsize=11)
ax.text(4.2,1.38,"k6 මනින්නේ\nමේ වෙලාව",ha="center",va="center",fontsize=11,weight="bold"); arrow(ax,(7.5,2.55),(8.3,2.55),MUTE,lw=2.2); arrow(ax,(8.3,2.2),(7.5,2.2),MUTE,lw=2.2)
save(fig,"k6-and-shop.png")

# 14 the three parts of a script
fig,ax=plt.subplots(figsize=(11,4.7)); fig.subplots_adjust(.01,.01,.99,.99); ax.axis("off"); ax.set_xlim(0,11); ax.set_ylim(0,4.7)
for y,h,c,n,a,b,code in((3.65,.95,BLUE,"1","මට ඕනේ මොනවද?","Requests යවන්නයි විරාම ගන්නයි tools",["import http from \"k6/http\";","import { sleep } from \"k6\";"]),
    (2.0,1.5,ORANGE,"2","කොච්චරක් ඕනෙද?","User එක්කෙනයි, තත්පර 10ක්",["export const options = {","  vus: 1,","  duration: \"10s\",","};"]),
    (.15,1.7,GREEN,"3","හැම user කෙනෙක්ම කරන්නේ?","පිටුව අරිනවා, ඉන්නවා, ආයෙත් මුල ඉඳන්",["export default function () {","  http.get(\"http://localhost:3000/\");","  sleep(1);","}"])):
    ax.add_patch(FancyBboxPatch((.1,y),5.9,h,boxstyle="round,pad=0,rounding_size=.1",fc="white",ec=c,lw=2.5)); step_=h/(len(code)+.35)
    for i,l in enumerate(code): ax.text(.35,y+h-(i+.68)*step_,l,va="center",fontsize=12,family="Consolas")
    m=y+h/2; ax.plot([6.1,6.75],[m,m],color=c,lw=2.5); ax.add_patch(Circle((7.05,m),.3,fc=c,ec="none")); ax.text(7.05,m-.02,n,ha="center",va="center",color="white",weight="bold",fontsize=14)
    ax.text(7.55,m+.17,a,va="center",weight="bold",fontsize=13.5,color=c); ax.text(7.55,m-.2,b,va="center",fontsize=11.5)
save(fig,"script-parts.png")

# 15 fast but wrong: median times of the product page, measured with smoke.js
fig,ax=plt.subplots(figsize=(10,2.9)); fig.subplots_adjust(.02,.06,.98,.84); ax.axis("off"); ax.set_xlim(0,42); ax.set_ylim(0,2)
for y,v,c,a,b in((1.12,27.0,GREEN,"හරි පිටුව: status 200","පෙන්වන්නේ \"Ginger Tea 100 g\""),(.12,1.1,RED,"වැරදි පිටුව: status 200","පෙන්වන්නේ \"Something went wrong\"")):
    ax.add_patch(plt.Rectangle((11.2,y),v,.62,fc=c)); ax.text(10.9,y+.43,a,ha="right",va="center",weight="bold",fontsize=11.5,color=c); ax.text(10.9,y+.13,b,ha="right",va="center",fontsize=10.5); ax.text(11.2+v+.4,y+.31,f"{v:.0f} ms",va="center",weight="bold",fontsize=14,color=c)
ax.set_title("Error page එක ඇත්තම පිටුවට වඩා වේගවත්",loc="left",pad=12); save(fig,"fast-but-wrong.png")

# 16 one visit
fig,ax=plt.subplots(figsize=(11.5,3.5)); fig.subplots_adjust(.01,.01,.99,.99); ax.axis("off"); ax.set_xlim(0,11.5); ax.set_ylim(0,3.5)
for i,(l,n,c) in enumerate((("Home",10,BLUE),("Search",10,BLUE),("Product",10,BLUE),("Cart",3,ORANGE),("Pay",1,GREEN))):
    x=.15+i*2.32; ax.add_patch(FancyBboxPatch((x,.75),1.75,2.55,boxstyle="round,pad=0,rounding_size=.12",fc="white",ec=c,lw=2.2)); box(ax,x,2.65,1.75,.65,c,l,13)
    people(ax,x+.3,2.27,10,n,c); ax.text(x+.875,.98,f"10න් {n}",ha="center",va="center",weight="bold",fontsize=12.5,color=c)
    if i<4: arrow(ax,(x+1.8,2.0),(x+2.27,2.0),INK,lw=2.2); ax.text(x+2.035,1.62,"විරාමය",ha="center",va="center",fontsize=8.4,color=MUTE)
ax.text(5.75,.32,"උදාහරණයක්: 10 දෙනෙක් ආවොත්, 3 දෙනෙක් cart එකට දානවා, එක්කෙනෙක් ගෙවනවා",ha="center",va="center",fontsize=12); save(fig,"visitor-journey.png")

def series(ax,x,y,c,l=None,lw=2.6): ax.plot(x,y,color=c,lw=lw,label=l)
def goal(ax,y,t,x,c=INK,va="bottom"): ax.axhline(y,color=c,lw=1.6,ls=(0,(5,4)),zorder=3); ax.text(x,y+(8 if va=="bottom" else -14),t,color=c,fontsize=10.5,va=va,weight="bold")

# 17 the load test, measured with load.js in steps of 5 seconds
users=[8,18,28,38,48,58]+[60]*25+[41,13]
search=[253,253,253,253,254,262,255,253,254,253,270,253,253,254,253,253,253,255,254,254]+[253]*13
product=[28,28,28,29,28,28,63,29,28,28,29,28,28,29,28,29,29,28,30,28,28,28,28,28,28,28,28,28,28,29,28,27,28]
x=np.arange(len(users))*5+2.5
fig,(a,b)=plt.subplots(2,1,figsize=(10,5.4),sharex=True); fig.subplots_adjust(.085,.1,.98,.93,hspace=.3)
for ax in(a,b):
    ax.grid(color=GRID)
    for x0,x1,c in((0,30,ORANGE),(30,150,GREEN),(150,165,ORANGE)): ax.axvspan(x0,x1,color=c,alpha=.08,lw=0)
a.fill_between(x,users,color=BLUE,alpha=.18); series(a,x,users,BLUE,lw=3); a.set_ylim(0,84); a.set_title("Virtual users",loc="left")
for x0,l,c in((15,"ramp-up",ORANGE),(90,"steady: මනින්නේ මෙතන",GREEN),(157.5,"ramp-\ndown",ORANGE)): a.text(x0,80,l,ha="center",va="top",color=c,weight="bold",fontsize=10.5)
series(b,x,search,RED); series(b,x,product,BLUE); goal(b,500,"Search ඉලක්කය: 500 ms",1,RED); goal(b,200,"Product ඉලක්කය: 200 ms",1,BLUE,"top")
b.text(163,268,"Search",ha="right",color=RED,weight="bold"); b.text(163,44,"Product",ha="right",color=BLUE,weight="bold"); b.set_ylim(0,600); b.set_xlim(0,165)
b.set_title("Response time (ms): උත්තරවලින් 95%ක් ආවේ මේ වෙලාව ඇතුළත",loc="left"); b.set_xlabel("Test එක පටන් අරගෙන ගිය තත්පර"); save(fig,"load-test-run.png")

# 18 stress and spike, measured with load.js and other stages
S=(("Stress: users 60, ඊට පස්සේ 120, ඊට පස්සේ 180",[12,27,42,56,60,60,60,60,60,60,60,60,71,86,101,116]+[120]*8+[131,146,161,176]+[180]*9+[134,35],
    [253,253,253,254,253,253,254,253,253,253,253,254,253,270,258,380,409,498,472,377,353,336,460,378,390,487,889,986,1014,1018,1070,1060,1136,983,968,1150,892,264,252]),
   ("Spike: එකපාරටම users 200ක්",[4,9,14,19,163]+[200]*9+[108]+[20]*7,[253,253,253,253,557,1651,1454,1378,1432,1309,1497,1112,1258,1141,610,253,253,252,253,253,253,253]))
fig,axs=plt.subplots(2,2,figsize=(11.5,5.6),sharex="col"); fig.subplots_adjust(.065,.1,.985,.92,.13,.3)
for j,(t,u,p) in enumerate(S):
    x=np.arange(len(u))*5+2.5; a,b=axs[0,j],axs[1,j]
    a.fill_between(x,u,color=BLUE,alpha=.18); series(a,x,u,BLUE,lw=3); a.set_title(t,loc="left"); a.set_ylim(0,230); a.set_xlim(0,x[-1]+2.5); a.grid(color=GRID); b.grid(color=GRID)
    b.fill_between(x,500,p,where=np.array(p)>500,interpolate=True,color=RED,alpha=.2); series(b,x,p,RED); b.set_ylim(0,1900); b.axhline(500,color=INK,lw=1.5,ls=(0,(5,4))); b.set_xlabel("තත්පර")
axs[0,0].set_ylabel("Virtual users"); axs[1,0].set_ylabel("Search, p95 (ms)"); axs[1,0].text(3,580,"ඉලක්කය: 500 ms",weight="bold",fontsize=10.5); axs[1,1].text(75,900,"සෙනඟ අඩු වුණාම\nආයෙත් වේගවත්",color=GREEN,weight="bold",fontsize=10)
save(fig,"stress-and-spike.png")

# 19 where to look in the summary. The text is the real output of load.js, without the lines that are not needed here
T_=["  █ THRESHOLDS","    http_req_duration{name:Product}","    ✓ 'p(95)<200' p(95)=28.45ms","    http_req_duration{name:Search}","    ✓ 'p(95)<500' p(95)=253.43ms","    http_req_failed","    ✓ 'rate<0.01' rate=0.00%","","  █ TOTAL RESULTS","    checks_failed......: 0.00%   0 out of 7770","",
"    http_req_duration........: avg=94.35ms  med=26.57ms  max=380.23ms p(95)=253.16ms","      { name:Product }.......: avg=26.94ms  med=26.47ms  max=101.96ms p(95)=28.45ms","      { name:Search }........: avg=251.85ms med=251.44ms max=298.35ms p(95)=253.43ms","    http_req_failed..........: 0.00%  0 out of 7770","    http_reqs................: 7770   47.390139/s","",
"    iterations...............: 2278   13.893789/s","    vus_max..................: 60     min=60        max=60"]
fig,ax=plt.subplots(figsize=(11,6.6)); fig.subplots_adjust(.01,.01,.99,.99); ax.axis("off"); ax.set_xlim(0,100); ax.set_ylim(len(T_)+.4,-.9)
ax.add_patch(FancyBboxPatch((7,-.7),92,len(T_)+.9,boxstyle="round,pad=0,rounding_size=.9",fc="white",ec=GRID,lw=2,mutation_aspect=.22))
for rows,c,n in(((0,6),GREEN,"3"),((9,9),RED,"2"),((11,11),ORANGE,"4"),((12,13),"#7B4BA0","5"),((14,14),RED,"2"),((17,18),BLUE,"1")):
    ax.add_patch(plt.Rectangle((8,rows[0]-.46),90,rows[1]-rows[0]+.92,fc=c,alpha=.13,ec="none")); m=sum(rows)/2; ax.plot([5.2,8],[m,m],color=c,lw=2.5); ax.plot(3.4,m,"o",color=c,ms=27); ax.text(3.4,m+.02,n,ha="center",va="center",color="white",weight="bold",fontsize=14)
for i,l in enumerate(T_): ax.text(8.6,i,l,va="center",fontsize=11.6,family=["Consolas","Segoe UI Symbol"])
save(fig,"read-the-summary.png")

# 20 an average hides a short peak: simulated with the shape of the GitLab story, 300 per second on average and 3 times as much in the peak
r=np.random.default_rng(4); t=np.arange(0,180); per=248+496*np.exp(-((t%60)-5.5)**2/(2*2.5**2))+r.normal(0,9,180)
print("average per minute",per.reshape(3,60).mean(axis=1).round(0),"highest",per.max().round(0))
fig,ax=plt.subplots(figsize=(10,4.3)); fig.subplots_adjust(.085,.13,.98,.9); ax.grid(color=GRID); ax.fill_between(t,500,per,where=per>500,interpolate=True,color=RED,alpha=.35); series(ax,t,per,BLUE,lw=2.2)
ax.plot([0,180],[300,300],color=ORANGE,lw=3.5); ax.axhline(500,color=RED,lw=1.6,ls=(0,(5,4))); ax.text(178,312,"විනාඩියක average එක: 300",ha="right",color=ORANGE,weight="bold"); ax.text(178,512,"System එකට පුළුවන් 500යි",ha="right",color=RED,weight="bold")
ax.text(16,640,"තත්පරෙන් තත්පරේට\n750ක් වෙනකම් යනවා,\nerrors එනවා",color=BLUE,weight="bold"); ax.set_xlim(0,180); ax.set_ylim(0,820); ax.set_xticks([0,60,120,180]); ax.set_xticklabels(["0:00","1:00","2:00","3:00"])
ax.set_xlabel("විනාඩි"); ax.set_ylabel("තත්පරයට අලුත් connections"); ax.set_title("එකම traffic එක, බලන විදිහ දෙකයි (පරිගණකයෙන් හදපු ගණන්)",loc="left"); save(fig,"average-hides-peak.png")

# 21 the limit before and after the repair, measured with limit.js
fig,ax=plt.subplots(figsize=(10,4.6)); fig.subplots_adjust(.085,.13,.98,.9); ax.grid(color=GRID)
B=([10,20,30,40],[254,254,334,3740]); A=([10,20,30,40,60,100],[28,29,28,28,28,30])
ax.axvspan(35,104,color=RED,alpha=.06,lw=0); ax.axvline(35,color=RED,lw=1.6,ls=(0,(5,4))); ax.annotate("ගණනය කරපු සීමාව\n(පරණ කඩේ): 35",xy=(35.3,1700),xytext=(41.5,1700),color=RED,va="center",weight="bold",arrowprops=dict(arrowstyle="-|>",color=RED,lw=1.8))
ax.plot(*B,"o-",color=RED,lw=3,ms=9); ax.plot(*A,"o-",color=GREEN,lw=3,ms=9); ax.axhline(500,color=INK,lw=1.5,ls=(0,(5,4))); ax.text(103,590,"ඉලක්කය: 500 ms",ha="right",weight="bold",fontsize=10.5)
ax.text(41.5,3740,"Visits 40: 3,740 ms",color=RED,va="center",weight="bold"); ax.text(30,620,"334 ms",color=RED,ha="right",weight="bold",fontsize=10.5); ax.text(100,150,"Visits 100: 30 ms",color=GREEN,ha="right",weight="bold")
ax.text(9,1050,"හදන්න කලින්",color=RED,weight="bold",fontsize=12); ax.text(70,150,"හැදුවාට පස්සේ",color=GREEN,ha="center",weight="bold",fontsize=12)
ax.set_xlim(5,104); ax.set_ylim(-60,4050); ax.set_xticks([10,20,30,40,60,80,100]); ax.set_xlabel("තත්පරයට අලුත් visits"); ax.set_ylabel("Search, p95 (ms)"); ax.set_title("එකම test එක, එක දෙයක් හදන්න කලිනුයි පස්සෙයි",loc="left"); save(fig,"limit-before-after.png")

# 22 the queue in front of the database: simulated with the rules of shop.js and visitor.js
def database(rate,search,seed,T=20.):
    """Returns busy connections (0 free, 1 short question, 2 search) and queue length, four times per second."""
    import heapq
    r=np.random.default_rng(seed); ask=[]
    for t in np.arange(0,T,1/rate):
        t+=r.uniform(.5,1.5); ask.append((t,search,2)); t+=search+r.uniform(.5,1.5); ask.append((t,.025,1))
        if r.random()<.3: t+=r.uniform(.5,1.5); ask.append((t,.025,1))
    free=[(0.,i) for i in range(10)]; heapq.heapify(free); work=[]
    for t,d,k in sorted(ask): f,i=heapq.heappop(free); s=max(f,t); heapq.heappush(free,(s+d,i)); work.append((t,s,s+d,i,k))
    ts=np.arange(2.5,T,.25); busy=np.zeros((len(ts),10),int); q=[]
    for n,t in enumerate(ts):
        q.append(sum(a<=t<s for a,s,_,_,_ in work))
        for a,s,e,i,k in work:
            if s<=t<e: busy[n,i]=k
    return ts-2.5,busy,q
R_=(("තත්පරයට visits 30ක්",GREEN,database(30,.25,2)),("තත්පරයට visits 40ක්",RED,database(40,.25,2)),("තත්පරයට visits 40ක්, හැදුවාට පස්සේ",GREEN,database(40,.025,2)))
print("database queue at the end",[q[-1] for _,_,(_,_,q) in R_],"longest",[max(q) for _,_,(_,_,q) in R_]); F=[]
for n in range(0,len(R_[0][2][0])):
    fig,ax=plt.subplots(figsize=(9.6,5.2),dpi=88); fig.subplots_adjust(.01,.01,.99,.99); ax.axis("off"); ax.set_xlim(0,9.6); ax.set_ylim(0,5.2)
    for j,(l,c,(ts,busy,q)) in enumerate(R_):
        y=3.75-j*1.65; ax.text(.15,y+1.02,l,weight="bold",fontsize=12.5,color=c); ax.text(9.45,y+1.02,f"පෝලිමේ: {q[n]}",weight="bold",fontsize=12.5,color=c if q[n] else MUTE,ha="right")
        for i in range(10): ax.add_patch(plt.Rectangle((6.0+(i%5)*.7,y+.45-(i//5)*.45),.6,.37,fc={0:"white",1:BLUE,2:ORANGE}[busy[n,i]],ec=MUTE,lw=1.2))
        w=min(q[n],54); ax.scatter(5.6-(np.arange(w)//3)*.27,y+.62-(np.arange(w)%3)*.29,s=62,color=c,lw=0)
        if q[n]>54: ax.text(.12,y+.33,f"+{q[n]-54}",color=c,weight="bold",fontsize=11,va="center")
        if q[n]==0: ax.text(5.5,y+.33,"පෝලිමක් නෑ",color=MUTE,ha="right",va="center")
    ax.text(.15,.06,f"තත්පර {ts[n]:.1f} (පරිගණකයෙන් හදපු)",fontsize=11,color=MUTE)
    for x,c,l in((3.9,ORANGE,"search"),(5.0,BLUE,"කෙටි ප්‍රශ්නයක්"),(6.95,"white","නිදහස් connection එකක්")): ax.add_patch(plt.Rectangle((x,.05),.24,.2,fc=c,ec=MUTE,lw=1)); ax.text(x+.33,.06,l,fontsize=11,color=MUTE)
    F.append(frame(fig)); plt.close(fig)
gif(F,"database-queue.gif",170)

# 23 the automatic test
fig,ax=plt.subplots(figsize=(11.5,3.9)); fig.subplots_adjust(.01,.01,.99,.99); ax.axis("off"); ax.set_xlim(0,11.5); ax.set_ylim(0,3.9)
for x,c,a,b in((.15,BLUE,"1. වෙනසක්","ඔබ අලුත් version එකක්\nGitHub එකට දානවා"),(3.05,BLUE,"2. අලුත් පරිගණකයක්","GitHub ඒක පටන් අරගෙන\nතේ කඩේ අරිනවා"),(5.95,BLUE,"3. Smoke test එක","k6 වැදගත්ම පිටු\nපරීක්ෂා කරනවා")):
    ax.add_patch(FancyBboxPatch((x,1.15),2.4,1.7,boxstyle="round,pad=0,rounding_size=.12",fc="white",ec=c,lw=2.3)); box(ax,x,2.22,2.4,.63,c,a,12); ax.text(x+1.2,1.68,b,ha="center",va="center",fontsize=11)
for x in(2.6,5.5): arrow(ax,(x,2.0),(x+.4,2.0),INK,lw=2.4)
for y,c,a,b in((2.45,GREEN,"Exit code 0","ඉස්සරහට යන්න"),(.35,RED,"Exit code 99","නවතිලා හදන්න")):
    ax.add_patch(FancyBboxPatch((9.1,y),2.25,1.1,boxstyle="round,pad=0,rounding_size=.12",fc=c,ec="none")); ax.text(10.22,y+.74,a,ha="center",va="center",color="white",weight="bold",fontsize=12.5); ax.text(10.22,y+.34,b,ha="center",va="center",color="white",fontsize=11.5)
arrow(ax,(8.4,2.2),(9.05,2.95),GREEN,lw=2.6); arrow(ax,(8.4,1.8),(9.05,1.0),RED,lw=2.6); arrow(ax,(9.05,.55),(1.35,1.1),RED,-.12,2.4); ax.text(4.9,.72,"හදලා ආයෙත් බලන්න",ha="center",color=RED,weight="bold",fontsize=11.5)
save(fig,"automatic-test.png")

# 24 many small steps: every release is 5% slower
n=np.arange(11); v=200*1.05**n; fig,ax=plt.subplots(figsize=(10,4.3)); fig.subplots_adjust(.07,.13,.98,.9)
ax.bar(n,v,color=[GREEN if y<=220 else ORANGE if y<=300 else RED for y in v],width=.68)
for i,y in zip(n,v): ax.text(i,90,f"{y:.0f}",ha="center",va="center",fontsize=11.5,weight="bold",color="white")
ax.axhline(300,color=RED,lw=1.7,ls=(0,(5,4))); ax.text(-.45,313,"ස්ථිර ඉලක්කය 300 ms: නාද වෙන්නේ 9 වෙනි release එකේදී",color=RED,weight="bold"); ax.axhline(220,color="#A8580E",lw=1.7,ls=(0,(5,4))); ax.text(-.45,264,"Baseline + 10%: නාද වෙන්නේ\n2 වෙනි release එකේදී",color="#A8580E",weight="bold",va="center",linespacing=1.15)
ax.set_xticks(n); ax.set_xticklabels(["Baseline"]+[str(i) for i in n[1:]]); ax.set_xlabel("Release"); ax.set_ylabel("Response time (ms)"); ax.set_ylim(0,365); ax.set_xlim(-.5,10.5); ax.set_title("හැම release එකක්ම හෙමින් වෙන්නේ 5%කින් විතරයි (පරිගණකයෙන් හදපු ගණන්)",loc="left"); save(fig,"small-steps.png"); print("releases",v.round(0))
