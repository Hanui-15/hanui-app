// Modular 3D-Perspective Mascot Engine for HANUI v4.3
// Hiển thị đúng linh vật từ ảnh mẫu kèm đổ bóng 3D + xoay nghiêng không gian 3D & điềm tĩnh.
(function () {
  const CSS = `
    #hanui-mascot-stage {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 82;
      overflow: hidden;
    }
    .hm-actor {
      position: absolute;
      left: 0;
      top: 0;
      width: 82px;
      height: 82px;
      pointer-events: auto;
      cursor: pointer;
      perspective: 260px;
      transition: transform 3.2s cubic-bezier(0.32, 0.08, 0.24, 1), opacity 0.25s ease;
      will-change: transform;
      user-select: none;
    }
    .hm-actor.compact { width: 58px; height: 58px; }
    .hm-ground-shadow {
      position: absolute;
      left: 50%;
      bottom: -3px;
      width: 62%;
      height: 11px;
      transform: translateX(-50%);
      border-radius: 50%;
      background: radial-gradient(ellipse at center, rgba(15, 23, 42, 0.28) 0%, rgba(15, 23, 42, 0) 72%);
      transition: transform 0.35s ease, opacity 0.35s ease;
      pointer-events: none;
    }
    .hm-3d {
      width: 100%;
      height: 100%;
      transform-style: preserve-3d;
      transform-origin: 50% 85%;
      transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), filter 0.65s ease;
      filter: drop-shadow(0 8px 12px rgba(15, 23, 42, 0.2));
    }
    .hm-actor.face-left .hm-3d {
      transform: rotateY(-24deg) rotateX(7deg) scaleX(-1);
      filter: drop-shadow(6px 10px 12px rgba(15, 23, 42, 0.24));
    }
    .hm-actor.face-right .hm-3d {
      transform: rotateY(24deg) rotateX(7deg) scaleX(1);
      filter: drop-shadow(-6px 10px 12px rgba(15, 23, 42, 0.24));
    }
    .hm-actor.still .hm-3d {
      animation: hmLook3D 9s ease-in-out infinite;
    }
    .hm-actor.walking .hm-sprite {
      animation: hmWalkGentle 0.85s ease-in-out infinite;
    }
    .hm-actor.walking .hm-ground-shadow {
      animation: hmShadowHop 0.85s ease-in-out infinite;
    }
    .hm-actor.still .hm-sprite {
      animation: hmIdleCalm 4.0s ease-in-out infinite;
    }
    .hm-actor.happy .hm-3d { animation: hmSpinJump3D 0.95s cubic-bezier(0.22, 1, 0.36, 1) !important; }
    .hm-actor.happy .hm-ground-shadow { animation: hmShadowJump 0.95s ease; }
    .hm-actor.sad .hm-3d { animation: hmEncourage3D 0.72s ease !important; }

    .hm-sprite {
      width: 100%;
      height: 100%;
      transform-origin: 50% 90%;
    }
    .hm-sprite img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      display: block;
      pointer-events: none;
    }

    .hm-bubble {
      position: absolute;
      bottom: calc(100% + 6px);
      left: 50%;
      transform: translateX(-50%) scale(0.88);
      background: rgba(15, 23, 42, 0.92);
      color: #fff;
      font-size: 11.5px;
      font-weight: 700;
      line-height: 1.3;
      padding: 6px 10px;
      border-radius: 12px;
      width: max-content;
      max-width: 175px;
      text-align: center;
      box-shadow: 0 6px 16px rgba(15, 23, 42, 0.22);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease, transform 0.2s ease;
    }
    .hm-bubble.show { opacity: 1; transform: translateX(-50%) scale(1); }
    .hm-bubble::after {
      content: "";
      position: absolute;
      top: 100%;
      left: 50%;
      transform: translateX(-50%);
      border: 5px solid transparent;
      border-top-color: rgba(15, 23, 42, 0.92);
    }

    @keyframes hmLook3D {
      0%, 100% { transform: rotateY(-10deg) rotateX(5deg); }
      35% { transform: rotateY(16deg) rotateX(8deg); }
      70% { transform: rotateY(-18deg) rotateX(3deg); }
    }
    @keyframes hmIdleCalm {
      0%, 100% { transform: translateY(0) scale(1, 1); }
      50% { transform: translateY(-2.5px) scale(1.02, 0.985); }
    }
    @keyframes hmWalkGentle {
      0%, 100% { transform: translateY(0) rotate(-2deg); }
      50% { transform: translateY(-5.5px) rotate(2deg); }
    }
    @keyframes hmShadowHop {
      0%, 100% { transform: translateX(-50%) scale(1); opacity: 0.95; }
      50% { transform: translateX(-50%) scale(0.76); opacity: 0.55; }
    }
    @keyframes hmSpinJump3D {
      0% { transform: translateY(0) rotateY(0deg) rotateX(0deg) scale(1); }
      35% { transform: translateY(-24px) rotateY(165deg) rotateX(12deg) scale(1.12); }
      70% { transform: translateY(-10px) rotateY(330deg) rotateX(-6deg) scale(1.06); }
      100% { transform: translateY(0) rotateY(360deg) rotateX(0deg) scale(1); }
    }
    @keyframes hmShadowJump {
      0%, 100% { transform: translateX(-50%) scale(1); opacity: 0.95; }
      40% { transform: translateX(-50%) scale(0.5); opacity: 0.35; }
    }
    @keyframes hmEncourage3D {
      0%, 100% { transform: rotateY(0deg) rotateZ(0deg); }
      30% { transform: rotateY(-18deg) rotateZ(-8deg) translateY(2px); }
      70% { transform: rotateY(16deg) rotateZ(6deg); }
    }
  `;

  function ensureStyleAndStage() {
    if (!document.getElementById("hanui-mascot-css")) {
      const st = document.createElement("style");
      st.id = "hanui-mascot-css";
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    let stage = document.getElementById("hanui-mascot-stage");
    if (!stage) {
      stage = document.createElement("div");
      stage.id = "hanui-mascot-stage";
      document.body.appendChild(stage);
    }
    return stage;
  }

  let activeActors = [];
  let config = { enabled: {}, roamMode: "occasional" };

  function pickQuote(def, kind) {
    const arr = (def.quotes && def.quotes[kind]) || (def.quotes && def.quotes.idle) || ["Cố lên!"];
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function showBubble(actor, text, duration) {
    actor.bubbleEl.textContent = text;
    if (actor.y < 105) {
      actor.bubbleEl.style.bottom = "auto";
      actor.bubbleEl.style.top = "calc(100% + 6px)";
    } else {
      actor.bubbleEl.style.top = "auto";
      actor.bubbleEl.style.bottom = "calc(100% + 6px)";
    }
    actor.bubbleEl.classList.add("show");
    clearTimeout(actor.bubbleTimer);
    actor.bubbleTimer = setTimeout(() => actor.bubbleEl.classList.remove("show"), duration || 2500);
  }

  function getRestSlot(actorIdx, totalActors, compact) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const size = compact ? 58 : 82;
    const bottomOffset = compact ? 150 : 162;
    const x = Math.max(10, w - size - 12 - actorIdx * (size - 4));
    const y = Math.max(66, h - bottomOffset);
    return { x: Math.round(x), y: Math.round(y), compact };
  }

  function getStrollTarget(actorIdx, totalActors, compact) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const size = compact ? 58 : 82;
    const maxX = Math.max(20, w - size - 12);
    const baseBottom = Math.max(70, h - (compact ? 150 : 162));

    if (config.roamMode === "active") {
      const bandTop = Math.max(66, baseBottom - 240);
      return {
        x: Math.round(12 + Math.random() * (maxX - 12)),
        y: Math.round(bandTop + Math.random() * (baseBottom - bandTop)),
        compact
      };
    }

    const goLeft = Math.random() < 0.52;
    const slotSpread = actorIdx * (size - 4);
    const x = goLeft ? Math.min(maxX, 12 + slotSpread) : Math.max(12, maxX - slotSpread);
    const y = Math.max(66, baseBottom - Math.round(Math.random() * 16));
    return { x: Math.round(x), y: Math.round(y), compact };
  }

  function moveActor(actor, idx, targetPos) {
    const runnerOpen = !!(document.getElementById("lessonRunner") && document.getElementById("lessonRunner").classList.contains("open"));
    const pos = targetPos || getRestSlot(idx, activeActors.length, runnerOpen);

    actor.el.classList.toggle("compact", pos.compact);
    const dist = Math.hypot(pos.x - actor.x, pos.y - actor.y);
    if (dist > 8) {
      const goingRight = pos.x >= actor.x;
      actor.el.classList.remove("still");
      actor.el.classList.add("walking");
      actor.el.classList.toggle("face-right", goingRight);
      actor.el.classList.toggle("face-left", !goingRight);
      clearTimeout(actor.walkEndTimer);
      actor.walkEndTimer = setTimeout(() => {
        actor.el.classList.remove("walking", "face-right", "face-left");
        actor.el.classList.add("still");
      }, 3250);
    } else {
      actor.el.classList.remove("walking", "face-right", "face-left");
      actor.el.classList.add("still");
    }

    actor.x = pos.x;
    actor.y = pos.y;
    actor.el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
  }

  function scheduleActor(actor, idx) {
    clearTimeout(actor.moveTimer);
    if (config.roamMode === "still") return;

    const minDelay = config.roamMode === "active" ? 5000 : 18000;
    const randSpan = config.roamMode === "active" ? 4000 : 12000;
    const delay = minDelay + Math.random() * randSpan;

    actor.moveTimer = setTimeout(() => {
      if (!document.body.contains(actor.el)) return;
      const runnerOpen = !!(document.getElementById("lessonRunner") && document.getElementById("lessonRunner").classList.contains("open"));
      if (runnerOpen) {
        moveActor(actor, idx, getRestSlot(idx, activeActors.length, true));
      } else {
        moveActor(actor, idx, getStrollTarget(idx, activeActors.length, false));
      }
      scheduleActor(actor, idx);
    }, delay);
  }

  function rebuildActors() {
    const stage = ensureStyleAndStage();
    activeActors.forEach((a) => {
      clearTimeout(a.moveTimer);
      clearTimeout(a.bubbleTimer);
      clearTimeout(a.walkEndTimer);
    });
    stage.innerHTML = "";
    activeActors = [];

    const defs = window.HANUI_MASCOTS || [];
    const enabledDefs = defs.filter((d) => !!config.enabled[d.id]);
    const runnerOpen = !!(document.getElementById("lessonRunner") && document.getElementById("lessonRunner").classList.contains("open"));

    enabledDefs.forEach((def, idx) => {
      const el = document.createElement("div");
      el.className = "hm-actor still" + (runnerOpen ? " compact" : "");
      const spriteMarkup = def.img
        ? `<img src="${def.img}" alt="${def.name}" draggable="false"/>`
        : (def.svg || "");
      el.innerHTML = `<div class="hm-bubble"></div><div class="hm-ground-shadow"></div><div class="hm-3d"><div class="hm-sprite">${spriteMarkup}</div></div>`;
      const bubbleEl = el.querySelector(".hm-bubble");
      const startPos = getRestSlot(idx, enabledDefs.length, runnerOpen);
      const actor = { def, el, bubbleEl, x: startPos.x, y: startPos.y, moveTimer: null, bubbleTimer: null, walkEndTimer: null };
      el.style.transform = `translate3d(${startPos.x}px, ${startPos.y}px, 0)`;

      el.addEventListener("click", (e) => {
        e.stopPropagation();
        el.classList.remove("happy", "sad");
        void el.offsetWidth;
        el.classList.add("happy");
        showBubble(actor, pickQuote(def, "idle"), 2600);
      });

      stage.appendChild(el);
      activeActors.push(actor);
      if (idx === 0) {
        setTimeout(() => showBubble(actor, pickQuote(def, "idle"), 2800), 650);
      }
      scheduleActor(actor, idx);
    });
  }

  window.HANUI_MASCOT_SYNC = function (newConfig) {
    config = Object.assign({ enabled: {}, roamMode: "occasional" }, newConfig || {});
    rebuildActors();
  };

  window.HANUI_MASCOT_EVENT = function (kind) {
    if (!activeActors.length) return;
    if (kind === "layout") {
      const runnerOpen = !!(document.getElementById("lessonRunner") && document.getElementById("lessonRunner").classList.contains("open"));
      activeActors.forEach((a, i) => moveActor(a, i, getRestSlot(i, activeActors.length, runnerOpen)));
      return;
    }
    const actor = activeActors[Math.floor(Math.random() * activeActors.length)];
    actor.el.classList.remove("happy", "sad");
    void actor.el.offsetWidth;
    if (kind === "correct" || kind === "complete") {
      actor.el.classList.add("happy");
      showBubble(actor, pickQuote(actor.def, kind), 2200);
    } else if (kind === "wrong") {
      actor.el.classList.add("sad");
      showBubble(actor, pickQuote(actor.def, "wrong"), 2400);
    }
  };

  window.addEventListener("resize", () => {
    const runnerOpen = !!(document.getElementById("lessonRunner") && document.getElementById("lessonRunner").classList.contains("open"));
    activeActors.forEach((a, i) => moveActor(a, i, getRestSlot(i, activeActors.length, runnerOpen)));
  });
})();
