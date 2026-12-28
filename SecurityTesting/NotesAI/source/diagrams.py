from chart_style import BLUE, GREEN, INK, MUTE, RED, arrow, box, frame, gif, part, plt, save

part("1. Fundamentals of Security Testing")


def canvas():
    fig, ax = plt.subplots(figsize=(8, 3.1))
    ax.set(xlim=(0, 10), ylim=(0, 4))
    ax.axis("off")
    return fig, ax


fig, ax = canvas()
box(ax, .15, 1.5, 2.65, 1, BLUE, "Who are you?", 13)
box(ax, 3.67, 1.5, 2.65, 1, BLUE, "What may you do?", 13)
box(ax, 7.2, 1.5, 2.65, 1, GREEN, "Private record", 13)
arrow(ax, (2.83, 2), (3.61, 2))
arrow(ax, (6.36, 2), (7.14, 2))
ax.text(5, .95, "Return private data only when both checks pass.", ha="center", color=MUTE, fontsize=13)
save(fig, "identity-and-permission.png")

frames = []
steps = ((.5, "1. Browser sends a request"), (1, "1. Browser sends a request"),
         (1, "2. Server checks permission"), (1, "3. Server sends a response"),
         (1, "Request and response travel over HTTPS"))
for distance, caption in steps:
    fig, ax = canvas()
    box(ax, .15, 1.4, 2.4, 1.2, BLUE, "Browser", 15)
    box(ax, 7.45, 1.4, 2.4, 1.2, GREEN, "Server", 15)
    arrow(ax, (2.7, 2.4), (2.7 + 4.6 * distance, 2.4), BLUE)
    if len(frames) >= 3:
        arrow(ax, (7.3, 1.6), (2.7, 1.6), GREEN)
    ax.text(5, .78, caption, ha="center", color=INK, fontsize=15, weight="bold")
    frames.append(frame(fig))
    plt.close(fig)
gif(frames, "request-cycle.gif", 1000)


# Topic 7: unsafe versus safe log entry
fig, ax = plt.subplots(figsize=(10, 3.6))
ax.set(xlim=(0, 10), ylim=(0, 4.2))
ax.axis("off")
for x, colour, title, lines in (
    (.2, RED, "Unsafe log entry", ["10:42 user=reader17@mail.test", "password=Purple-Test-Password-7", "history=[all 38 books ...]", "result=refused"]),
    (5.2, GREEN, "Safe log entry", ["10:42 user=test-reader-A", "action=view history of test-reader-B", "result=refused", "reason=not the owner"])):
    box(ax, x, 3.2, 4.6, .7, colour, title, 14)
    ax.add_patch(plt.Rectangle((x, .55), 4.6, 2.55, fc="white", ec=colour, lw=2))
    for i, text in enumerate(lines):
        bad = colour == RED and i in (1, 2)
        ax.text(x + .2, 2.65 - i * .55, text, family="Consolas", fontsize=11.5, color=RED if bad else INK, weight="bold" if bad else "normal")
ax.text(5, .15, "Record when, who (a label), what was tried and what the app decided. Never the secret.", ha="center", color=MUTE, fontsize=12)
save(fig, "safe-log-entry.png")

# Topic 8: what a good fix looks like
fig, ax = plt.subplots(figsize=(10, 3.9))
ax.set(xlim=(0, 10), ylim=(0, 4.5))
ax.axis("off")
cols = ("Before fix", "Good fix", "Too strict")
rows = (("Reader A asks for\nreader B's history", ("Shown", RED), ("Refused", GREEN), ("Refused", GREEN)),
        ("Reader A asks for\ntheir own history", ("Shown", GREEN), ("Shown", GREEN), ("Refused", RED)),
        ("Refusal is logged", ("No", RED), ("Yes", GREEN), ("Yes", GREEN)))
for j, name in enumerate(cols):
    box(ax, 3.3 + j * 2.25, 3.65, 2.1, .6, BLUE if j == 1 else MUTE, name, 13)
for i, (label, *cells) in enumerate(rows):
    y = 2.8 - i * .95
    ax.text(.1, y + .38, label, fontsize=12.5, va="center", weight="bold")
    for j, (text, colour) in enumerate(cells):
        box(ax, 3.3 + j * 2.25, y, 2.1, .76, colour, text, 13)
ax.add_patch(plt.Rectangle((5.48, .87), 2.24, 3.47, fill=False, ec=BLUE, lw=3))
ax.text(6.6, .45, "Only the good fix passes every row", ha="center", color=BLUE, fontsize=12.5, weight="bold")
save(fig, "fix-retest.png")
