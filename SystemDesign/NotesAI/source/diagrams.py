import collections
from chart_style import *

part("1. Fundamentals of System Design")

def canvas(w, h, size=None):
    fig, ax = plt.subplots(figsize=size or (w, h)); fig.subplots_adjust(.01, .01, .99, .99)
    ax.axis("off"); ax.set_xlim(0, w); ax.set_ylim(0, h); return fig, ax
def note(ax, x, y, t, c=MUTE, fs=11, ha="center", w="normal"): ax.text(x, y, t, color=c, fontsize=fs, ha=ha, va="center", weight=w)

# 1 small and large system
fig, ax = canvas(12, 5)
note(ax, 1.7, 4.65, "A small, new app", INK, 14, w="bold"); note(ax, 8.1, 4.65, "A large, busy app", INK, 14, w="bold")
ax.plot([3.6, 3.6], [.3, 4.8], color=GRID, lw=2)
box(ax, .7, 3.3, 2, .75, INK, "Users"); arrow(ax, (1.7, 3.25), (1.7, 2.65))
box(ax, .4, .9, 2.6, 1.7, BLUE, "One server\n\nCode + database", 12); note(ax, 1.7, .45, "Easy to build and repair")
box(ax, 4, 2.2, 1.2, .8, INK, "Users"); box(ax, 5.8, 2.2, 1.5, .8, ORANGE, "Load\nbalancer"); arrow(ax, (5.25, 2.6), (5.75, 2.6))
for y in (3.4, 2.2, 1.0):
    box(ax, 7.9, y, 1.4, .8, BLUE, "App server", 10.5); arrow(ax, (7.35, 2.6), (7.85, y + .4))
for y, c, t in ((3.4, GREEN, "Cache"), (2.2, "#1C4A80", "Database"), (1.0, MUTE, "Queue")):
    box(ax, 10.1, y, 1.6, .8, c, t); arrow(ax, (9.35, 2.6 if y == 2.2 else y + .4), (10.05, y + .4))
arrow(ax, (9.35, 3.6), (10.05, 2.85), rad=0); arrow(ax, (9.35, 1.6), (10.05, 2.35))
note(ax, 8, .45, "Handles more people and survives failures, but costs more work"); save(fig, "small-and-large-system.png")

# 2 journey of a request
fig, ax = canvas(12, 4.8)
box(ax, .2, 1.6, 1.5, 1, INK, "Your phone"); box(ax, .2, 3.5, 1.5, .9, MUTE, "DNS")
box(ax, 3, 1.6, 1.7, 1, ORANGE, "Load\nbalancer"); box(ax, 6, 1.6, 1.7, 1, BLUE, "App server")
box(ax, 9.6, 3, 1.8, 1, GREEN, "Cache"); box(ax, 9.6, .5, 1.8, 1, "#1C4A80", "Database")
def step(x, y, n): ax.add_patch(Circle((x, y), .19, fc="#F5C93B", ec=INK, lw=1.4, zorder=5)); ax.text(x, y - .01, n, ha="center", va="center", weight="bold", fontsize=11, zorder=6)
arrow(ax, (.75, 2.65), (.75, 3.45)); arrow(ax, (1.2, 3.45), (1.2, 2.65)); step(.45, 3.05, "1"); note(ax, 1.85, 3.05, "What is the address\nof photos.example?", ha="left", fs=10.5)
arrow(ax, (1.75, 2.25), (2.95, 2.25)); step(2.35, 2.55, "2"); arrow(ax, (4.75, 2.25), (5.95, 2.25)); step(5.35, 2.55, "3")
arrow(ax, (7.75, 2.35), (9.55, 3.4)); step(8.5, 3.12, "4"); note(ax, 8.35, 3.6, "First look here", fs=10.5)
arrow(ax, (7.75, 1.9), (9.55, 1.05)); step(8.8, 1.72, "5"); note(ax, 8.1, 1.02, "Only if the cache\ndoes not know", fs=10.5)
for a, b in (((5.95, 1.8), (4.75, 1.8)), ((2.95, 1.8), (1.75, 1.8))): arrow(ax, a, b, GREEN)
note(ax, 3.85, 1.2, "The answer travels back the same way", GREEN, 11.5, w="bold"); save(fig, "request-journey.png")

# 3 estimate for the photo app
fig, ax = canvas(12, 4.3)
box(ax, .2, 1.65, 2.3, 1, INK, "1 million people\nper day", 12)
R1 = [("20 photos each", "20 million views\nper day", "200 views\nper second", BLUE), ("1 in 10 uploads one", "100,000 uploads\nper day", "1 upload\nper second", ORANGE), ("2 MB each", "", "200 GB\nper day", GREEN)]
for y, (how, mid, end, c) in zip((3, 1.65, .3), R1):
    box(ax, 9.3, y, 2.4, 1, c, end, 13)
    if mid:
        box(ax, 5, y, 2.6, 1, "#DCE6F0", mid, 11.5, INK); arrow(ax, (2.55, 2.15), (4.95, y + .5)); note(ax, 3.55, y + (.38 if y > 2 else .22), how, fs=10.5); arrow(ax, (7.65, y + .5), (9.25, y + .5)); note(ax, 8.45, y + .75, "÷ 100,000", fs=11)
arrow(ax, (6.3, 1.6), (9.25, .8)); note(ax, 7.2, .8, "× 2 MB each", fs=11); note(ax, .2, 4, "From people to numbers (example)", INK, 13, "left", "bold"); save(fig, "photo-app-estimate.png")

# 4 storage growth: 200 GB per day
years = np.linspace(0, 5, 100); one = years * 365 * .2; print("storage after 5 years", one[-1], one[-1] * 3)
fig, ax = plt.subplots(figsize=(10, 4.2)); fig.subplots_adjust(.09, .14, .97, .88); ax.grid(color=GRID)
ax.plot(years, one * 3, color=ORANGE, lw=3); ax.plot(years, one, color=BLUE, lw=3); ax.set_xlim(0, 5.05); ax.set_ylim(0, 1200)
ax.text(3.2, 830, "Three copies: 1,095 TB after 5 years", color=ORANGE, weight="bold", ha="right"); ax.text(4.95, 200, "One copy: 365 TB after 5 years", color=BLUE, weight="bold", ha="right")
ax.set_xlabel("Years"); ax.set_ylabel("Photos stored (TB)"); ax.set_title("Data keeps growing, even with the same number of users", loc="left"); save(fig, "storage-growth.png")

# 5 scale up or out
fig, ax = canvas(11, 4.4)
note(ax, 2.6, 4.05, "Scaling up: a bigger server", BLUE, 14, w="bold"); note(ax, 8.1, 4.05, "Scaling out: more servers", GREEN, 14, w="bold"); ax.plot([5.3, 5.3], [.3, 4.2], color=GRID, lw=2)
box(ax, .4, 1.3, 1, .8, BLUE, "Server", 10.5); arrow(ax, (1.55, 1.7), (2.35, 1.7)); box(ax, 2.5, .9, 2.3, 2.6, BLUE, "Bigger\nserver", 15)
box(ax, 5.8, 1.7, 1, .8, GREEN, "Server", 10.5); arrow(ax, (6.95, 2.1), (7.65, 2.1))
for i in range(6): box(ax, 7.85 + (i % 3) * 1.05, 2.2 - (i // 3) * 1.05, .95, .85, GREEN, "Server", 9.5)
note(ax, 2.6, .45, "If it fails, everything stops"); note(ax, 8.1, .45, "If one fails, five continue"); save(fig, "scale-up-or-out.png")

# 6 load balancer animation
F = []; n = 76; Y = [3.6, 2.2, .8]; fail = 34; notice = 42; jobs = []; turn = 0
for k in range(0, n, 2):
    ok = [0, 1, 2] if k < notice else [0, 2]; jobs.append((k, ok[turn % len(ok)])); turn += 1
done = [0, 0, 0]
for f in range(n):
    fig = plt.figure(figsize=(9, 4.6), dpi=88); ax = fig.add_axes([0, 0, 1, 1]); ax.axis("off"); ax.set_xlim(0, 10); ax.set_ylim(0, 5)
    for i, y in enumerate(Y):
        bad = i == 1 and f >= fail; ax.plot([4.6, 7.2], [2.6, y + .4], color=RED if bad else GRID, lw=2, ls=":" if bad else "-", zorder=0)
    ax.plot([1.6, 3], [2.6, 2.6], color=GRID, lw=2, zorder=0); box(ax, .2, 2.1, 1.4, 1, INK, "Users"); box(ax, 3, 2.1, 1.7, 1, ORANGE, "Load\nbalancer")
    for i, y in enumerate(Y):
        bad = i == 1 and f >= fail; box(ax, 7.2, y - .05, 2.4, .95, RED if bad else BLUE, f"Server {'ABC'[i]}" + ("\nfailed" if bad else ""), 12)
    for s, i in jobs:
        a = f - s
        if a < 0 or a > 14: continue
        if a <= 5: x, y = 1.6 + a / 5 * 1.4, 2.6
        elif a == 6: continue
        else: t = (a - 6) / 8; x, y = 4.7 + t * 2.5, 2.6 + t * (Y[i] + .4 - 2.6)
        lost = a > 6 and i == 1 and s + 14 > fail and f >= fail
        ax.scatter([x], [y], s=95, color="#F5C93B", edgecolor=RED if lost else INK, linewidth=1.4, zorder=4)
    msg, c = ("Requests take turns: A, B, C", INK) if f < fail else ("Server B stops answering", RED) if f < notice else ("The load balancer noticed. A and C do all the work", GREEN)
    ax.text(.2, 4.65, msg, fontsize=13.5, weight="bold", color=c); F.append(frame(fig)); plt.close(fig)
gif(F, "load-balancer.gif", 120)

# 7 cache hit and miss
fig, ax = canvas(11, 4.2)
for y, t, c in ((2.4, "HIT", GREEN), (.4, "MISS", ORANGE)):
    note(ax, .2, y + 1.4, t, c, 14, "left", "bold"); box(ax, .2, y, 1.8, 1, INK, "App server"); box(ax, 4, y, 1.8, 1, GREEN, "Cache")
    arrow(ax, (2.05, y + .68), (3.95, y + .68)); arrow(ax, (3.95, y + .3), (2.05, y + .3), c)
note(ax, 3, 3.3, "Price of shoe 7?"); note(ax, 3, 2.45, "10", GREEN, 13, w="bold"); note(ax, 6.2, 2.9, "Answer after 1 ms. The database is not disturbed.", GREEN, 12, "left", "bold")
note(ax, 3, 1.3, "Price of shoe 9?"); note(ax, 3, .45, "25", ORANGE, 13, w="bold"); box(ax, 7.6, .4, 1.8, 1, "#1C4A80", "Database"); arrow(ax, (5.85, 1.08), (7.55, 1.08)); arrow(ax, (7.55, .7), (5.85, .7), ORANGE)
note(ax, 6.7, 1.35, "I do not know it"); note(ax, 6.7, .42, "25. Keep a copy", fs=10.5); note(ax, 9.6, .9, "1 + 50\n= 51 ms", ORANGE, 12.5, "left", "bold"); save(fig, "cache-hit-miss.png")

# 8 hit rate: LRU simulation, 10,000 products, popularity 1/rank
r = np.random.default_rng(4); N = 10000; p = 1 / np.arange(1, N + 1); p /= p.sum(); req = r.choice(N, 300000, p=p)
def lru(size):
    c = collections.OrderedDict(); hit = 0
    for i, k in enumerate(req):
        if k in c: c.move_to_end(k); hit += i >= 100000
        else:
            c[k] = 1
            if len(c) > size: c.popitem(last=False)
    return hit / 200000 * 100
xs = np.array([.25, .5, 1, 2, 5, 10, 15, 20, 30, 40, 50]); hs = np.array([lru(int(x * N / 100)) for x in xs]); print("hit rates", dict(zip(xs.tolist(), hs.round(1).tolist())))
fig, ax = plt.subplots(figsize=(10, 4.2)); fig.subplots_adjust(.08, .14, .97, .88); ax.grid(color=GRID); ax.plot(np.r_[0, xs], np.r_[0, hs], color=GREEN, lw=3, marker="o", ms=6)
h10 = hs[list(xs).index(10)]; ax.annotate(f"Room for 10% of the products\nanswers {h10:.0f}% of the requests", xy=(10, h10), xytext=(16, 34), color=INK, weight="bold", arrowprops=dict(arrowstyle="-|>", color=INK))
ax.set_xlim(0, 51); ax.set_ylim(0, 100); ax.set_xlabel("Size of the cache (% of all products)"); ax.set_ylabel("Hit rate (%)"); ax.set_title("A small cache already helps a lot (simulated shop with 10,000 products)", loc="left"); save(fig, "cache-size-hit-rate.png")

# 9 index
print("steps for a million rows", np.ceil(np.log2(1e6)))
fig, ax = canvas(11, 4.5)
note(ax, 2.5, 4.15, "Without an index", RED, 14, w="bold"); note(ax, 8, 4.15, "With an index", GREEN, 14, w="bold"); ax.plot([5.2, 5.2], [.2, 4.3], color=GRID, lw=2)
for i in range(60):
    x, y = .5 + (i % 12) * .34, 3.35 - (i // 12) * .42; ax.add_patch(plt.Rectangle((x, y), .28, .32, fc=RED if i < 53 else GRID, alpha=1 if i == 52 else .35))
note(ax, 2.5, .95, "Reads row after row until it finds the user", INK, 12); note(ax, 2.5, .5, "Up to 1,000,000 rows", RED, 13, w="bold")
P = [(8, 3.55), (6.9, 2.75), (9.1, 2.75), (6.3, 1.9), (7.5, 1.9), (8.5, 1.9), (9.7, 1.9)]
for a, b in ((0, 1), (0, 2), (1, 3), (1, 4), (2, 5), (2, 6)):
    on = (a, b) in ((0, 2), (2, 5)); ax.plot([P[a][0], P[b][0]], [P[a][1], P[b][1]], color=GREEN if on else GRID, lw=4 if on else 2, zorder=0)
for i, (x, y) in enumerate(P): ax.add_patch(Circle((x, y), .27, fc=GREEN if i in (0, 2, 5) else "#C9D3DB"))
note(ax, 8, .95, "Each step removes half of the rows", INK, 12); note(ax, 8, .5, "About 20 steps", GREEN, 13, w="bold"); save(fig, "index-lookup.png")

# 10 sharding
fig, ax = canvas(11, 4.6)
box(ax, .2, 1.8, 1.9, 1, INK, "App server"); box(ax, 3.4, 1.55, 2.5, 1.5, ORANGE, "Rule:\nuser number ÷ 4,\nuse the remainder", 11.5); arrow(ax, (2.15, 2.3), (3.35, 2.3)); note(ax, 2.75, 2.65, "User 10?", INK, 11.5, w="bold")
for i, (y, u) in enumerate(zip((3.6, 2.5, 1.4, .3), ("4, 8, 12 ...", "1, 5, 9 ...", "2, 6, 10 ...", "3, 7, 11 ..."))):
    on = i == 2; box(ax, 7.6, y, 3.1, .85, GREEN if on else "#1C4A80", f"Shard {i}:  users {u}", 11.5); arrow(ax, (5.95, 2.3), (7.55, y + .42), GREEN if on else "#BAC4CC", lw=3 if on else 1.6)
note(ax, 4.65, .95, "10 ÷ 4 = 2, remainder 2\nso ask shard 2", GREEN, 12.5, w="bold"); save(fig, "sharding.png")

# 11 replication lag
F = []; T = np.arange(0, 2.01, .05); arrive = (.5, 1.4)
def disk(ax, x, y, t, name, new): box(ax, x, y, 2.5, 1.25, "#1C4A80" if t == "Primary" else BLUE, "", 11); ax.text(x + 1.25, y + .9, t, color="white", ha="center", va="center", fontsize=11); ax.text(x + 1.25, y + .4, name, color="#F5C93B" if new else "white", ha="center", va="center", fontsize=15, weight="bold")
for s in T:
    fig = plt.figure(figsize=(9, 4.6), dpi=88); ax = fig.add_axes([0, 0, 1, 1]); ax.axis("off"); ax.set_xlim(0, 10); ax.set_ylim(0, 5)
    ax.text(.2, 4.6, f"{s:.2f} seconds after saving", fontsize=13.5, weight="bold"); disk(ax, 3.3, 1.85, "Primary", "Alex", True)
    for y, a, nme in ((3.1, arrive[0], "Replica 1"), (.5, arrive[1], "Replica 2")):
        k = min(s / a, 1); ax.plot([5.8, 7.2], [2.5, y + .6], color=GRID, lw=2, zorder=0); disk(ax, 7.2, y, nme, "Alex" if k == 1 else "Sam", k == 1)
        if k < 1: ax.scatter([5.8 + 1.4 * k], [2.5 + (y - 1.9) * k], s=110, color="#F5C93B", edgecolor=INK, zorder=4)
    box(ax, .2, 1.85, 1.8, 1.25, INK, "You", 12); arrow(ax, (2.05, 2.5), (3.25, 2.5)); ax.text(2.65, 2.75, "Alex", ha="center", weight="bold", fontsize=11)
    if .7 <= s < 1.4: ax.annotate("", xy=(7.15, .85), xytext=(1.1, 1.8), arrowprops=dict(arrowstyle="-|>", color=RED, lw=2.4, connectionstyle="arc3,rad=.18")); ax.text(3.1, .28, "You reload and still see Sam", color=RED, weight="bold", fontsize=12.5, ha="center")
    if s >= 1.4: ax.text(3.1, .28, "Now all three copies agree", color=GREEN, weight="bold", fontsize=12.5, ha="center")
    F.append(frame(fig)); plt.close(fig)
gif(F, "replication-lag.gif", 170)

# 12 CAP choice
fig, ax = canvas(11, 4.7)
box(ax, 1, 3.4, 2.6, 1, BLUE, "City A\n1 ticket left", 12); box(ax, 7.4, 3.4, 2.6, 1, BLUE, "City B\n1 ticket left", 12)
ax.plot([3.7, 5.1], [3.9, 3.9], color=RED, lw=3); ax.plot([5.9, 7.3], [3.9, 3.9], color=RED, lw=3); ax.plot(5.5, 3.9, "x", color=RED, ms=17, mew=4); note(ax, 5.5, 3.35, "The connection is broken", RED, 12, w="bold")
note(ax, 5.5, 2.75, "A customer in city A wants the last ticket", INK, 13, w="bold")
for x, c, a, b in ((.6, "#1C4A80", "Refuse for now", "Correct, but the customer cannot buy\n= consistency"), (5.9, ORANGE, "Accept the order", "The customer is happy, but city B may\nsell the same ticket = availability")):
    ax.add_patch(FancyBboxPatch((x, .25), 4.5, 2, boxstyle="round,pad=0,rounding_size=.12", fc="white", ec=c, lw=2)); box(ax, x, 1.55, 4.5, .7, c, a, 13); note(ax, x + 2.25, .88, b, INK, 12)
save(fig, "cap-choice.png")

# 13 queue buffer: rush of 600 per second from second 30 to 90, workers 200 per second
t = np.arange(0, 361); inn = np.where((t >= 30) & (t < 90), 600, 100); q = np.zeros(len(t))
for i in range(1, len(t)): q[i] = max(0, q[i - 1] + inn[i - 1] - 200)
print("queue peak", q.max(), "empty at", t[(t > 90) & (q == 0)][0]); F = []
for i in list(range(4, 361, 8)) + [360]:
    fig, axs = plt.subplots(2, 1, figsize=(9, 5.4), dpi=88, sharex=True); fig.subplots_adjust(.12, .11, .97, .9, hspace=.25)
    a, b = axs; a.step(t[:i + 1], inn[:i + 1], color=ORANGE, lw=3, where="post"); a.plot([0, 360], [200, 200], color=BLUE, lw=2.6); a.set_ylim(0, 720); a.set_ylabel("Orders per second")
    a.text(200, 235, "Workers can finish 200", color=BLUE, weight="bold"); a.text(100, 480, "Orders that arrive", color=ORANGE, weight="bold")
    b.fill_between(t[:i + 1], q[:i + 1] / 1000, color=GREEN, alpha=.25); b.plot(t[:i + 1], q[:i + 1] / 1000, color=GREEN, lw=3); b.set_ylim(0, 28); b.set_ylabel("Waiting (thousands)"); b.set_xlabel("Seconds")
    for z in axs: z.set_xlim(0, 360); z.grid(color=GRID)
    fig.suptitle(f"Second {t[i]}:  {q[i]:,.0f} orders are waiting", x=.12, ha="left", weight="bold", fontsize=13.5); F.append(frame(fig)); plt.close(fig)
gif(F, "queue-buffer.gif", 130)

# 14 availability
chain = .999 ** 5; pair = 1 - .001 ** 2; down = lambda v: (1 - v) * 30 * 24 * 60; print("chain", chain, down(chain), "one", down(.999), "pair", pair, down(pair) * 60)
fig, ax = canvas(11, 4.3)
note(ax, .2, 4, "Five parts in a row: all of them must work", RED, 13, "left", "bold")
for i in range(5):
    box(ax, .2 + i * 1.5, 2.6, 1.2, .95, BLUE, "99.9%")
    if i < 4: arrow(ax, (1.42 + i * 1.5, 3.07), (1.68 + i * 1.5, 3.07))
note(ax, 7.9, 3.07, f"= {chain * 100:.1f}%\n3 hours 36 minutes down per month", RED, 12.5, "left", "bold")
note(ax, .2, 1.95, "Two parts side by side: one of them is enough", GREEN, 13, "left", "bold")
box(ax, 2.5, .95, 1.2, .7, BLUE, "99.9%"); box(ax, 2.5, .1, 1.2, .7, BLUE, "99.9%"); note(ax, .9, .87, "Request", INK, 12)
arrow(ax, (1.45, .95), (2.45, 1.3)); arrow(ax, (1.45, .8), (2.45, .45)); note(ax, 4.2, .87, f"= {pair * 100:.4f}%,  about 3 seconds down per month", GREEN, 12.5, "left", "bold"); save(fig, "availability-chain.png")

# 15 link shortener
fig, ax = canvas(12, 5)
box(ax, .2, 2, 1.5, 1, INK, "Reader or\nwriter"); box(ax, 2.6, 2, 1.7, 1, ORANGE, "Load\nbalancer")
for d in (.24, .12, 0): ax.add_patch(FancyBboxPatch((5.2 + d, 2 + d), 1.8, 1, boxstyle="round,pad=0,rounding_size=0.12", fc=BLUE, ec=BG, lw=1.5))
ax.text(6.1, 2.5, "App servers", color="white", ha="center", va="center", weight="bold")
box(ax, 9.4, 3.7, 2.1, .95, GREEN, "Cache"); box(ax, 9.4, 2.15, 2.1, .95, "#1C4A80", "Replicas"); box(ax, 9.4, .4, 2.1, .95, "#1C4A80", "Primary\ndatabase")
arrow(ax, (1.75, 2.5), (2.55, 2.5)); arrow(ax, (4.35, 2.5), (5.15, 2.5))
arrow(ax, (7.3, 3), (9.35, 4.15), GREEN); arrow(ax, (7.3, 2.6), (9.35, 2.6), GREEN); arrow(ax, (7.3, 2.15), (9.35, .9), ORANGE, lw=2.6); arrow(ax, (10.45, 1.4), (10.45, 2.1))
note(ax, 7.85, 3.95, "1. Look here first", GREEN, 11.5, w="bold"); note(ax, 8.35, 2.83, "2. Then here", GREEN, 11.5, w="bold"); note(ax, 7.6, 1.15, "New links", ORANGE, 11.5, w="bold"); note(ax, 10.6, 1.75, "copies", ha="left")
note(ax, .2, 4.6, "Open a link: 4,000 per second", GREEN, 12.5, "left", "bold"); note(ax, .2, 4.2, "Make a link: 40 per second", ORANGE, 12.5, "left", "bold"); save(fig, "link-shortener-design.png")
