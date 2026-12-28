(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const run = $(".curve .run");
  if (run) {
    const paint = () => { const h = document.documentElement, m = h.scrollHeight - h.clientHeight; run.style.setProperty("--p", (m > 0 ? Math.min(100, h.scrollTop / m * 100) : 0) + "%"); };
    addEventListener("scroll", paint, { passive: true }); addEventListener("resize", paint); addEventListener("load", paint); paint();
  }

  const toc = $(".toc");
  if (toc) {
    const wide = matchMedia("(min-width:1021px)"), sync = () => { toc.open = wide.matches; };
    sync(); wide.addEventListener("change", sync);
    $("summary", toc).addEventListener("click", e => { if (wide.matches) e.preventDefault(); });
    const links = $$("a", toc), heads = links.map(a => document.getElementById(decodeURIComponent(a.hash.slice(1))));
    const mark = () => { let k = 0; heads.forEach((h, i) => { if (h.getBoundingClientRect().top < 190) k = i; }); links.forEach((a, i) => a.classList.toggle("on", i === k)); };
    addEventListener("scroll", mark, { passive: true }); mark();
    links.forEach(a => a.addEventListener("click", () => { if (!wide.matches) toc.open = false; }));
  }

  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  $$("img[data-still]").forEach(img => {
    const gif = img.getAttribute("src"), b = document.createElement("button");
    let on = !calm;
    const set = () => { img.src = on ? gif : img.dataset.still; b.textContent = on ? "Pause animation" : "Play animation"; };
    b.className = "gifbtn"; b.type = "button"; b.onclick = () => { on = !on; set(); }; set();
    img.closest(".figure").append(b);
  });

  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch {} } };
  const boxes = $$(".checks input"), key = document.body.dataset.ticks;
  boxes.forEach(b => { b.checked = store.get(key + b.id) === "1"; b.onchange = () => store.set(key + b.id, b.checked ? "1" : ""); });
  const clear = $("#clear-checks");
  if (clear) { clear.hidden = false; clear.onclick = () => boxes.forEach(b => { b.checked = false; b.onchange(); }); }

  $$(".code").forEach(box => {
    const b = document.createElement("button"); b.type = "button"; b.textContent = "Copy"; box.append(b);
    b.onclick = async () => { try { await navigator.clipboard.writeText($("code", box).textContent); b.textContent = "Copied"; } catch { b.textContent = "Select the text and press Ctrl+C"; } setTimeout(() => { b.textContent = "Copy"; }, 2000); };
  });

  const match = (t, q) => { t = t.toLowerCase(); return q.toLowerCase().split(/\s+/).filter(Boolean).every(w => t.includes(w)); };
  const page = $("#filter");
  if (page) {
    const filter = () => {
      const q = page.value.trim(); let n = 0;
      $(".first").hidden = !!q;
      $$(".letter").forEach(s => { let any = 0; $$(".g > div", s).forEach(d => { const ok = match(d.textContent, q); d.hidden = !ok; d.style.display = ok ? "" : "none"; any += ok; }); s.style.display = any ? "" : "none"; n += any; });
      $(".none").hidden = n > 0;
    };
    page.oninput = filter; filter();
  }

  const G = window.GLOSSARY || [], open = $$("[data-lookup]");
  if (G.length && open.length && window.HTMLDialogElement) {
    const d = document.createElement("dialog"); d.setAttribute("aria-label", "Look up a word");
    d.innerHTML = '<div class="dtop"><input class="find" type="search" placeholder="Type a word" aria-label="Type a word"><button type="button">Close</button></div><dl class="dlist"></dl>';
    document.body.append(d);
    const inp = $("input", d), list = $("dl", d);
    const show = () => {
      const q = inp.value.trim(), low = q.toLowerCase();
      const hit = G.filter(g => match(g.t + " " + g.m, q)).sort((a, b) => b.t.toLowerCase().includes(low) - a.t.toLowerCase().includes(low));
      list.replaceChildren(...(hit.length ? hit : [{ t: "No match", m: "Try a shorter word, or check the spelling." }]).map(g => {
        const w = document.createElement("div"), t = document.createElement("dt"), m = document.createElement("dd"); t.textContent = g.t; m.textContent = g.m + " "; 
        if (g.h) { const a = document.createElement("a"); a.href = g.h; a.textContent = g.l; a.onclick = () => d.close(); m.append(a); }
        w.append(t, m); return w;
      })); list.scrollTop = 0;
    };
    inp.oninput = show; inp.onkeydown = e => { if (e.key === "Escape") { e.preventDefault(); d.close(); } }; $("button", d).onclick = () => d.close(); d.onclick = e => { if (e.target === d) d.close(); };
    open.forEach(b => b.addEventListener("click", e => { e.preventDefault(); inp.value = ""; show(); d.showModal(); inp.focus(); }));
  }
})();
