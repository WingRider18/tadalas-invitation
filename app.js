(() => {
  "use strict";

  const EVENTS = {
    wedding: {
      title: "Tadala's Marriage Invitation — Chaitanya & Harshitha (Muhurtham)",
      startMs: Date.parse("2026-12-10T19:55:00+05:30"),
      icsStart: "20261210T190000",
      icsEnd: "20261210T223000",
      location: "24 K Golden Events Convention Hall, Enikepadu, Prasadampadu, Vijayawada, AP",
      description: "Shubha Muhurtham at 7:55 PM · Dinner 7:00 PM onwards.",
      timerId: "wedding-timer",
      statusId: "wedding-status",
      label: "OCCASION 01",
    },
    reception: {
      title: "Tadala's Marriage Invitation — Chaitanya & Harshitha (Reception)",
      startMs: Date.parse("2026-12-13T19:00:00+05:30"),
      icsStart: "20261213T190000",
      icsEnd: "20261213T223000",
      location: "VMRDA Vuda Children's Theatre, Sinpuram Junction, Visakhapatnam, AP",
      description: "Reception at 7:00 PM · Dinner 7:30 PM onwards.",
      timerId: "reception-timer",
      statusId: "reception-status",
      label: "OCCASION 02",
    },
  };

  /* ------------------------------------------------------------------------
     Toast Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-shown"), 2800);
  }

  /* ------------------------------------------------------------------------
     Floating Petals, Akshintalu & Gold Stardust Canvas
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("petals-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const particles = [];
  const sparkles = [];
  const COLORS = [
    "rgba(250, 231, 165, 0.78)", // gold shimmer
    "rgba(212, 175, 55, 0.68)",  // antique gold
    "rgba(255, 249, 234, 0.75)", // jasmine
    "rgba(245, 166, 35, 0.62)",  // marigold
  ];

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function spawnParticle(burst = false) {
    if (!canvas) return;
    return {
      x: burst ? canvas.width * (0.2 + Math.random() * 0.6) : Math.random() * canvas.width,
      y: burst ? canvas.height * 0.48 : -12,
      vx: burst ? (Math.random() - 0.5) * 7.5 : (Math.random() - 0.5) * 0.85,
      vy: burst ? -Math.random() * 7 - 1.5 : Math.random() * 1.15 + 0.5,
      size: Math.random() * 5 + 3.5,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.06,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      gravity: burst ? 0.12 : 0,
      life: burst ? 150 : 9999,
    };
  }

  function burstPetals(count = 64) {
    for (let i = 0; i < count; i++) {
      particles.push(spawnParticle(true));
    }
  }

  let lastSparkle = 0;
  window.addEventListener(
    "pointermove",
    (e) => {
      const now = performance.now();
      if (now - lastSparkle < 38 || sparkles.length > 40) return;
      lastSparkle = now;
      sparkles.push({
        x: e.clientX,
        y: e.clientY,
        vx: (Math.random() - 0.5) * 0.9,
        vy: Math.random() * 0.8 + 0.2,
        r: Math.random() * 2.2 + 1.2,
        alpha: 0.85,
      });
    },
    { passive: true }
  );

  if (canvas && ctx) {
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    for (let i = 0; i < 24; i++) {
      const p = spawnParticle(false);
      p.y = Math.random() * canvas.height;
      particles.push(p);
    }

    function tickCanvas() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Petals
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vy += p.gravity;
        p.x += p.vx + Math.sin(p.y * 0.012) * 0.3;
        p.y += p.vy;
        p.rot += p.vRot;
        p.life -= 1;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (p.y > canvas.height + 20 || p.life <= 0) {
          if (p.gravity > 0) {
            particles.splice(i, 1);
          } else {
            Object.assign(p, spawnParticle(false));
          }
        }
      }

      // Stardust Sparkles
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= 0.024;
        if (s.alpha <= 0) {
          sparkles.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(250, 231, 165, ${s.alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(tickCanvas);
    }
    requestAnimationFrame(tickCanvas);
  }

  /* ------------------------------------------------------------------------
     3D Royal Doors & Wax-Seal Reveal
     ------------------------------------------------------------------------ */
  const gate = document.getElementById("envelope-gate");
  const openBtn = document.getElementById("open-seal-btn");
  if (gate && openBtn) {
    if (new URLSearchParams(window.location.search).get("direct") === "1") {
      gate.classList.add("is-opened");
      gate.style.display = "none";
    }
    openBtn.addEventListener("click", () => {
      gate.classList.add("is-opened");
      burstPetals(80);
      setTimeout(() => {
        gate.style.display = "none";
      }, 1250);
    });
  }

  /* ------------------------------------------------------------------------
     3D Tilt Effect on Hero Arch & Couple Cameos
     ------------------------------------------------------------------------ */
  if (window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll("[data-tilt]").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - rect.left) / rect.width - 0.5;
        const dy = (e.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = `rotateX(${(-dy * 6).toFixed(2)}deg) rotateY(${(dx * 6).toFixed(2)}deg)`;
      });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });
  }

  /* ------------------------------------------------------------------------
     Live Dual Occasion Countdowns + SVG Ring Progress
     ------------------------------------------------------------------------ */
  const pad = (n) => String(Math.max(0, n)).padStart(2, "0");
  const RING_CIRCUMFERENCE = 188.5;

  function setRing(container, unit, fraction) {
    const circle = container.querySelector(`[data-ring="${unit}"]`);
    if (!circle) return;
    const clamped = Math.max(0, Math.min(1, fraction));
    circle.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - clamped));
  }

  function updateSingleTimer(ev) {
    const container = document.getElementById(ev.timerId);
    const statusEl = document.getElementById(ev.statusId);
    if (!container) return 0;

    const diff = ev.startMs - Date.now();
    if (diff <= 0) {
      const elapsedHours = Math.abs(diff) / 3600000;
      if (statusEl) {
        statusEl.textContent =
          elapsedHours < 6
            ? `${ev.label} · HAPPENING NOW ✦`
            : `${ev.label} · CELEBRATED WITH LOVE ♥`;
      }
      ["days", "hours", "mins", "secs"].forEach((u) => {
        const el = container.querySelector(`[data-unit="${u}"]`);
        if (el) el.textContent = "00";
        setRing(container, u, 1);
      });
      return 0;
    }

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    const map = { days, hours, mins, secs };
    Object.entries(map).forEach(([unit, val]) => {
      const el = container.querySelector(`[data-unit="${unit}"]`);
      if (el) el.textContent = pad(val);
    });

    setRing(container, "days", Math.min(1, days / 30));
    setRing(container, "hours", hours / 24);
    setRing(container, "mins", mins / 60);
    setRing(container, "secs", secs / 60);

    if (statusEl) {
      statusEl.textContent =
        days === 0 ? `${ev.label} · TODAY ✦` : `${ev.label} · UPCOMING`;
    }
    return diff;
  }

  function updateCountdowns() {
    const wDiff = updateSingleTimer(EVENTS.wedding);
    const rDiff = updateSingleTimer(EVENTS.reception);

    const heroText = document.getElementById("hero-timer-text");
    if (!heroText) return;

    const next =
      wDiff > 0
        ? { name: "Wedding", diff: wDiff }
        : rDiff > 0
          ? { name: "Reception", diff: rDiff }
          : null;

    if (!next) {
      heroText.textContent = "Celebrated with love · December 2026";
      return;
    }

    const d = Math.floor(next.diff / 86400000);
    const h = Math.floor((next.diff % 86400000) / 3600000);
    const m = Math.floor((next.diff % 3600000) / 60000);
    const s = Math.floor((next.diff % 60000) / 1000);
    heroText.textContent = `${next.name} in ${d}d · ${pad(h)}h · ${pad(m)}m · ${pad(s)}s`;
  }

  updateCountdowns();
  setInterval(updateCountdowns, 1000);

  /* ------------------------------------------------------------------------
     Add to Calendar (.ics) Generator
     ------------------------------------------------------------------------ */
  function downloadICS(key) {
    const ev = EVENTS[key];
    if (!ev) return;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Tadala's Marriage Invitation//EN",
      "BEGIN:VEVENT",
      `UID:${key}-2026@tadala-marriage`,
      `DTSTART;TZID=Asia/Kolkata:${ev.icsStart}`,
      `DTEND;TZID=Asia/Kolkata:${ev.icsEnd}`,
      `SUMMARY:${ev.title}`,
      `LOCATION:${ev.location}`,
      `DESCRIPTION:${ev.description}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Tadala-Marriage-${key}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Calendar invite downloaded");
  }

  document.querySelectorAll("[data-ics]").forEach((btn) => {
    btn.addEventListener("click", () => downloadICS(btn.dataset.ics));
  });

  document.querySelectorAll("[data-copy-address]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const addr = btn.dataset.copyAddress;
      if (!addr) return;
      try {
        await navigator.clipboard.writeText(addr);
        showToast("Venue address copied!");
      } catch {
        showToast(addr);
      }
    });
  });

  /* ------------------------------------------------------------------------
     Scroll Reveal & Active Chapter Dock
     ------------------------------------------------------------------------ */
  const isDirect = new URLSearchParams(window.location.search).get("direct") === "1";
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05 }
  );
  document.querySelectorAll("[data-reveal]").forEach((el) => {
    if (isDirect) {
      el.classList.add("is-visible");
    } else {
      revealObserver.observe(el);
    }
  });

  const dockLinks = document.querySelectorAll(".dock-link");
  const chapterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.dataset.chapter;
          dockLinks.forEach((link) => {
            link.classList.toggle("is-active", link.dataset.dock === id);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -45% 0px" }
  );
  document.querySelectorAll("[data-chapter]").forEach((sec) => chapterObserver.observe(sec));

  /* ------------------------------------------------------------------------
     Polaroid Lightbox
     ------------------------------------------------------------------------ */
  const polaroids = Array.from(document.querySelectorAll("#polaroid-grid .polaroid-card"));
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCaption = document.getElementById("lb-caption");
  let activeIdx = 0;

  function openLightbox(idx) {
    if (!lightbox || !polaroids.length) return;
    activeIdx = (idx + polaroids.length) % polaroids.length;
    const card = polaroids[activeIdx];
    const img = card.querySelector("img");
    const title = card.querySelector("strong")?.textContent || "";
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCaption.textContent = title;
    lightbox.hidden = false;
  }

  function closeLightbox() {
    if (lightbox) lightbox.hidden = true;
  }

  polaroids.forEach((card, i) => {
    card.addEventListener("click", () => openLightbox(i));
  });

  document.getElementById("lb-close")?.addEventListener("click", closeLightbox);
  document.getElementById("lb-prev")?.addEventListener("click", () => openLightbox(activeIdx - 1));
  document.getElementById("lb-next")?.addEventListener("click", () => openLightbox(activeIdx + 1));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  window.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(activeIdx - 1);
    if (e.key === "ArrowRight") openLightbox(activeIdx + 1);
  });

  let touchStartX = 0;
  lightbox?.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );
  lightbox?.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 48) {
        openLightbox(dx < 0 ? activeIdx + 1 : activeIdx - 1);
      }
    },
    { passive: true }
  );

  /* ------------------------------------------------------------------------
     Blessings & Share Actions
     ------------------------------------------------------------------------ */
  let blessingCount = 0;
  const blessingBtn = document.getElementById("shower-blessings-btn");
  const blessingFeedback = document.getElementById("blessing-feedback");
  blessingBtn?.addEventListener("click", () => {
    blessingCount += 1;
    burstPetals(95);
    if (blessingFeedback) {
      blessingFeedback.textContent =
        blessingCount === 1
          ? "Thank you for showering your warm blessings on Chaitanya & Harshitha! 💛"
          : `You showered blessings ${blessingCount} times! 💛`;
    }
  });

  const waBtn = document.getElementById("whatsapp-share-btn");
  if (waBtn) {
    const shareUrl = window.location.protocol.startsWith("http")
      ? window.location.href.split("#")[0]
      : "https://wingrider18.github.io/tadalas-invitation/";
    const text = `✨ *Tadala's Marriage Invitation* ✨\n\nWith the blessings of our families, we invite you to celebrate the Wedding of *Chaitanya & Harshitha*!\n\n💛 *Wedding Muhurtham:* Thu, 10 Dec 2026 · 7:55 PM (Vijayawada)\n✨ *Reception:* Sun, 13 Dec 2026 · 7:00 PM (Visakhapatnam)\n\nOpen invitation:\n${shareUrl}`;
    waBtn.setAttribute("href", `https://wa.me/?text=${encodeURIComponent(text)}`);
  }

  async function copyLink() {
    const url = window.location.href.split("#")[0];
    try {
      await navigator.clipboard.writeText(url);
      showToast("Invitation link copied!");
    } catch {
      showToast("Copy the URL from your address bar");
    }
  }

  document.getElementById("copy-link-btn")?.addEventListener("click", copyLink);
  document.getElementById("header-share-btn")?.addEventListener("click", async () => {
    const url = window.location.href.split("#")[0];
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Tadala's Marriage Invitation — Chaitanya & Harshitha",
          text: "Join us to celebrate the Wedding (10 Dec 2026) & Reception (13 Dec 2026) of Chaitanya & Harshitha.",
          url,
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    copyLink();
  });
})();
