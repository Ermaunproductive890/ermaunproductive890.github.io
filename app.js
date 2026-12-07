(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const bold = a => esc(a).replace(/John RM|John R\.?M\.?/g, "<b>$&</b>");

  /* ---- counts ---- */
  $$("[data-count]").forEach(el => { el.textContent = SITE[el.dataset.count].length; });

  /* ---- featured ---- */
  $("#featured").innerHTML = SITE.articles.filter(p => p.featured).map(p => `
    <a class="feat" href="${esc(p.url)}" target="_blank" rel="noopener">
      <span class="feat-venue">${esc(p.v.split(/\s\d/)[0])} · ${p.y}</span>
      <h3>${esc(p.t)}</h3>
      <span class="feat-auth">${bold(p.a)}</span>
    </a>`).join("");

  /* ---- publication lists ---- */
  let current = "articles";
  $$(".tab").forEach(t => { $(".count", t).textContent = SITE[t.dataset.list].length; });

  function renderPubs() {
    const q = $("#pub-search").value.trim().toLowerCase();
    const items = SITE[current].filter(p => !q || [p.t, p.a, p.v, p.y].join(" ").toLowerCase().includes(q));
    if (!items.length) { $("#pub-list").innerHTML = `<p class="muted">No matches.</p>`; return; }
    let html = "", year = null;
    items.forEach(p => {
      if (p.y !== year) { if (year !== null) html += "</ul></div>"; year = p.y; html += `<div class="year-group"><h4>${year}</h4><ul>`; }
      const title = p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.t)}</a>` : esc(p.t);
      html += `<li><span class="pt">${title}</span>${p.a ? `<span class="pa">${bold(p.a)}</span>` : ""}<span class="pv">${esc(p.v)}</span></li>`;
    });
    $("#pub-list").innerHTML = html + "</ul></div>";
  }
  $$(".tab").forEach(t => t.addEventListener("click", () => {
    $$(".tab").forEach(x => x.classList.toggle("active", x === t));
    current = t.dataset.list; renderPubs();
  }));
  $("#pub-search").addEventListener("input", renderPubs);
  renderPubs();

  /* ---- media interviews ---- */
  const MSHOW = 12;
  let mGroup = "all", mAll = false;
  const fmtDate = d => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  $$(".chip").forEach(c => { const g = c.dataset.g; $(".count", c).textContent = g === "all" ? SITE.media.length : SITE.media.filter(m => m.g === g).length; });
  function renderMedia() {
    const items = SITE.media.filter(m => mGroup === "all" || m.g === mGroup);
    const list = mAll ? items : items.slice(0, MSHOW);
    $("#media-grid").innerHTML = list.map(m => {
      const href = m.yt ? `https://www.youtube.com/watch?v=${m.yt}${m.at ? "&t=" + m.at + "s" : ""}` : (m.url || "");
      const thumb = m.yt
        ? `<img src="https://i.ytimg.com/vi/${m.yt}/hqdefault.jpg" alt="" loading="lazy">`
        : `<span class="thumb-text">${esc(m.o)}</span>`;
      const tag = href ? "a" : "div";
      const attrs = href ? ` href="${esc(href)}" target="_blank" rel="noopener"` : "";
      const at = m.at ? ` · from ${Math.floor(m.at / 60)}:${String(m.at % 60).padStart(2, "0")}` : "";
      return `<${tag} class="mcard"${attrs}>
        <div class="mthumb">${thumb}${href ? `<span class="play">${m.yt ? "▶" : "↗"}</span>` : ""}</div>
        <div class="mbody">
          <span class="mout">${esc(m.o)}${m.lang ? ` <em>${esc(m.lang)}</em>` : ""}</span>
          ${m.h ? `<span class="mhost">with ${esc(m.h)}</span>` : ""}
          ${m.topic ? `<span class="mtopic">${esc(m.topic)}</span>` : ""}
          <time>${fmtDate(m.d)}${at}</time>
        </div></${tag}>`;
    }).join("");
    const t = $("#media-toggle");
    t.hidden = items.length <= MSHOW;
    t.textContent = mAll ? "Show fewer" : `Show all ${items.length} interviews`;
  }
  $$(".chip").forEach(c => c.addEventListener("click", () => {
    $$(".chip").forEach(x => x.classList.toggle("active", x === c));
    mGroup = c.dataset.g; mAll = false; renderMedia();
  }));
  $("#media-toggle").addEventListener("click", () => { mAll = !mAll; renderMedia(); if (!mAll) $("#media").scrollIntoView(); });
  renderMedia();

  /* ---- talks ---- */
  const SHOW = 8;
  let allTalks = false;
  function renderTalks() {
    const list = allTalks ? SITE.talks : SITE.talks.slice(0, SHOW);
    $("#talk-list").innerHTML = list.map(t => `<li><time>${t.y}</time><div><b>${esc(t.t)}</b><span>${esc(t.e)}</span></div></li>`).join("");
    $("#talks-toggle").textContent = allTalks ? "Show fewer" : `Show all ${SITE.talks.length} talks`;
  }
  $("#talks-toggle").addEventListener("click", () => { allTalks = !allTalks; renderTalks(); });
  renderTalks();

  /* ---- mobile menu ---- */
  const btn = $(".menu-btn"), links = $(".nav-links");
  btn.addEventListener("click", () => { const o = links.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });
  $$(".nav-links a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));

  /* ---- active nav link + header shadow ---- */
  const sections = $$("main section[id]");
  const navMap = Object.fromEntries($$(".nav-links a").map(a => [a.getAttribute("href").slice(1), a]));
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting && navMap[e.target.id]) {
      Object.values(navMap).forEach(a => a.classList.remove("current"));
      navMap[e.target.id].classList.add("current");
    }
  }), { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => io.observe(s));
  addEventListener("scroll", () => $(".nav").classList.toggle("scrolled", scrollY > 10), { passive: true });

  /* ---- gallery ---- */
  $("#gallery-grid").innerHTML = SITE.gallery.map(g => `<figure><img src="img/gallery/${esc(g.f)}" alt="${esc(g.alt || g.c || "Rijo M. John at work")}" loading="lazy">${g.c ? `<figcaption>${esc(g.c)}</figcaption>` : ""}</figure>`).join("");

  /* ---- reveal on scroll ---- */
  const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); } }), { threshold: 0.08 });
  $$(".card, .feat, .gallery figure").forEach(el => { el.classList.add("reveal"); rv.observe(el); });

  /* ---- gallery lightbox ---- */
  const lb = $("#lightbox");
  $$(".gallery img").forEach(img => img.addEventListener("click", () => { $("img", lb).src = img.src; $("img", lb).alt = img.alt; lb.hidden = false; }));
  lb.addEventListener("click", () => { lb.hidden = true; });
  addEventListener("keydown", e => { if (e.key === "Escape") lb.hidden = true; });

  /* ---- contact form (posts to Google Forms) ---- */
  const cf = $("#contact-form");
  cf.addEventListener("submit", async e => {
    e.preventDefault();
    const status = $(".form-status", cf), btn = $("button", cf);
    btn.disabled = true; btn.textContent = "Sending…"; status.textContent = "";
    try {
      await fetch(cf.action, { method: "POST", mode: "no-cors", body: new FormData(cf) });
      cf.reset();
      status.textContent = "Thank you. Your message has been sent.";
      status.className = "form-status ok";
    } catch (err) {
      status.innerHTML = 'Sorry, the message could not be sent. Please try <a href="https://docs.google.com/forms/d/e/1FAIpQLSe3N0JcWP2UB0duTdL7EYDS_tufGu7_qYiQjtPctx6PPFMbvQ/viewform" target="_blank" rel="noopener">this form</a> instead.';
      status.className = "form-status err";
    }
    btn.disabled = false; btn.textContent = "Send message";
  });

  $("#year").textContent = new Date().getFullYear();
})();
