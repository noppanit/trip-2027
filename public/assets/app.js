(() => {
  "use strict";

  const TRIPS = window.TRIPS || {};
  const PHOTOS = window.PHOTOS || {};
  const app = document.getElementById("app");
  const pad = (n) => String(n).padStart(2, "0");

  // Escape anything that ends up in innerHTML.
  const esc = (v) =>
    String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const icon = {
    left: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    right: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    grid: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><rect x="14" y="14" width="6" height="6"/></svg>',
    arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  // Simple skyline silhouettes for the painted fallback art.
  const skyline = {
    italy: '<svg viewBox="0 0 800 200" preserveAspectRatio="none" aria-hidden="true"><path fill="#000" d="M0 200V150h40v-20h20v20h30v-60h8v-10h8v10h8v60h40v-30h60v-30l30-30 30 30v30h50v-70h6v-8h6v8h6v70h60v-40h40v20h50v-50h10v50h60v-20h80v40h60v-30h30v80z"/></svg>',
    egypt: '<svg viewBox="0 0 800 200" preserveAspectRatio="none" aria-hidden="true"><path fill="#000" d="M0 200v-20l150-150 150 150 40-40 110-110 150 150 40-30 80 80 80-60v30z"/></svg>'
  };

  function media(day, theme, glyph) {
    const p = day && day.photo ? PHOTOS[day.photo] : null;
    const art = `<div class="art art-${theme}"><span class="glyph">${esc(glyph)}</span>${skyline[theme] || ""}</div>`;
    if (!p || !p.src) return { html: art, credit: "" };
    // If the image fails to load, the painted art underneath still shows.
    return {
      html: `${art}<img class="photo" src="${esc(p.src)}" alt="${esc(p.alt || "")}" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="var c=this.parentNode.querySelector('.credit');if(c)c.remove();this.remove()">`,
      credit: p.credit ? `<a class="credit" href="${esc(p.page || p.src)}" target="_blank" rel="noopener">${esc(p.credit)}</a>` : ""
    };
  }

  // Schematic route map from stop coordinates (no map tiles or libraries).
  function routeMap(trip) {
    const pts = trip.stops.filter((s) => Number.isFinite(s.lat) && Number.isFinite(s.lon));
    if (pts.length < 2) return "";
    const midLat = pts.reduce((a, s) => a + s.lat, 0) / pts.length;
    const k = Math.cos((midLat * Math.PI) / 180); // squash longitude so shapes aren't stretched
    const xs = pts.map((s) => s.lon * k), ys = pts.map((s) => -s.lat);
    const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
    const H = 320, pad = 40, labelRoom = 160;
    const span = Math.max(maxX - minX, maxY - minY) || 1;
    const scale = (H - pad * 2) / span;
    const W = Math.round((maxX - minX) * scale + pad * 2 + labelRoom);
    const P = pts.map((s, i) => ({ s, x: pad + (xs[i] - minX) * scale, y: pad + (ys[i] - minY) * scale }));
    const path = P.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const dots = P.map((p, i) => `
      <g class="rm-stop" data-stop="${esc(p.s.name)}" tabindex="0" role="button" aria-label="Jump to ${esc(p.s.name)}">
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="7"/>
        <text x="${(p.x + 14).toFixed(1)}" y="${(p.y + 5).toFixed(1)}"><tspan class="rm-n">${i + 1}</tspan> ${esc(p.s.name)} <tspan class="rm-nights">${p.s.nights}n</tspan></text>
      </g>`).join("");
    return `<figure class="route-map"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Route: ${pts.map((s) => esc(s.name)).join(" to ")}"><path d="${path}"/>${dots}</svg><figcaption>Schematic route · tap a stop to jump to it</figcaption></figure>`;
  }

  /* ---------------- Home ---------------- */
  function renderHome() {
    document.body.dataset.theme = "";
    document.title = "Italy + Egypt · 2027";
    const panel = (t) => {
      const cover = t.days.find((d) => d.photo && PHOTOS[d.photo]) || t.days[0];
      const m = media(cover, t.theme, t.name);
      return `
        <a class="trip-panel" href="#/${t.id}" data-theme="${t.theme}">
          <div class="bg">${m.html}</div>
          <span class="kicker">${esc(t.kicker)}</span>
          <h2>${esc(t.name)}</h2>
          <span class="route">${t.stops.map((s) => esc(s.name)).join(" · ")}</span>
          <span class="go">Flip through ${t.days.length} days ${icon.arrow}</span>
        </a>`;
    };
    app.innerHTML = `
      <main class="home">
        <header class="masthead">
          <span class="mark">Two journeys</span>
          <span class="kicker">2027</span>
        </header>
        <section class="home-intro">
          <h1>From the <em>lagoon</em> to the <em>Nile</em>.</h1>
          <p>Twenty-three nights across two trips. Pick one and flip through it day by day — where to be, what to see, what to eat.</p>
        </section>
        <section class="trips">${Object.values(TRIPS).map(panel).join("")}</section>
      </main>`;
    window.scrollTo(0, 0);
  }

  /* ---------------- Trip deck ---------------- */
  let cleanup = null;
  let jumpTo = null; // set while a trip deck is open

  function renderTrip(trip, startIndex) {
    document.body.dataset.theme = trip.theme;
    document.title = `${trip.name} · 2027`;
    const days = trip.days;
    const firstOfStop = new Set();
    days.forEach((d, i) => { if (i === 0 || days[i - 1].base !== d.base) firstOfStop.add(i); });

    const card = (d, i) => {
      const m = media(d, trip.theme, d.base);
      const stop = trip.stops.find((s) => s.name === d.base);
      const slots = (d.slots || []).map((s) => `
        <li class="slot">
          <span class="when">${esc(s.when)}</span>
          <div><h3>${esc(s.what)}</h3>${s.note ? `<p>${esc(s.note)}</p>` : ""}</div>
        </li>`).join("");
      const notes = [
        d.eat ? `<div class="note"><span class="kicker">Eat</span><p>${esc(d.eat)}</p></div>` : "",
        d.tip ? `<div class="note"><span class="kicker">Good to know</span><p>${esc(d.tip)}</p></div>` : ""
      ].join("");
      // Only http(s) links, so a typo in trip.js can't produce a javascript: URL.
      const safeUrl = (u) => (/^https?:\/\//i.test(u || "") ? u : "");
      const hotelName = (h) => {
        const u = safeUrl(h.url);
        return u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(h.name)}&nbsp;<span aria-hidden="true">↗</span></a>` : esc(h.name);
      };
      const hotel = stop?.hotel?.name
        ? `<h3>${hotelName(stop.hotel)}</h3>${stop.hotel.about ? `<p>${esc(stop.hotel.about)}</p>` : ""}`
        : "";
      // Shortlist shown when no hotel is chosen yet (or as alternatives).
      const options = (stop?.options || []).filter((o) => o && o.name);
      const optionList = options.length
        ? `<div class="options"><span class="kicker">${stop.hotel ? "Alternatives" : "Shortlist · not booked"}</span><ul>${options
            .map((o) => `<li><b>${hotelName(o)}</b>${o.about ? ` <span>${esc(o.about)}</span>` : ""}</li>`)
            .join("")}</ul></div>`
        : "";
      const move = d.move && (d.move.from || d.move.to)
        ? `<div class="move"><span class="kicker">Travel day</span><p class="route-line"><b>${esc(d.move.from || "")}</b><span aria-hidden="true">→</span><span class="sr">to</span><b>${esc(d.move.to || "")}</b></p>${d.move.how ? `<p>${esc(d.move.how)}</p>` : ""}</div>`
        : "";
      // Luxury "hidden experiences": collapsed <details>, revealed on tap. Works without JS and with the keyboard.
      const hidden = (d.hidden || []).filter((h) => h && h.title).map((h) => `
        <details class="hidden-exp">
          <summary><span class="kicker">✦ Hidden experience</span><b>${esc(h.title)}</b><span class="reveal" aria-hidden="true">Reveal</span></summary>
          ${h.note ? `<p>${esc(h.note)}</p>` : ""}
          ${h.book ? `<p class="book-note"><span>Book</span>${esc(h.book)}</p>` : ""}
        </details>`).join("");
      const stay = firstOfStop.has(i) && stop
        ? `<div class="stay"><span class="kicker">Where to stay · ${esc(stop.name)} · ${stop.nights} night${stop.nights === 1 ? "" : "s"}</span>${hotel}<p>${esc(stop.blurb)}</p>${optionList}</div>`
        : "";
      return `
        <article class="card" id="day-${i + 1}" aria-roledescription="slide" aria-label="Day ${i + 1} of ${days.length}: ${esc(d.title)}">
          <div class="card-media">
            ${m.html}
            <div class="label"><span class="num">${pad(i + 1)}</span><span class="base kicker">${esc(d.base)}</span></div>
            ${m.credit}
          </div>
          <div class="card-body">
            <span class="kicker">Day ${i + 1} · ${esc(d.base)}</span>
            <h2>${esc(d.title)}</h2>
            ${move}
            ${stay}
            ${slots ? `<ol class="slots">${slots}</ol>` : ""}
            ${notes ? `<div class="notes">${notes}</div>` : ""}
            ${hidden}
          </div>
        </article>`;
    };

    const tile = (d, i) => {
      const m = media(d, trip.theme, d.base);
      return `
        <button class="tile" data-go="${i}">
          <div class="thumb">${m.html}<span class="n">${pad(i + 1)}</span></div>
          <div class="meta"><span class="kicker">${esc(d.base)}${d.hidden && d.hidden.length ? ` · <span class="tile-hidden" title="Hidden experience">✦</span>` : ""}</span><b>${esc(d.title)}</b></div>
        </button>`;
    };

    // Optional last card: decisions, booking windows, checklist, weather.
    const prep = trip.prep;
    const list = (items, cls = "") => (items && items.length ? `<ul class="${cls}">${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "");
    const planCard = prep
      ? `
        <article class="card plan-card" id="plan" aria-roledescription="slide" aria-label="Before you go">
          <div class="card-media">
            <div class="art art-${trip.theme}"><span class="glyph">${esc(trip.name)}</span>${skyline[trip.theme] || ""}</div>
            <div class="label"><span class="num plan-num">Plan</span><span class="base kicker">Before you go</span></div>
          </div>
          <div class="card-body">
            <span class="kicker">${esc(trip.name)} · before you go</span>
            <h2>Plan &amp; book</h2>
            ${prep.decisions?.length ? `<section class="plan-sec"><h3>Still to decide</h3>${list(prep.decisions, "todo")}</section>` : ""}
            ${prep.book?.length ? `<section class="plan-sec"><h3>When to book</h3><dl class="book">${prep.book.map((b) => `<div><dt>${esc(b.what)}</dt><dd>${esc(b.when)}</dd></div>`).join("")}</dl></section>` : ""}
            ${prep.checklist?.length ? `<section class="plan-sec"><h3>Checklist</h3>${list(prep.checklist, "todo")}</section>` : ""}
            ${prep.weather ? `<div class="note"><span class="kicker">Weather</span><p>${esc(prep.weather)}</p></div>` : ""}
          </div>
        </article>`
      : "";
    const planTile = prep
      ? `
        <button class="tile" data-go="${days.length}">
          <div class="thumb"><div class="art art-${trip.theme}"><span class="glyph">Plan</span></div><span class="n">✓</span></div>
          <div class="meta"><span class="kicker">Before you go</span><b>Plan &amp; book</b></div>
        </button>`
      : "";
    const total = days.length + (prep ? 1 : 0);

    app.innerHTML = `
      <main class="trip">
        <header class="bar">
          <a class="back" href="#/">${icon.left}<span>Both trips</span></a>
          <span class="title">${esc(trip.name)}</span>
          <div class="tools">
            <span class="counter" aria-live="polite"></span>
            <button class="icon-btn" data-act="grid" aria-label="All days" aria-pressed="false">${icon.grid}</button>
          </div>
        </header>
        <nav class="route-strip" aria-label="Stops">
          ${trip.stops.map((s) => `<button class="stop" data-stop="${esc(s.name)}"><span class="dot"></span><b>${esc(s.name)}</b><span>${s.nights}n</span></button>`).join("")}
        </nav>
        <div class="progress"><i></i></div>
        <div class="deck" tabindex="0" aria-roledescription="carousel" aria-label="${esc(trip.name)} itinerary">
          ${days.map(card).join("")}${planCard}
        </div>
        <div class="nav-arrows">
          <button class="icon-btn" data-act="prev" aria-label="Previous day">${icon.left}</button>
          <button class="icon-btn" data-act="next" aria-label="Next day">${icon.right}</button>
        </div>
        <section class="overview" aria-label="All days" aria-hidden="true">
          <h2>${esc(trip.name)}, at a glance</h2>
          ${routeMap(trip)}
          <div class="grid">${days.map(tile).join("")}${planTile}</div>
        </section>
      </main>`;

    const deck = app.querySelector(".deck");
    const cards = [...app.querySelectorAll(".card")];
    const counter = app.querySelector(".counter");
    const bar = app.querySelector(".progress i");
    const prev = app.querySelector('[data-act="prev"]');
    const next = app.querySelector('[data-act="next"]');
    const gridBtn = app.querySelector('[data-act="grid"]');
    const overview = app.querySelector(".overview");
    const stops = [...app.querySelectorAll(".stop")];
    let current = -1;
    // While a programmatic scroll is animating, ignore the cards it passes over.
    let lock = null, lockTimer = 0;
    const unlock = () => { lock = null; clearTimeout(lockTimer); };
    deck.addEventListener("scrollend", unlock);

    const go = (i, smooth = true) => {
      const idx = Math.max(0, Math.min(total - 1, i));
      lock = idx;
      clearTimeout(lockTimer);
      lockTimer = setTimeout(unlock, 1200); // fallback where scrollend isn't supported
      // "instant", not "auto": auto would inherit the CSS smooth scrolling.
      deck.scrollTo({ left: cards[idx].offsetLeft - deck.offsetLeft, behavior: smooth ? "smooth" : "instant" });
      setCurrent(idx);
    };

    function setCurrent(idx) {
      if (idx === current) return;
      current = idx;
      cards[idx].classList.add("seen");
      const isPlan = idx >= days.length;
      counter.textContent = isPlan ? "Before you go" : `Day ${pad(idx + 1)} / ${pad(days.length)}`;
      bar.style.width = `${((idx + 1) / total) * 100}%`;
      prev.disabled = idx === 0;
      next.disabled = idx === total - 1;
      stops.forEach((s) => s.classList.toggle("on", !isPlan && s.dataset.stop === days[idx].base));
      const on = stops.find((s) => s.classList.contains("on"));
      if (on) on.scrollIntoView({ block: "nearest", inline: "nearest" });
      // Keep the URL shareable without adding a history entry per swipe.
      history.replaceState(null, "", `#/${trip.id}/${idx + 1}`);
    }

    // Track which card is in view as the user swipes or scrolls.
    const io = new IntersectionObserver((entries) => {
      if (lock !== null) return;
      entries.forEach((e) => { if (e.isIntersecting && e.intersectionRatio > 0.6) setCurrent(cards.indexOf(e.target)); });
    }, { root: deck, threshold: [0.6] });
    cards.forEach((c) => io.observe(c));

    const toggleGrid = (open) => {
      const isOpen = open ?? !overview.classList.contains("open");
      overview.classList.toggle("open", isOpen);
      overview.setAttribute("aria-hidden", String(!isOpen));
      gridBtn.setAttribute("aria-pressed", String(isOpen));
    };

    app.querySelector(".trip").addEventListener("click", (e) => {
      const t = e.target.closest("[data-act],[data-go],[data-stop]");
      if (!t) return;
      if (t.dataset.act === "prev") go(current - 1);
      else if (t.dataset.act === "next") go(current + 1);
      else if (t.dataset.act === "grid") toggleGrid();
      else if (t.dataset.go != null) { toggleGrid(false); go(Number(t.dataset.go), false); }
      else if (t.dataset.stop) { toggleGrid(false); go(days.findIndex((d) => d.base === t.dataset.stop)); }
    });

    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const g = e.target.closest && e.target.closest(".rm-stop");
      if (g && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        toggleGrid(false);
        go(days.findIndex((d) => d.base === g.dataset.stop));
        return;
      }
      if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); go(current + 1); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); go(current - 1); }
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(total - 1);
      else if (e.key === "g") toggleGrid();
      else if (e.key === "Escape") {
        if (overview.classList.contains("open")) toggleGrid(false);
        else location.hash = "#/";
      }
    };
    document.addEventListener("keydown", onKey);

    // Keep the current card aligned when the window is resized or rotated.
    const onResize = () => { if (current >= 0) deck.scrollTo({ left: cards[current].offsetLeft - deck.offsetLeft, behavior: "instant" }); };
    window.addEventListener("resize", onResize);

    cleanup = () => {
      jumpTo = null;
      io.disconnect();
      clearTimeout(lockTimer);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };

    jumpTo = (i) => go(i);
    requestAnimationFrame(() => go(startIndex, false));
  }

  /* ---------------- Router ---------------- */
  function route() {
    if (cleanup) { cleanup(); cleanup = null; }
    const [, id, day] = (location.hash || "").match(/^#\/([a-z]+)(?:\/(\d+))?/) || [];
    const trip = id && TRIPS[id];
    if (!trip) return renderHome();
    const n = parseInt(day, 10);
    renderTrip(trip, Number.isFinite(n) ? n - 1 : 0);
  }

  // replaceState never fires hashchange, so every hashchange is a real navigation.
  // Within the same trip, just move the deck instead of re-rendering it.
  let lastTripId = null;
  const parse = () => (location.hash || "").match(/^#\/([a-z]+)(?:\/(\d+))?/) || [];
  window.addEventListener("hashchange", () => {
    const [, id, day] = parse();
    if (id && id === lastTripId && jumpTo) {
      const n = parseInt(day, 10);
      jumpTo(Number.isFinite(n) ? n - 1 : 0);
      return;
    }
    lastTripId = id || null;
    route();
  });
  lastTripId = parse()[1] || null;
  route();
})();
