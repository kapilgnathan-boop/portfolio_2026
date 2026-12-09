// Quick project previews: showcase.html?project=<slug>
// Each project's content lives in assets/showcase/<slug>.js; this file only renders it.
(() => {
  const root = document.querySelector("#showcase");
  if (!root) return;

  const sources = {
    "hongs-kitchen": "assets/showcase/hongs-kitchen.js?v=showcase-6",
    "windows-ai-personalization": "assets/showcase/windows-ai-personalization.js?v=showcase-7",
    "microsoft-family": "assets/showcase/microsoft-family.js?v=showcase-5",
    "family-reporting": "assets/showcase/family-reporting.js?v=showcase-3",
    "dominos-address-fix": "assets/showcase/dominos-address-fix.js?v=showcase-2",
    "ai-cursor-creator": "assets/showcase/ai-cursor-creator.js?v=showcase-6",
  };

  // "Next project" follows the Work page order and wraps round to the first.
  const ORDER = [
    ["windows-ai-personalization", "Windows AI Personalization"],
    ["microsoft-family", "Microsoft Family"],
    ["ai-cursor-creator", "Cursor Configurator"],
    ["family-reporting", "Family Activity Reports"],
    ["hongs-kitchen", "Hong’s Kitchen — Dine-in & Takeaway"],
    ["dominos-address-fix", "Domino’s Address Fix"],
  ];

  // Placeholder greys: each tile gets its own shade so a change of slide is visible.
  const PLACEHOLDER_GREYS = ["#DADADA", "#C6C6C6", "#E6E6E6", "#BCBCBC", "#D0D0D0"];
  const IMAGE_DURATION = 5000;

  const slug = new URLSearchParams(window.location.search).get("project");
  const missing = document.querySelector("[data-showcase-missing]");
  const showMissing = () => {
    root.hidden = true;
    missing.hidden = false;
  };

  if (!slug || !sources[slug]) {
    showMissing();
    return;
  }

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  };

  const loadData = () =>
    new Promise((resolve, reject) => {
      const existing = window.portfolioShowcase && window.portfolioShowcase[slug];
      if (existing) return resolve(existing);
      const script = document.createElement("script");
      script.src = sources[slug];
      script.onload = () => {
        const data = window.portfolioShowcase && window.portfolioShowcase[slug];
        data ? resolve(data) : reject(new Error("No data"));
      };
      script.onerror = reject;
      document.head.append(script);
    });

  const render = (data) => {
    document.title = `${data.pageTitle || data.title} | Kapil Gopinathan`;

    // Hero
    const meta = root.querySelector("[data-sc-meta]");
    const metaItems = [
      { label: "YEAR:", value: data.year, gap: true },
      data.area ? { label: data.area.label, value: data.area.value } : null,
      { label: "CATEGORY:", value: data.category, gap: true },
    ].filter(Boolean);
    metaItems.forEach((item) => {
      const group = el("div", item.gap ? "" : "showcase-meta__tight");
      group.append(el("span", "section-label", item.label), el("span", "", item.value));
      meta.append(group);
    });
    const quick = data.quickLook || null;
    const titleNode = root.querySelector("[data-sc-title]");
    const introNode = root.querySelector("[data-sc-intro]");
    // Quick look: the project's real name is the headline (the tagline stays
    // on the case study), with a "Quick look" tag so the page reads as a summary.
    titleNode.textContent = quick ? data.pageTitle : data.title;
    introNode.textContent = data.intro;
    if (quick) {
      root.classList.add("is-quick-look");
      titleNode.before(el("p", "sc-quick-tag", `QUICK LOOK · ${quick.readTime || "1 MIN READ"}`));
    }

    // Facts
    const facts = root.querySelector("[data-sc-facts]");
    (data.facts || []).forEach((fact) => {
      const item = el("div", "sc-fact");
      item.append(el("dt", "sc-label", fact.label), el("dd", "sc-fact__text", fact.text));
      facts.append(item);
    });

    // At a glance (a quick look shows only the problem here; where it landed
    // follows the key decisions)
    root.querySelector("[data-sc-glance-title]").textContent = quick ? "The problem" : data.glanceTitle || "AT A GLANCE";
    const glance = root.querySelector("[data-sc-glance]");
    const glanceBlocks = quick
      ? [{ text: quick.problem }]
      : data.glance || [];
    if (quick) glance.classList.add("sc-glance--quick");
    glanceBlocks.forEach((block) => {
      const section = el("section", "sc-block");
      if (block.title) section.append(el("h3", "sc-block__title", block.title));
      if (block.text) section.append(el("p", "sc-block__text", block.text));
      if (block.bullets && block.bullets.length) {
        const list = el("ul", "sc-bullets");
        block.bullets.forEach((line) => list.append(el("li", "", line)));
        section.append(list);
      }
      glance.append(section);
    });

    // Key moves
    root.querySelector("[data-sc-moves-title]").textContent = quick ? quick.decisionsTitle || "Key decisions" : data.movesTitle || "KEY MOVES";
    const moves = root.querySelector("[data-sc-moves]");
    (data.moves || []).forEach((move, index) => {
      const item = el("li", "sc-move");
      const context = el("p", "sc-label sc-move__context");
      context.append(el("span", "sc-move__number", String(index + 1).padStart(2, "0")), document.createTextNode(move.context));
      item.append(context, el("h3", "sc-block__title", move.title), el("p", "sc-block__text", move.text));
      moves.append(item);
    });

    if (quick && quick.landed && quick.landed.length) {
      const landed = el("div", "sc-col sc-landed");
      landed.append(el("h2", "sc-section-title", quick.landedTitle || "Outcome"));
      const list = el("ul", "sc-bullets");
      quick.landed.forEach((line) => list.append(el("li", "", line)));
      landed.append(list);
      moves.closest(".sc-col").after(landed);
    }

    // Full case study, or the on-request panel
    const cta = root.querySelector("[data-sc-cta]");
    const access = root.querySelector("[data-sc-access]");
    // Case studies still being written show neither the button nor the on-request panel.
    const caseStudySlug = data.fullCaseStudy
      ? new URL(data.fullCaseStudy.href, window.location.href).searchParams.get("preview")
      : null;
    const isPublished = window.portfolioCaseStudyPublished ?? (() => true);
    if (caseStudySlug && !isPublished(caseStudySlug)) {
      // Not published yet: a quick look says so, instead of a link.
      if (quick) {
        introNode.after(el("p", "sc-summary-note", "Full case study coming soon."));
        root.querySelector(".sc-actions").classList.add("sc-actions--next-only");
      }
    } else if (data.fullCaseStudy) {
      cta.href = data.fullCaseStudy.href;
      cta.textContent = `${data.fullCaseStudy.label || "READ THE FULL CASE STUDY"} `;
      cta.append(el("span", "sc-cta__arrow", "↗"));
      cta.lastChild.setAttribute("aria-hidden", "true");
      cta.hidden = false;
      if (quick) addQuickLookLinks(quick, data.fullCaseStudy.href, cta);
    } else {
      access.hidden = false;
    }

    const next = root.querySelector("[data-sc-next-project]");
    const here = ORDER.findIndex(([id]) => id === slug);
    if (next && here !== -1 && ORDER.length > 1) {
      const [nextSlug, nextTitle] = ORDER[(here + 1) % ORDER.length];
      next.href = `showcase.html?project=${encodeURIComponent(nextSlug)}`;
      next.setAttribute("aria-label", `Next project: ${nextTitle}`);
      next.append(el("span", "sc-next__label", "NEXT PROJECT"), document.createTextNode(` ${nextTitle.toUpperCase()} `));
      next.append(el("span", "sc-cta__arrow sc-next__arrow", "→"));
      next.lastChild.setAttribute("aria-hidden", "true");
      next.hidden = false;
    }

    setupGallery(data.gallery || []);
    root.hidden = false;
  };

  // Quick look: a note under the intro that this is a summary, a list of
  // what the full case study covers, and on phones a bar fixed to the bottom
  // of the screen, all leading to the full case study.
  const addQuickLookLinks = (quick, href, cta) => {
    const caseRead = quick.caseStudyReadTime ? ` (${quick.caseStudyReadTime})` : "";

    const note = el("p", "sc-summary-note");
    const noteLink = el("a", "sc-summary-note__link", `Read the full case study${caseRead}`);
    noteLink.href = href;
    noteLink.append(el("span", "sc-cta__arrow", " →"));
    noteLink.lastChild.setAttribute("aria-hidden", "true");
    note.append(noteLink);
    root.querySelector("[data-sc-intro]").after(note);

    if (quick.inCaseStudy && quick.inCaseStudy.length) {
      const teaser = el("section", "sc-teaser");
      teaser.setAttribute("aria-labelledby", "sc-teaser-title");
      const heading = el("h2", "sc-section-title", "In the full case study");
      heading.id = "sc-teaser-title";
      const list = el("ul", "sc-teaser__list");
      quick.inCaseStudy.forEach((line) => list.append(el("li", "", line)));
      teaser.append(heading, list);
      // The case study button belongs to this list, so it moves inside it;
      // Next project is then left alone in the row below, on the right.
      const actions = root.querySelector(".sc-actions");
      teaser.append(cta);
      actions.classList.add("sc-actions--next-only");
      actions.before(teaser);
    }
    if (quick.caseStudyReadTime) cta.firstChild.textContent = `READ THE FULL CASE STUDY · ${quick.caseStudyReadTime} `;

    const bar = el("a", "sc-case-bar");
    bar.href = href;
    bar.append(el("span", "", "Read the full case study"), el("span", "sc-case-bar__arrow", "→"));
    bar.lastChild.setAttribute("aria-hidden", "true");
    bar.hidden = true;
    document.body.append(bar);
    // The bar shows once the note under the intro has scrolled away, and
    // steps aside while the case study button itself is on screen.
    if ("IntersectionObserver" in window) {
      let noteGone = false;
      let ctaShown = false;
      const sync = () => { bar.hidden = !noteGone || ctaShown; };
      new IntersectionObserver(([entry]) => {
        noteGone = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        sync();
      }).observe(note);
      new IntersectionObserver(([entry]) => {
        ctaShown = entry.isIntersecting;
        sync();
      }).observe(cta);
    }
  };

  const setupGallery = (items) => {
    const gallery = root.querySelector("[data-sc-gallery]");
    const stage = gallery.querySelector("[data-sc-stage]");
    const thumbs = gallery.querySelector("[data-sc-thumbs]");
    const bar = gallery.querySelector("[data-sc-bar]");
    const toggle = gallery.querySelector("[data-sc-toggle]");
    const soundButton = gallery.querySelector("[data-sc-sound]");
    // Videos start muted (browsers block autoplay with sound). Once the visitor
    // turns sound on it stays on for the visit; items with audio: true get the button.
    let soundOn = false;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!items.length) {
      gallery.hidden = true;
      return;
    }

    const kindLabel = (item) => (item.type === "video" ? "Video" : "Image");

    // Stage slides: one per item, only the current one is shown.
    const slides = items.map((item, index) => {
      const slide = el("figure", "sc-slide");
      slide.setAttribute("role", "group");
      slide.setAttribute("aria-roledescription", "slide");
      slide.setAttribute("aria-label", `${index + 1} of ${items.length}`);
      slide.hidden = true;

      if (item.src && item.fit === "contain") slide.classList.add("sc-slide--contain");
      if (item.src && item.background) slide.style.background = item.background;

      if (item.src && item.type === "video") {
        const video = document.createElement("video");
        video.src = item.src;
        if (item.poster) video.poster = item.poster;
        video.muted = !soundOn;
        video.playsInline = true;
        video.preload = "metadata";
        if (item.alt) video.setAttribute("aria-label", item.alt);
        slide.append(video);
      } else if (item.src) {
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.alt || "";
        img.decoding = "async";
        slide.append(img);
      } else {
        slide.classList.add("sc-slide--placeholder");
        slide.style.setProperty("--sc-grey", PLACEHOLDER_GREYS[index % PLACEHOLDER_GREYS.length]);
        const tag = el("span", "sc-placeholder__tag");
        if (item.type === "video") tag.append(el("span", "sc-placeholder__play"));
        tag.append(document.createTextNode(`${kindLabel(item)} ${index + 1} placeholder`));
        slide.append(tag);
        if (item.label) slide.append(el("figcaption", "sc-placeholder__label", item.label));
      }

      stage.append(slide);
      return slide;
    });

    const thumbButtons = items.map((item, index) => {
      const button = el("button", "sc-thumb");
      button.type = "button";
      button.setAttribute("aria-label", `Show ${kindLabel(item).toLowerCase()} ${index + 1}${item.label ? `: ${item.label}` : ""}`);
      if (item.src) {
        const src = item.type === "video" ? item.poster : item.src;
        if (src) button.style.backgroundImage = `url("${src}")`;
      } else {
        button.classList.add("sc-thumb--placeholder");
        button.style.setProperty("--sc-grey", PLACEHOLDER_GREYS[index % PLACEHOLDER_GREYS.length]);
        button.append(el("span", "sc-thumb__number", String(index + 1)));
      }
      if (item.type === "video") button.append(el("span", "sc-thumb__video"));
      button.addEventListener("click", () => go(index, true));
      thumbs.append(button);
      return button;
    });

    let current = -1;
    let playing = !reduceMotion.matches;
    let held = false; // hover / focus inside the gallery
    let visible = true;
    let elapsed = 0;
    let last = 0;
    let frame = 0;

    const activeVideo = () => slides[current] && slides[current].querySelector("video");
    // Videos keep playing under the pointer; hover and focus only hold the move to the next slide.
    const onScreen = () => playing && visible && !document.hidden;
    const running = () => onScreen() && !held;

    const setBar = (fraction) => {
      bar.style.transform = `scaleX(${Math.max(0, Math.min(1, fraction))})`;
    };

    const syncToggle = () => {
      toggle.setAttribute("aria-label", playing ? "Pause autoplay" : "Play autoplay");
      toggle.classList.toggle("is-paused", !playing);
    };

    const syncSound = () => {
      const item = items[current];
      const video = activeVideo();
      soundButton.hidden = !(item && item.audio && video);
      soundButton.classList.toggle("is-sound-on", soundOn);
      soundButton.setAttribute("aria-pressed", soundOn ? "true" : "false");
      soundButton.setAttribute("aria-label", soundOn ? "Turn sound off" : "Turn sound on");
      slides.forEach((slide) => {
        const v = slide.querySelector("video");
        if (v) v.muted = !soundOn;
      });
    };

    const syncVideo = () => {
      const video = activeVideo();
      if (!video) return;
      if (onScreen()) video.play().catch(() => {});
      else video.pause();
    };

    const go = (index, fromUser) => {
      const next = (index + items.length) % items.length;
      slides.forEach((slide, i) => {
        const on = i === next;
        slide.hidden = !on;
        const video = slide.querySelector("video");
        if (video && !on) {
          video.pause();
          video.currentTime = 0;
        }
      });
      thumbButtons.forEach((button, i) => {
        const on = i === next;
        button.classList.toggle("is-current", on);
        button.setAttribute("aria-current", on ? "true" : "false");
      });
      current = next;
      elapsed = 0;
      last = performance.now();
      if (!playing) setBar((current + 1) / items.length);
      else setBar(0);
      syncSound();
      syncVideo();
      if (fromUser) stage.setAttribute("aria-live", "polite");
    };

    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      if (!playing) return;
      const dt = now - last;
      last = now;
      const video = activeVideo();
      if (video && video.duration && Number.isFinite(video.duration)) {
        // A video plays to the end before the gallery moves on.
        setBar(video.currentTime / video.duration);
        if (video.ended && running()) go(current + 1);
        return;
      }
      if (!running()) return;
      elapsed += dt;
      setBar(elapsed / IMAGE_DURATION);
      if (elapsed >= IMAGE_DURATION) go(current + 1);
    };

    gallery.querySelector("[data-sc-prev]").addEventListener("click", () => go(current - 1, true));
    gallery.querySelector("[data-sc-next]").addEventListener("click", () => go(current + 1, true));
    toggle.addEventListener("click", () => {
      playing = !playing;
      last = performance.now();
      if (!playing) setBar((current + 1) / items.length);
      else {
        elapsed = 0;
        setBar(0);
      }
      stage.setAttribute("aria-live", playing ? "off" : "polite");
      syncToggle();
      syncVideo();
    });

    soundButton.addEventListener("click", () => {
      soundOn = !soundOn;
      syncSound();
      syncVideo();
    });

    const hold = (value) => {
      held = value;
      last = performance.now();
      syncVideo();
    };
    gallery.addEventListener("pointerenter", () => hold(true));
    gallery.addEventListener("pointerleave", () => hold(gallery.contains(document.activeElement)));
    gallery.addEventListener("focusin", () => hold(true));
    gallery.addEventListener("focusout", (event) => {
      if (!gallery.contains(event.relatedTarget)) hold(gallery.matches(":hover"));
    });
    document.addEventListener("visibilitychange", () => {
      last = performance.now();
      syncVideo();
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        last = performance.now();
        syncVideo();
      }).observe(gallery);
    }
    gallery.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") go(current - 1, true);
      else if (event.key === "ArrowRight") go(current + 1, true);
      else return;
      event.preventDefault();
    });

    // Touch screens have no hover, so the in-window controls behave like a
    // video player: they fade 2s after playback starts, a tap on the window
    // brings them back for 3s, and they stay while the slideshow is paused.
    const win = gallery.querySelector(".sc-window");
    const touch = window.matchMedia("(hover: none)");
    let uiTimer = 0;
    const showUi = (delay) => {
      clearTimeout(uiTimer);
      win.classList.remove("is-ui-hidden");
      if (!touch.matches || !playing) return;
      uiTimer = setTimeout(() => {
        // A tapped button keeps focus, so only keyboard focus holds them up.
        if (playing && !win.querySelector(":focus-visible")) win.classList.add("is-ui-hidden");
      }, delay);
    };
    // While hidden the controls ignore taps (CSS), so the first tap only
    // reveals them; taps while they show keep them up for another 3s.
    win.addEventListener("click", () => showUi(3000));
    win.addEventListener("focusin", () => showUi(3000));
    toggle.addEventListener("click", () => showUi(3000));
    touch.addEventListener("change", () => showUi(2000));

    stage.setAttribute("aria-live", playing ? "off" : "polite");
    syncToggle();
    go(0);
    showUi(2000);
    frame = requestAnimationFrame(tick);
  };

  loadData().then(render).catch(showMissing);
})();
