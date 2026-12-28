(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const W = { pause: "Pause animation", play: "Play animation", copy: "Copy", copied: "Copied", copyByHand: "Select the text and press Ctrl+C", lookUp: "Look up a word", typeWord: "Type a word", close: "Close", noMatch: "No match", tryShorter: "Try a shorter word, or check the spelling.", ...window.WORDS };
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
    const set = () => { img.src = on ? gif : img.dataset.still; b.textContent = on ? W.pause : W.play; };
    b.className = "gifbtn"; b.type = "button"; b.onclick = () => { on = !on; set(); }; set();
    img.closest(".figure").append(b);
  });

  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch {} } };
  const boxes = $$(".checks input"), key = document.body.dataset.ticks;
  boxes.forEach(b => { b.checked = store.get(key + b.id) === "1"; b.onchange = () => store.set(key + b.id, b.checked ? "1" : ""); });
  const clear = $("#clear-checks");
  if (clear) { clear.hidden = false; clear.onclick = () => boxes.forEach(b => { b.checked = false; b.onchange(); }); }

  $$(".code").forEach(box => {
    const b = document.createElement("button"), text = document.createRange(); b.type = "button"; b.textContent = W.copy; box.append(b);
    b.onclick = async () => { try { await navigator.clipboard.writeText($("code", box).textContent); b.textContent = W.copied; } catch { b.textContent = W.copyByHand; } setTimeout(() => { b.textContent = W.copy; }, 2000); };
    // When the first line is so long that it ends under the button, the text starts below the button
    const fit = () => { box.classList.remove("below"); const at = b.getBoundingClientRect(); box.classList.toggle("below", [...text.getClientRects()].some(r => r.right > at.left && r.top < at.bottom)); };
    text.selectNodeContents($("code", box)); new ResizeObserver(fit).observe(b); addEventListener("resize", fit);
  });

  const plain = t => t.toLowerCase().replace(/\u200d/g, ""), match = (t, q) => { t = plain(t); return plain(q).split(/\s+/).filter(Boolean).every(w => t.includes(w)); };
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
    const d = document.createElement("dialog"); d.setAttribute("aria-label", W.lookUp);
    d.innerHTML = `<div class="dtop"><input class="find" type="search" placeholder="${W.typeWord}" aria-label="${W.typeWord}"><button type="button">${W.close}</button></div><dl class="dlist"></dl>`;
    document.body.append(d);
    const inp = $("input", d), list = $("dl", d);
    const show = () => {
      const q = inp.value.trim(), low = plain(q);
      const hit = G.filter(g => match(g.t + " " + g.m, q)).sort((a, b) => plain(b.t).includes(low) - plain(a.t).includes(low));
      list.replaceChildren(...(hit.length ? hit : [{ t: W.noMatch, m: W.tryShorter }]).map(g => {
        const w = document.createElement("div"), t = document.createElement("dt"), m = document.createElement("dd"); t.textContent = g.t; m.textContent = g.m + " "; 
        if (g.h) { const a = document.createElement("a"); a.href = g.h; a.textContent = g.l; a.onclick = () => d.close(); m.append(a); }
        w.append(t, m); return w;
      })); list.scrollTop = 0;
    };
    inp.oninput = show; inp.onkeydown = e => { if (e.key === "Escape") { e.preventDefault(); d.close(); } }; $("button", d).onclick = () => d.close(); d.onclick = e => { if (e.target === d) d.close(); };
    open.forEach(b => b.addEventListener("click", e => { e.preventDefault(); inp.value = ""; show(); d.showModal(); inp.focus(); }));
  }
})();
