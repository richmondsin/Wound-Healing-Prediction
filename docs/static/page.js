// Interface of the project page: the timeline at the top, the result bars and the citation button. All numbers are published in the paper's abstract.
(() => {
  const q = id => document.getElementById(id), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>', PAUSE = '<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>';
  // months, AUC from the first visit, AUC with the first month added
  const R = [[1, 0.80, null], [3, 0.74, 0.76], [6, 0.70, 0.73]];
  const CAP = ["From the first visit alone, the model predicts whether a wound will heal within a month.",
    "Looking three months ahead is harder. Data from the first month improve the prediction.", "Six months ahead is the hardest, and here the extra month of data helps most."];
  const name = m => m + (m === 1 ? " month" : " months");

  q("tl").innerHTML = `<span class="tl-fill" id="tl-fill"></span><span class="tl-p first" style="left:0"><b>First visit</b></span>` + R.map(([m]) => `<span class="tl-p" style="left:${m / 6 * 100}%"><b>${name(m)}</b></span>`).join("");
  q("film-ch").innerHTML = R.map(([m], i) => `<button type="button" data-i="${i}"><i></i><span>${i + 1}</span>${name(m)}</button>`).join("");
  const pts = [...document.querySelectorAll(".tl-p:not(.first)")], tabs = [...q("film-ch").children], play = q("film-play"), DUR = 5000;
  let ch = 0, t = 0, last = 0, on = !still, seen = true;
  function show(i) {
    ch = i; t = 0; const [m, a, b] = R[i];
    q("tl-fill").style.width = m / 6 * 100 + "%"; pts.forEach((p, k) => { p.classList.toggle("on", k <= i); p.classList.toggle("now", k === i); });
    q("auc").textContent = a.toFixed(2); q("auc-sub").innerHTML = `AUC for healing within ${name(m)}, from the first visit` + (b ? `<br>${b.toFixed(2)} with data from the first month added` : "");
    const c = q("film-cap"); c.textContent = CAP[i]; c.classList.remove("in"); void c.offsetWidth; c.classList.add("in");
    tabs.forEach((x, k) => { x.classList.toggle("on", k === i); x.setAttribute("aria-pressed", k === i); x.firstChild.style.transform = `scaleX(${k < i || (k === i && !on) ? 1 : 0})`; });
  }
  const setOn = v => { on = v; play.innerHTML = on ? PAUSE : PLAY; play.setAttribute("aria-label", on ? "Pause" : "Play"); };
  const tick = now => { const d = Math.min(100, now - last); last = now; if (on && seen && !document.hidden) { t += d; tabs[ch].firstChild.style.transform = `scaleX(${Math.min(1, t / DUR)})`; if (t >= DUR) show((ch + 1) % R.length); } requestAnimationFrame(tick); };
  play.onclick = () => setOn(!on); tabs.forEach(b => b.onclick = () => { setOn(false); show(+b.dataset.i); });
  setOn(on); show(0); requestAnimationFrame(n => { last = n; tick(n); });
  if ("IntersectionObserver" in window) new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(q("film"));

  const bar = (n, g, v) => `<div class="bar-row ${g}" role="img" aria-label="${n}: AUC ${v.toFixed(2)}"><span class="bar-name">${n}</span><span class="bar-track"><span class="bar-fill" style="width:${v * 100}%"></span><span class="bar-val" style="left:${v * 100}%">${v.toFixed(2)}</span></span></div>`;
  q("res").innerHTML = R.map(([m, a, b]) => `<div><h4>Healed within ${name(m)}</h4><div class="bars" style="--base:50%">${bar("First visit", "hi", a)}${b ? bar("First visit + one month", "lo", b) : ""}</div></div>`).join("");

  if (!still && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -7% 0px" });
    document.querySelectorAll("[data-rv]").forEach(e => { e.classList.add("rv"); io.observe(e); });
  }
  if ("IntersectionObserver" in window) {
    const links = [...document.querySelectorAll(".topnav nav a")], io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id)); }), { rootMargin: "-30% 0px -60% 0px" });
    document.querySelectorAll("section[id]").forEach(s => io.observe(s));
  }
  q("copy-bib").onclick = async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText(q("bib-code").textContent); b.textContent = "Copied"; } catch { b.textContent = "Select the text"; } setTimeout(() => { b.textContent = "Copy"; }, 1600); };
})();
