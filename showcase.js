// Quick project previews: showcase.html?project=<slug>
// Each project's content lives in assets/showcase/<slug>.js; this file only renders it.
(() => {
  const root = document.querySelector("#showcase");
  if (!root) return;

  const sources = {
    "hongs-kitchen": "assets/showcase/hongs-kitchen.js?v=showcase-10",
    "windows-ai-personalization": "assets/showcase/windows-ai-personalization.js?v=showcase-13",
    "microsoft-family": "assets/showcase/microsoft-family.js?v=showcase-9",
    "family-reporting": "assets/showcase/family-reporting.js?v=showcase-7",
    "dominos-address-fix": "assets/showcase/dominos-address-fix.js?v=showcase-6",
    "ai-cursor-creator": "assets/showcase/ai-cursor-creator.js?v=showcase-11",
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
      const detail = el("dd", "sc-fact__text");
      if (fact.title) detail.append(el("strong", "sc-fact__title", fact.title), el("span", "sc-fact__detail", fact.text));
      else detail.textContent = fact.text;
      item.append(el("dt", "sc-label", fact.label), detail);
      facts.append(item);
    });

    // Quick look: one Project glance card (why it mattered, approach, outcome
    // with the stills deck, reflection) in place of the separate columns.
    // Other previews keep the at-a-glance and key-moves columns.
    let card = null;
    if (quick) {
      card = buildGlanceCard(data, quick);
      const body = root.querySelector(".sc-body");
      body.querySelectorAll(":scope > .sc-col").forEach((col) => col.remove());
      body.classList.add("sc-body--card");
      body.prepend(card);
      card.querySelector("[data-sc-deck-slot]").replaceWith(root.querySelector("[data-sc-gallery]"));
      root.querySelector(".sc-actions").classList.add("sc-actions--next-only");
    } else {
      // At a glance
      root.querySelector("[data-sc-glance-title]").textContent = data.glanceTitle || "AT A GLANCE";
      const glance = root.querySelector("[data-sc-glance]");
      const glanceBlocks = data.glance || [];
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
      root.querySelector("[data-sc-moves-title]").textContent = data.movesTitle || "KEY MOVES";
      const moves = root.querySelector("[data-sc-moves]");
      (data.moves || []).forEach((move, index) => {
        const item = el("li", "sc-move");
        const context = el("p", "sc-label sc-move__context");
        context.append(el("span", "sc-move__number", String(index + 1).padStart(2, "0")), document.createTextNode(move.context));
        item.append(context, el("h3", "sc-block__title", move.title), el("p", "sc-block__text", move.text));
        moves.append(item);
      });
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
      if (card) card.append(cta);
    } else {
      access.hidden = false;
    }

    // Interactive prototype, when a project has one (password protected on its own page).
    if (data.prototype?.href) {
      const tryIt = el("a", "sc-cta sc-cta--prototype", `${data.prototype.label || "TRY THE PROTOTYPE"} `);
      tryIt.href = data.prototype.href;
      tryIt.append(el("span", "sc-cta__arrow", "↗"));
      tryIt.lastChild.setAttribute("aria-hidden", "true");
      root.querySelector(".sc-actions").prepend(tryIt);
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

    // Films get their own window under the headline; the deck keeps the stills.
    const media = data.gallery || [];
    const isFilm = (item) => item.type === "video" && item.src;
    // The film sits right under the headline, before the intro copy.
    let filmAnchor = titleNode;
    media.filter(isFilm).forEach((item) => {
      const film = createFilm(item);
      filmAnchor.after(film);
      filmAnchor = film;
    });
    setupGallery(media.filter((item) => !isFilm(item)));
    root.hidden = false;
    if (quick) addScrollCue();
  };

  // Project glance card: title, summary and role tags, platform and year on
  // the right, partners, then four numbered sections. The outcome section
  // holds a slot that the stills deck moves into.
  const buildGlanceCard = (data, quick) => {
    const info = quick.card || {};
    const card = el("section", "sc-glance-card");
    card.setAttribute("aria-labelledby", "sc-glance-card-title");

    const tagList = (items, label) => {
      const list = el("ul", "sc-glance-card__tags");
      list.setAttribute("aria-label", label);
      items.forEach((item) => list.append(el("li", "", item)));
      return list;
    };

    const top = el("div", "sc-glance-card__top");
    const intro = el("div", "sc-glance-card__intro");
    const title = el("h2", "sc-glance-card__title", "Project glance");
    title.id = "sc-glance-card-title";
    intro.append(title);
    if (info.summary) intro.append(el("p", "sc-glance-card__summary", info.summary));
    if (info.tags && info.tags.length) intro.append(tagList(info.tags, "My role"));
    top.append(intro);
    if (info.meta && info.meta.length) {
      const meta = el("dl", "sc-glance-card__meta");
      info.meta.forEach((item) => {
        const group = el("div");
        group.append(el("dt", "", item.label), el("dd", "", item.value));
        meta.append(group);
      });
      top.append(meta);
    }
    card.append(top);

    if (info.partners && info.partners.length) {
      const label = info.partnersLabel || "Partners collaborated";
      card.append(el("p", "sc-glance-card__label", label), tagList(info.partners, label));
    }

    const bullets = (lines) => {
      const list = el("ul", "sc-bullets");
      lines.forEach((line) => list.append(el("li", "", line)));
      return list;
    };
    const sections = [
      { title: "Why it mattered", content: quick.problem ? [el("p", "sc-block__text", quick.problem)] : [] },
      { title: "Approach and direction", content: (data.moves || []).length ? [bullets(data.moves.map((move) => move.title))] : [] },
      {
        title: quick.landedTitle || "Outcome",
        content: [el("div", "", null), ...((quick.landed || []).length ? [bullets(quick.landed)] : [])],
        deck: true,
      },
      { title: "Reflection", content: (info.reflection || []).length ? [bullets(info.reflection)] : [] },
    ].filter((section) => section.deck || section.content.length);

    sections.forEach((section, index) => {
      const block = el("section", "sc-glance-card__block");
      const heading = el("h3", "sc-glance-card__heading");
      const dot = el("span", "sc-glance-card__dot", "·");
      dot.setAttribute("aria-hidden", "true");
      heading.append(el("span", "", String(index + 1).padStart(2, "0")), dot, document.createTextNode(section.title));
      block.append(heading, ...section.content);
      if (section.deck) block.querySelector("div").setAttribute("data-sc-deck-slot", "");
      card.append(block);
    });
    return card;
  };

  // A film window: plays muted while on screen and loops; pause, progress and
  // (for films with audio) sound sit on a strip along the bottom, like the deck.
  const createFilm = (item) => {
    const section = el("section", "sc-film");
    section.setAttribute("aria-label", item.label || "Project film");
    const frame = el("div", "sc-film__frame");
    const win = el("div", "sc-window sc-film__window");
    if (item.background) win.style.background = item.background;

    const video = document.createElement("video");
    video.src = item.src;
    if (item.poster) video.poster = item.poster;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "metadata";
    if (item.fit === "contain") video.classList.add("sc-film__video--contain");
    video.className += " sc-film__video";
    if (item.alt) video.setAttribute("aria-label", item.alt);

    const bar = el("div", "sc-window__bar");
    const toggle = el("button", "sc-round sc-window__button");
    toggle.type = "button";
    toggle.innerHTML = '<svg class="sc-icon-pause" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5v10M13 5v10" /></svg><svg class="sc-icon-play" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4.5v11l9-5.5z" /></svg>';
    const progress = el("div", "sc-progress");
    progress.setAttribute("aria-hidden", "true");
    const fill = el("span");
    progress.append(fill);
    bar.append(toggle, progress);

    let sound = null;
    if (item.audio) {
      sound = el("button", "sc-round sc-sound sc-window__button");
      sound.type = "button";
      sound.innerHTML = '<svg class="sc-icon-muted" viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 8v4h3l4 3.5v-11l-4 3.5zM13.5 8l4 4M17.5 8l-4 4" /></svg><svg class="sc-icon-sound" viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 8v4h3l4 3.5v-11l-4 3.5zM13.5 7.5a3.5 3.5 0 0 1 0 5M15.5 5.5a6.5 6.5 0 0 1 0 9" /></svg>';
      bar.append(sound);
    }

    win.append(video, bar);
    frame.append(win);
    section.append(frame);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let wanted = !reduceMotion; // the visitor's play/pause choice
    let visible = false;

    const sync = () => {
      if (wanted && visible && !document.hidden) video.play().catch(() => {});
      else video.pause();
      toggle.classList.toggle("is-paused", !wanted);
      toggle.setAttribute("aria-label", wanted ? "Pause film" : "Play film");
      if (sound) {
        sound.classList.toggle("is-sound-on", !video.muted);
        sound.setAttribute("aria-pressed", video.muted ? "false" : "true");
        sound.setAttribute("aria-label", video.muted ? "Turn sound on" : "Turn sound off");
      }
    };

    // Touch screens: like the deck, the strip fades 2s into playback and a tap
    // on the film brings it back for 3s. With a mouse, a click plays or pauses.
    const touch = window.matchMedia("(hover: none)");
    let uiTimer = 0;
    const showUi = (delay) => {
      clearTimeout(uiTimer);
      win.classList.remove("is-ui-hidden");
      if (!touch.matches || !wanted) return;
      uiTimer = setTimeout(() => { if (wanted) win.classList.add("is-ui-hidden"); }, delay);
    };
    toggle.addEventListener("click", () => { wanted = !wanted; sync(); showUi(3000); });
    video.addEventListener("click", () => {
      if (touch.matches) { showUi(3000); return; }
      wanted = !wanted;
      sync();
    });
    showUi(2000);
    if (sound) sound.addEventListener("click", () => { video.muted = !video.muted; sync(); });
    document.addEventListener("visibilitychange", sync);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      }, { threshold: 0.4 }).observe(win);
    } else {
      visible = true;
    }

    const tick = () => {
      if (video.duration && Number.isFinite(video.duration)) {
        fill.style.transform = `scaleX(${video.currentTime / video.duration})`;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    sync();
    return section;
  };

  // Quick look: a link to the full case study under the intro, and on phones
  // a bar fixed to the bottom of the screen that leads to it too.
  const addQuickLookLinks = (quick, href, cta) => {
    const caseRead = quick.caseStudyReadTime ? ` (${quick.caseStudyReadTime})` : "";

    const note = el("p", "sc-summary-note");
    const noteLink = el("a", "sc-summary-note__link", `Read the full case study${caseRead}`);
    noteLink.href = href;
    noteLink.append(el("span", "sc-cta__arrow", " →"));
    noteLink.lastChild.setAttribute("aria-hidden", "true");
    note.append(noteLink);
    root.querySelector("[data-sc-intro]").after(note);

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

  // Scroll cue: a mouse outline with a wheel dot drifting down, under the
  // hero, so it's clear the page goes on. A click goes to the overview; it
  // fades away once the visitor has scrolled past it.
  const addScrollCue = () => {
    const target = root.querySelector(".sc-overview");
    const cue = el("a", "sc-scroll-cue");
    cue.href = "#";
    cue.setAttribute("aria-label", "Scroll to the project overview");
    cue.innerHTML = '<span class="sc-scroll-cue__mouse" aria-hidden="true"><span class="sc-scroll-cue__wheel"></span></span>';
    cue.addEventListener("click", (event) => {
      event.preventDefault();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    });
    root.querySelector(".project-detail-hero").append(cue);
    // Gone once it has risen into the top third of the screen.
    const sync = () => cue.classList.toggle("is-gone", cue.getBoundingClientRect().top < window.innerHeight * 0.33);
    window.addEventListener("scroll", sync, { passive: true });
    sync();
  };

  const setupGallery = (items) => {
    const gallery = root.querySelector("[data-sc-gallery]");
    const stage = gallery.querySelector("[data-sc-stage]");
    const dashRow = gallery.querySelector("[data-sc-dashes]");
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
      // A side card brings itself to the front when clicked.
      slide.addEventListener("click", () => {
        if (index !== current) go(index, true);
      });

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

    // One dash per item, like the case-study slideshow: earlier ones full,
    // the current one filling, later ones empty. Each dash jumps to its item.
    const dashes = items.map((item, index) => {
      const button = el("button", "sc-dash");
      button.type = "button";
      button.setAttribute("aria-label", `Show ${kindLabel(item).toLowerCase()} ${index + 1}${item.label ? `: ${item.label}` : ""}`);
      const fill = el("span", "sc-dash__fill");
      button.append(fill);
      button.addEventListener("click", () => go(index, true));
      dashRow.append(button);
      return { button, fill };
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
      const dash = dashes[current];
      if (dash) dash.fill.style.transform = `scaleX(${Math.max(0, Math.min(1, fraction))})`;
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
      const count = items.length;
      slides.forEach((slide, i) => {
        const on = i === next;
        // Deck position: 0 is the front card, ±1 the side cards, ±2 wait behind them.
        let offset = (i - next + count) % count;
        if (offset > count / 2) offset -= count;
        slide.dataset.offset = Math.abs(offset) <= 2 ? String(offset) : "far";
        slide.classList.toggle("is-front", on);
        slide.setAttribute("aria-hidden", on ? "false" : "true");
        const video = slide.querySelector("video");
        if (video && !on) {
          video.pause();
          video.currentTime = 0;
        }
      });
      dashes.forEach(({ button, fill }, i) => {
        const on = i === next;
        button.classList.toggle("is-current", on);
        button.setAttribute("aria-current", on ? "true" : "false");
        fill.style.transform = `scaleX(${i < next ? 1 : 0})`;
      });
      current = next;
      elapsed = 0;
      last = performance.now();
      setBar(playing ? 0 : 1);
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
      if (!playing) setBar(1);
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
    // Swipe the deck on touch screens.
    let swipeStart = null;
    stage.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse") return;
      swipeStart = { x: event.clientX, y: event.clientY };
    });
    stage.addEventListener("pointerup", (event) => {
      if (!swipeStart) return;
      const dx = event.clientX - swipeStart.x;
      const dy = event.clientY - swipeStart.y;
      swipeStart = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(current + (dx < 0 ? 1 : -1), true);
    });
    stage.addEventListener("pointercancel", () => { swipeStart = null; });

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
