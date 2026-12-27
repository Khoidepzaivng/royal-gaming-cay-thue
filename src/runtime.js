// Master timeline — deterministic, seek-safe. Built from DOM data-* attributes baked by tools/build.mjs.
// Every scene's main container is visible at its start instant (opacity 1 in the "from" state), so a frame
// sampled exactly on a cut boundary never shows an empty stage.
(function () {
  const root = document.getElementById("root");
  const DUR = parseFloat(root.dataset.duration);
  const tl = gsap.timeline({ paused: true });
  const q = (sc, sel) => sc.querySelector(sel);
  const qa = (sc, sel) => Array.from(sc.querySelectorAll(sel));

  // ---------- Ambient loops (persistent world) ----------
  [[".sw-a", 1.5], [".sw-b", 1.9], [".sw-c", 2.4]].forEach(([sel, d]) => {
    const reps = Math.max(0, Math.floor(DUR / (d * 2)) - 1);
    tl.fromTo(sel, { opacity: 0.4 }, { opacity: 1, duration: d, ease: "sine.inOut", yoyo: true, repeat: reps, stagger: 0.05 }, 0);
  });
  [[".li-0", 1.1], [".li-1", 1.4], [".li-2", 1.8]].forEach(([sel, d]) => {
    const reps = Math.max(0, Math.floor(DUR / (d * 2)) - 1);
    tl.fromTo(sel, { opacity: 0.62 }, { opacity: 1, duration: d, ease: "sine.inOut", yoyo: true, repeat: reps, stagger: 0.08 }, 0);
  });
  tl.fromTo(".balloon", { y: 0 }, { y: -22, duration: 2.1, ease: "sine.inOut", yoyo: true, repeat: Math.floor(DUR / 4.2) + 4, stagger: 0.12 }, 0);
  tl.fromTo(".badge-logo-img", { scale: 1 }, { scale: 1.08, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: Math.floor(DUR / 5.4), transformOrigin: "50% 50%" }, 0.4);

  // ---------- Confetti / particle fields (particle-burst rule) ----------
  const prand = (n) => {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  const PALETTE = ["#FFD21F", "#FF7A45", "#6FE0C2", "#FF8FB3", "#A98BFF", "#7CC6F2"];
  document.querySelectorAll(".confetti-field").forEach((field, fi) => {
    const scene = field.closest(".scene");
    const S = parseFloat(scene.dataset.start);
    const at = parseFloat(field.dataset.at || "1");
    const FLIGHT = 1.7, G = 1350, FADE = 0.28, COUNT = 28, CONE = 0.72;
    const parts = [];
    for (let i = 0; i < COUNT; i++) {
      const el = document.createElement("div");
      el.className = "particle";
      const size = 12 + prand(fi * 50 + i * 3 + 1) * 16;
      el.style.width = size + "px";
      el.style.height = size * 0.62 + "px";
      el.style.background = PALETTE[(i + fi) % PALETTE.length];
      field.appendChild(el);
      const ang = -Math.PI / 2 + (prand(i * 5 + 2 + fi * 31) * 2 - 1) * CONE;
      const sp = 520 + prand(i * 7 + 3 + fi * 17) * 620;
      parts.push({ el, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, spin: (prand(i * 11 + 4) * 2 - 1) * 360 });
    }
    const drive = { T: 0 };
    tl.fromTo(
      drive,
      { T: 0 },
      {
        T: 1,
        duration: FLIGHT,
        ease: "none",
        onUpdate: () => {
          const t = drive.T * FLIGHT;
          const fade = Math.min(1, (1 - drive.T) / FADE);
          parts.forEach((p) => {
            const x = p.vx * t;
            const y = p.vy * t + 0.5 * G * t * t;
            p.el.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) rotate(" + (p.spin * t).toFixed(1) + "deg)";
            p.el.style.opacity = String(drive.T === 0 ? 0 : fade);
          });
        },
      },
      S + at
    );
    tl.to(parts.map((p) => p.el), { scale: 0, duration: 0.2, ease: "power2.in" }, S + at + FLIGHT - 0.2);
  });

  // ---------- Chapter billboards ----------
  document.querySelectorAll('.scene[data-kind="bill"]').forEach((sc) => {
    const S = parseFloat(sc.dataset.start);
    const D = parseFloat(sc.dataset.duration);
    const stage = q(sc, ".stage");
    const pop = q(sc, ".bill-pop");
    tl.fromTo(stage, { scale: 1.0, y: 0 }, { scale: 1.045, y: -14, duration: D, ease: "none" }, S);
    tl.fromTo(pop, { scale: 1.16, y: 44, opacity: 1 }, { scale: 1, y: 0, opacity: 1, duration: 0.4, ease: "power4.out" }, S);
    tl.fromTo(q(sc, ".bill-no"), { scale: 0, rotation: -18, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: 0.42, ease: "back.out(1.9)" }, S + 0.06);
    tl.fromTo(q(sc, ".bill-kicker"), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(1.8)" }, S + 0.14);
    qa(sc, ".bill-line").forEach((line, i) => {
      tl.fromTo(line, { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 0.36, ease: "power4.out" }, S + 0.2 + i * 0.08);
    });
    tl.fromTo(q(sc, ".bill-sub"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.32, ease: "power3.out" }, S + 0.36);
    qa(sc, ".chip-ico").forEach((chip, i) => {
      tl.fromTo(chip, { scale: 0, opacity: 0, rotation: i % 2 ? 14 : -14 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.34, ease: "back.out(2)" }, S + 0.44 + i * 0.06);
    });
    qa(sc, ".ch-figure").forEach((fig, i) => {
      tl.fromTo(fig, { scale: 0, y: 90 }, { scale: 1, y: 0, duration: 0.48, ease: "back.out(1.6)" }, S + 0.04 + i * 0.09);
    });
    tl.to(pop, { scale: 1.07, opacity: 0, y: -20, duration: 0.2, ease: "power2.in" }, S + D - 0.22);
  });

  // ---------- Service cards ----------
  document.querySelectorAll('.scene[data-kind="card"]').forEach((sc) => {
    const S = parseFloat(sc.dataset.start);
    const D = parseFloat(sc.dataset.duration);
    const flip = sc.dataset.flip === "1" ? 1 : -1;
    const stage = q(sc, ".stage");
    const pop = q(sc, ".card-pop");
    tl.fromTo(stage, { scale: 1.0, y: 0 }, { scale: 1.045, y: -14, duration: D, ease: "none" }, S);
    tl.fromTo(q(sc, ".cat-pill"), { y: -26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.28, ease: "power3.out" }, S);
    tl.fromTo(pop, { scale: 0.82, y: 130, rotation: flip * 7, opacity: 1 }, { scale: 1, y: 0, rotation: 0, opacity: 1, duration: 0.44, ease: "back.out(1.5)" }, S);
    tl.fromTo(q(sc, ".icon-tile"), { scale: 0, rotation: -28 }, { scale: 1, rotation: 0, duration: 0.38, ease: "back.out(2)" }, S + 0.05);
    tl.fromTo(q(sc, ".svc-name"), { y: 46, opacity: 0 }, { y: 0, opacity: 1, duration: 0.32, ease: "power3.out" }, S + 0.09);
    const desc = q(sc, ".svc-desc");
    if (desc) tl.fromTo(desc, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power3.out" }, S + 0.14);
    tl.fromTo(q(sc, ".price-tag"), { scale: 0, rotation: -16 }, { scale: 1, rotation: -3, duration: 0.42, ease: "back.out(2.1)" }, S + 0.17);
    const ribbon = q(sc, ".ribbon");
    if (ribbon) tl.fromTo(ribbon, { scale: 0, rotation: 26, opacity: 0 }, { scale: 1, rotation: 9, opacity: 1, duration: 0.36, ease: "back.out(2.1)" }, S + 0.24);
    const fig = q(sc, ".ch-figure");
    if (fig) {
      tl.fromTo(fig, { scale: 0, y: 90 }, { scale: 1, y: 0, duration: 0.46, ease: "back.out(1.6)" }, S + 0.04);
      const b = q(sc, ".ch-bounce");
      if (b) tl.fromTo(b, { y: 0 }, { y: -12, duration: 0.34, ease: "sine.inOut", yoyo: true, repeat: 4 }, S + 0.52);
    }
    const bslot = q(sc, ".balloon-slot");
    if (bslot) tl.fromTo(bslot, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.9)" }, S + 0.1);
  });

  // ---------- Intro ----------
  document.querySelectorAll('.scene[data-kind="intro"]').forEach((sc) => {
    const S = parseFloat(sc.dataset.start);
    const D = parseFloat(sc.dataset.duration);
    const a = q(sc, ".intro-a");
    const b = q(sc, ".intro-b");
    tl.fromTo(q(sc, ".stage"), { scale: 1.0, y: 0 }, { scale: 1.045, y: -14, duration: D, ease: "none" }, S);
    // Panel A
    tl.fromTo(q(sc, ".intro-logo"), { scale: 0.5, rotation: -26, opacity: 1 }, { scale: 1, rotation: 0, opacity: 1, duration: 0.58, ease: "back.out(1.7)" }, S);
    tl.fromTo(q(sc, ".intro-bill"), { scale: 0.84, y: 70, opacity: 1 }, { scale: 1, y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.5)" }, S);
    tl.fromTo(q(sc, ".intro-a .bill-kicker"), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(1.8)" }, S + 0.24);
    qa(sc, ".intro-a .bill-line").forEach((line, i) => {
      tl.fromTo(line, { y: 100, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power4.out" }, S + 0.3 + i * 0.11);
    });
    tl.fromTo(q(sc, ".intro-a .bill-sub"), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.32, ease: "power3.out" }, S + 0.64);
    qa(sc, ".intro-a .ch-figure").forEach((fig, i) => {
      tl.fromTo(fig, { scale: 0, y: 100 }, { scale: 1, y: 0, duration: 0.5, ease: "back.out(1.6)" }, S + 0.42 + i * 0.1);
      const bn = fig.querySelector(".ch-bounce");
      if (bn) tl.fromTo(bn, { y: 0 }, { y: -12, duration: 0.4, ease: "sine.inOut", yoyo: true, repeat: 3 }, S + 1.05 + i * 0.1);
    });
    qa(sc, ".intro-a .balloon-slot").forEach((slot, i) => {
      tl.fromTo(slot, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.42, ease: "back.out(1.9)" }, S + 0.6 + i * 0.1);
    });
    // Panel A exits, Panel B enters
    const cutT = 3.25;
    tl.to(a, { opacity: 0, y: -70, scale: 0.94, duration: 0.26, ease: "power2.in" }, S + cutT - 0.28);
    tl.set(b, { opacity: 1 }, S + cutT - 0.02);
    tl.fromTo(q(sc, ".intro-b .intro-b-bill"), { scale: 1.24, opacity: 1, y: 40 }, { scale: 1, opacity: 1, y: 0, duration: 0.42, ease: "power4.out" }, S + cutT);
    tl.fromTo(q(sc, ".intro-big"), { scale: 0, rotation: -12 }, { scale: 1, rotation: -3, duration: 0.46, ease: "back.out(2.2)" }, S + cutT + 0.14);
    tl.fromTo(q(sc, ".intro-b .bill-kicker"), { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.28, ease: "back.out(1.8)" }, S + cutT + 0.1);
    tl.fromTo(q(sc, ".intro-b-sub"), { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power3.out" }, S + cutT + 0.32);
    qa(sc, ".intro-b .chip").forEach((chip, i) => {
      tl.fromTo(chip, { scale: 0, opacity: 0, y: 24 }, { scale: 1, opacity: 1, y: 0, duration: 0.32, ease: "back.out(2)" }, S + cutT + 0.42 + i * 0.06);
    });
    qa(sc, ".intro-b .ch-figure").forEach((fig, i) => {
      tl.fromTo(fig, { scale: 0, y: 100 }, { scale: 1, y: 0, duration: 0.48, ease: "back.out(1.6)" }, S + cutT + 0.04 + i * 0.09);
      const bn = fig.querySelector(".ch-bounce");
      if (bn) tl.fromTo(bn, { y: 0 }, { y: -12, duration: 0.4, ease: "sine.inOut", yoyo: true, repeat: 6 }, S + cutT + 0.7 + i * 0.1);
    });
    qa(sc, ".intro-b .balloon-slot").forEach((slot, i) => {
      tl.fromTo(slot, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.42, ease: "back.out(1.9)" }, S + cutT + 0.26 + i * 0.1);
    });
  });

  // ---------- Combo spotlight ----------
  document.querySelectorAll('.scene[data-kind="combo"]').forEach((sc) => {
    const S = parseFloat(sc.dataset.start);
    const D = parseFloat(sc.dataset.duration);
    tl.fromTo(q(sc, ".stage"), { scale: 1.0, y: 0 }, { scale: 1.05, y: -18, duration: D, ease: "none" }, S);
    tl.fromTo(q(sc, ".combo-pop"), { scale: 0.86, y: 110, opacity: 1, rotation: -3 }, { scale: 1, y: 0, opacity: 1, rotation: 0, duration: 0.45, ease: "back.out(1.5)" }, S);
    tl.fromTo(q(sc, ".combo-tag"), { scale: 0, rotation: -30 }, { scale: 1, rotation: -8, duration: 0.38, ease: "back.out(2.1)" }, S + 0.1);
    tl.fromTo(q(sc, ".combo-title"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.34, ease: "power3.out" }, S + 0.08);
    qa(sc, ".combo-row").forEach((row, i) => {
      tl.fromTo(row, { x: -46, opacity: 0 }, { x: 0, opacity: 1, duration: 0.32, ease: "power3.out" }, S + 0.24 + i * 0.13);
      tl.fromTo(row.querySelector(".tick"), { scale: 0, rotation: -40 }, { scale: 1, rotation: 0, duration: 0.32, ease: "back.out(2.2)" }, S + 0.33 + i * 0.13);
    });
    tl.fromTo(q(sc, ".combo-price"), { scale: 0, rotation: 12, opacity: 0 }, { scale: 1, rotation: -3, opacity: 1, duration: 0.46, ease: "back.out(2.2)" }, S + 1.45);
    tl.fromTo(q(sc, ".combo-ribbon"), { scale: 0, opacity: 0, y: 30 }, { scale: 1, opacity: 1, y: 0, duration: 0.38, ease: "back.out(2)" }, S + 1.8);
    tl.to(q(sc, ".combo-price"), { rotation: -1, duration: 0.9, ease: "sine.inOut", yoyo: true, repeat: 6 }, S + 2.2);
    qa(sc, ".ch-figure").forEach((fig, i) => {
      tl.fromTo(fig, { scale: 0, y: 100 }, { scale: 1, y: 0, duration: 0.5, ease: "back.out(1.6)" }, S + 0.06 + i * 0.09);
      const bn = fig.querySelector(".ch-bounce");
      if (bn) tl.fromTo(bn, { y: 0 }, { y: -14, duration: 0.42, ease: "sine.inOut", yoyo: true, repeat: Math.floor((D - 1) / 0.84) }, S + 0.72 + i * 0.12);
    });
    qa(sc, ".balloon-slot").forEach((slot, i) => {
      tl.fromTo(slot, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.42, ease: "back.out(1.9)" }, S + 0.2 + i * 0.09);
    });
  });

  // ---------- Advice ----------
  document.querySelectorAll('.scene[data-kind="advice"]').forEach((sc) => {
    const S = parseFloat(sc.dataset.start);
    const D = parseFloat(sc.dataset.duration);
    tl.fromTo(q(sc, ".stage"), { scale: 1.0, y: 0 }, { scale: 1.045, y: -14, duration: D, ease: "none" }, S);
    tl.fromTo(q(sc, ".adv-head"), { scale: 1.2, opacity: 1, y: 40 }, { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: "power4.out" }, S);
    tl.fromTo(q(sc, ".adv-title"), { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.32, ease: "power3.out" }, S + 0.08);
    qa(sc, ".adv-item").forEach((item, i) => {
      const at = S + 0.18 + i * 0.3;
      tl.fromTo(item, { scale: 0.72, y: 80, opacity: 0, rotation: i % 2 ? 5 : -5 }, { scale: 1, y: 0, opacity: 1, rotation: 0, duration: 0.42, ease: "back.out(1.6)" }, at);
      tl.fromTo(item.querySelector(".price-tag"), { scale: 0, rotation: -14 }, { scale: 1, rotation: -2, duration: 0.36, ease: "back.out(2.1)" }, at + 0.13);
      tl.fromTo(item.querySelector(".icon-tile"), { scale: 0, rotation: -25 }, { scale: 1, rotation: 0, duration: 0.34, ease: "back.out(2)" }, at + 0.07);
    });
    qa(sc, ".ch-figure").forEach((fig, i) => {
      tl.fromTo(fig, { scale: 0, y: 100 }, { scale: 1, y: 0, duration: 0.5, ease: "back.out(1.6)" }, S + 0.06 + i * 0.09);
      const bn = fig.querySelector(".ch-bounce");
      if (bn) tl.fromTo(bn, { y: 0 }, { y: -12, duration: 0.4, ease: "sine.inOut", yoyo: true, repeat: 4 }, S + 0.72 + i * 0.1);
    });
  });

  // ---------- CTA ----------
  document.querySelectorAll('.scene[data-kind="cta"]').forEach((sc) => {
    const S = parseFloat(sc.dataset.start);
    const D = parseFloat(sc.dataset.duration);
    tl.fromTo(q(sc, ".stage"), { scale: 1.0, y: 0 }, { scale: 1.05, y: -18, duration: D, ease: "none" }, S);
    tl.fromTo(q(sc, ".cta-logo"), { scale: 0.45, rotation: -24, opacity: 1 }, { scale: 1, rotation: 0, opacity: 1, duration: 0.56, ease: "back.out(1.8)" }, S);
    tl.fromTo(q(sc, ".cta-channel"), { y: 46, opacity: 0 }, { y: 0, opacity: 1, duration: 0.34, ease: "power3.out" }, S + 0.1);
    tl.fromTo(q(sc, ".cta-shop"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.34, ease: "power3.out" }, S + 0.2);
    tl.fromTo(q(sc, ".cta-btn"), { scale: 0.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.42, ease: "back.out(2)" }, S + 0.36);
    tl.fromTo(q(sc, ".cta-sub"), { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: "power3.out" }, S + 0.56);
    tl.to(q(sc, ".cta-btn"), { scale: 1.05, duration: 0.34, ease: "sine.inOut", yoyo: true, repeat: 8 }, S + 1.6);
    qa(sc, ".cta-chars .ch-figure").forEach((fig, i) => {
      tl.fromTo(fig, { scale: 0, y: 110 }, { scale: 1, y: 0, duration: 0.48, ease: "back.out(1.6)" }, S + 0.14 + i * 0.07);
      const bn = fig.querySelector(".ch-bounce");
      if (bn) tl.fromTo(bn, { y: 0 }, { y: -12, duration: 0.4, ease: "sine.inOut", yoyo: true, repeat: Math.floor((D - 1.2) / 0.8), stagger: 0.07 }, S + 0.9);
    });
    qa(sc, ".balloon-slot").forEach((slot, i) => {
      tl.fromTo(slot, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.42, ease: "back.out(1.9)" }, S + 0.1 + i * 0.08);
    });
    tl.to(q(sc, ".cta-logo"), { scale: 1.04, duration: 0.7, ease: "sine.inOut", yoyo: true, repeat: 5 }, S + 0.9);
  });

  // ---------- Captions (yellow, black outline) ----------
  document.querySelectorAll(".scene").forEach((sc) => {
    const S = parseFloat(sc.dataset.start);
    qa(sc, ".cap").forEach((cap) => {
      const at = parseFloat(cap.dataset.at);
      const until = cap.dataset.until ? parseFloat(cap.dataset.until) : null;
      const txt = cap.querySelector(".cap-text");
      tl.set(cap, { opacity: 1 }, S + at - 0.02);
      tl.fromTo(txt, { scale: 0.55, y: 30, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.3, ease: "back.out(1.9)" }, S + at);
      if (until) tl.set(cap, { opacity: 0 }, S + until);
    });
  });

  // Register only after the whole timeline is built.
  document.fonts.ready.then(() => {
    window.__timelines["main"] = tl;
    if (typeof window.__hfForceTimelineRebind === "function") window.__hfForceTimelineRebind();
  });
})();
