(function () {
  const stages = SITE.stages;
  let current = 0;

  // Positions of the stations on the track, in % 
  const positions = stages.map((_, i) => ((i + 0.5) / stages.length) * 100);

  const $ = (sel) => document.querySelector(sel);

  /* ---------- 1. Question cards ---------- */
  function renderQuestions() {
    $("#question-grid").innerHTML = stages
      .map(
        (s, i) => `
        <button class="question-card" data-index="${i}">
          <span class="q-step">Step ${i + 1} · ${s.label}</span>
          <img class="q-thumb" src="${s.thumbnail}" alt="" loading="lazy" />
          <span class="q-text">${s.question}</span>
        </button>`
      )
      .join("");

    document.querySelectorAll(".question-card").forEach((card) =>
      card.addEventListener("click", () => {
        goTo(Number(card.dataset.index));
        $("#journey").scrollIntoView({ behavior: "smooth" });
      })
    );
  }

  /* ---------- 2. Timeline stations ---------- */
  function renderStations() {
    const track = $("#track");
    stages.forEach((s, i) => {
      const btn = document.createElement("button");
      btn.className = "station";
      btn.style.left = positions[i] + "%";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-controls", "stage-panel");
      btn.id = "station-" + s.id;
      btn.innerHTML = `<span class="station-dot">${i + 1}</span><span class="station-label">${s.label}</span>`;
      btn.addEventListener("click", () => goTo(i));
      track.appendChild(btn);
    });

    // Arrow keys move along the timeline
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") goTo(Math.min(current + 1, stages.length - 1), true);
      if (e.key === "ArrowLeft") goTo(Math.max(current - 1, 0), true);
    });
  }

  /* ---------- 3. Small "U-curve" graph (brain grey matter over time) ---------- */
  function uCurve(stage) {
    // Segment 1 = pregnancy (going down), segment 2 = after birth (going up).
    const seg1 = "M20 30 C 80 30, 110 115, 150 115";
    const seg2 = "M150 115 C 190 115, 230 52, 280 48";
    const active1 = stage.curve === "down" || stage.curve === "bottom";
    const active2 = stage.curve === "up";
    return `
      <figure class="u-curve">
        <svg viewBox="0 0 300 150" role="img" aria-label="Grey matter goes down during pregnancy and partly comes back after birth">
          <line x1="20" y1="30" x2="285" y2="30" class="u-baseline" />
          <text x="285" y="24" text-anchor="end" class="u-small">before pregnancy</text>
          <path d="${seg1}" class="u-path ${active1 ? "is-active" : ""}" id="u-seg1" />
          <path d="${seg2}" class="u-path ${active2 ? "is-active" : ""}" id="u-seg2" />
          <circle r="7" class="u-dot" id="u-dot" />
          <text x="20"  y="145" class="u-label">Before</text>
          <text x="150" y="145" class="u-label" text-anchor="middle">Birth</text>
          <text x="280" y="145" class="u-label" text-anchor="end">6 months</text>
        </svg>
        <figcaption>Your brain's grey matter over time: down during pregnancy, then partly back up.</figcaption>
      </figure>`;
  }

  function placeDot(stage) {
    const dot = $("#u-dot");
    if (!dot) return;
    const seg = stage.curve === "up" ? $("#u-seg2") : $("#u-seg1");
    const len = seg.getTotalLength();
    const at = { down: 0.7, bottom: 1, up: 1 }[stage.curve] ?? 1;
    const p = seg.getPointAtLength(len * at);
    dot.setAttribute("cx", p.x);
    dot.setAttribute("cy", p.y);
  }

  /* ---------- 4. Video ---------- */
  function videoBlock(stage) {
    const v = stage.video;
    if (v && v.type === "youtube") {
      return `<div class="video-frame"><iframe src="${v.src}" title="Video: ${stage.label}" allowfullscreen loading="lazy"></iframe></div>`;
    }
    if (v && v.type === "file") {
      return `<div class="video-frame"><video src="${v.src}" poster="${stage.thumbnail}" controls preload="none" playsinline></video></div>`;
    }
    return `<div class="video-frame"><img src="${stage.thumbnail}" alt="" style="width:100%;height:100%;object-fit:cover" /></div>`;
  }

  /* ---------- 5. Stage panel ---------- */
  function renderPanel() {
    const s = stages[current];
    document.querySelectorAll("#stage-panel video").forEach((v) => v.pause());
    $("#stage-panel").innerHTML = `
      <div class="panel-head">
        <span class="panel-step">Step ${current + 1} of ${stages.length} · ${s.label}</span>
        <h3>${s.question}</h3>
        <p class="panel-answer">${s.answer}</p>
      </div>
      <div class="panel-body">
        <div class="panel-video">${videoBlock(s)}</div>
        <div class="panel-info">
          <ul class="points">${s.points.map((p) => `<li>${p}</li>`).join("")}</ul>
          ${uCurve(s)}
          <p class="panel-source">Based on: ${s.source}</p>
        </div>
      </div>`;
    placeDot(s);
    $("#stage-panel").setAttribute("aria-labelledby", "station-" + s.id);
  }

  /* ---------- 6. Move the character ---------- */
  function goTo(index, focus) {
    const wrap = document.querySelector(".timeline-wrap");
    const walker = $("#walker");
    const changed = index !== current;
    current = index;

    wrap.dataset.stage = stages[current].id;
    walker.style.left = positions[current] + "%";
    $("#track-progress").style.width = positions[current] + "%";

    if (changed) {
      walker.classList.remove("walking");
      void walker.offsetWidth; // restart animation
      walker.classList.add("walking");
      setTimeout(() => walker.classList.remove("walking"), 1200);
    }

    document.querySelectorAll(".station").forEach((b, i) => {
      b.classList.toggle("is-active", i === current);
      b.classList.toggle("is-done", i < current);
      b.setAttribute("aria-selected", i === current);
      b.tabIndex = i === current ? 0 : -1;
      if (focus && i === current) b.focus();
    });

    $("#prev-btn").disabled = current === 0;
    $("#next-btn").textContent = current === stages.length - 1 ? "What to remember ↓" : "Next →";

    renderPanel();
  }

  /* ---------- 7. Takeaways + sources ---------- */
  function renderTakeaways() {
    $("#takeaways").innerHTML = SITE.takeaways
      .map((t) => `<li><h3>${t.title}</h3><p>${t.text}</p></li>`)
      .join("");
  }

  function renderSources() {
    $("#source-list").innerHTML = SITE.sources
      .map(
        (s) => `<li><span class="source-tag">${s.short}</span>${s.text}
                <a href="${s.url}" target="_blank" rel="noopener">${s.url}</a></li>`
      )
      .join("");
  }

  /* ---------- Buttons ---------- */
  $("#prev-btn").addEventListener("click", () => goTo(Math.max(current - 1, 0)));
  $("#next-btn").addEventListener("click", () => {
    if (current === stages.length - 1) {
      $("#remember").scrollIntoView({ behavior: "smooth" });
    } else {
      goTo(current + 1);
    }
  });

  /* ---------- Start ---------- */
  renderQuestions();
  renderStations();
  renderTakeaways();
  renderSources();
  goTo(0);
})();
