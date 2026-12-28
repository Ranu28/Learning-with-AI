"""Shared look for all diagrams and GIFs. Use: from chart_style import *, then part("1. Name of the part folder")."""
import os, sys, numpy as np, matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, Circle, Polygon
from PIL import Image
OUT="."
def part(name):
    """Save the next pictures in NotesAI/<name>/images."""
    global OUT
    OUT=os.path.join(sys.argv[1],name,"images"); os.makedirs(OUT,exist_ok=True)
BG="#FCFCFA"; INK="#22303C"; MUTE="#6B7785"; BLUE="#2563A8"; GREEN="#2E8B57"; ORANGE="#DD7A1C"; RED="#C8372D"; GRID="#E3E6E8"
plt.rcParams.update({"font.family":["Segoe UI","Nirmala UI"],"font.size":11,"figure.facecolor":BG,"axes.facecolor":BG,"axes.edgecolor":MUTE,
 "axes.labelcolor":INK,"text.color":INK,"xtick.color":MUTE,"ytick.color":MUTE,"axes.spines.top":False,"axes.spines.right":False,
 "axes.titleweight":"bold","axes.titlesize":12.5})
def save(fig,n): fig.savefig(f"{OUT}/{n}",dpi=130); plt.close(fig)
def frame(fig):
    fig.canvas.draw(); return Image.fromarray(np.asarray(fig.canvas.buffer_rgba())[...,:3].copy())
def gif(frames,n,ms,hold=3500):
    some=[frames[round(i*(len(frames)-1)/7)] for i in range(8)]; w,h=some[0].size; sheet=Image.new("RGB",(w,h*8))
    for i,f in enumerate(some): sheet.paste(f,(0,h*i))
    pal=sheet.quantize(96); q=[f.quantize(palette=pal,dither=Image.Dither.NONE) for f in frames]
    q[0].save(f"{OUT}/{n}",save_all=True,append_images=q[1:],duration=[ms]*(len(q)-1)+[hold],loop=0,optimize=True)
def box(ax,x,y,w,h,c,t,fs=11,tc="white",weight="bold"):
    ax.add_patch(FancyBboxPatch((x,y),w,h,boxstyle="round,pad=0,rounding_size=0.12",fc=c,ec="none"))
    ax.text(x+w/2,y+h/2,t,ha="center",va="center",color=tc,fontsize=fs,weight=weight)
def arrow(ax,a,b,c=MUTE,rad=0,lw=2):
    ax.annotate("",xy=b,xytext=a,arrowprops=dict(arrowstyle="-|>",color=c,lw=lw,connectionstyle=f"arc3,rad={rad}"))
