const hero = document.querySelector(".hero");
const heroCharacter = document.querySelector(".hero-character");
const heroCopy = document.querySelector(".hero-copy");
const cursorModeBubble = document.querySelector(".cursor-mode-bubble");
const supportsMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const reducedMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
// All projects are cleared for public, so the full project set shows on every domain
// (localhost, GitHub Pages and any custom domain).
const isLocalDraftEnvironment = true;
// True only on a developer machine: internal asset ids stay off the live site.
const isLocalMachine = window.location.protocol === "file:" ||
  ["localhost", "127.0.0.1", "::1"].includes(window.location.hostname);

class AiseeHeroBackground {
  constructor(canvas, source, character) {
    this.canvas = canvas;
    this.character = character;
    this.context = canvas.getContext("2d");
    this.options = {
      characters: " ░▒▓█",
      fontSize: 15,
      contrast: 3,
      color: "#111827",
      radius: 110,
      force: 45,
      spring: 0.12,
      damping: 0.82,
      idle: 0.5,
      ripple: 21,
      maxDPR: 2,
      maxCells: 18000,
    };
    this.motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.image = new Image();
    this.cells = [];
    this.waves = [];
    this.pointer = null;
    this.parallaxX = 0;
    this.active = false;
    this.frame = 0;
    this.image.onload = () => {
      this.resize();
      this.start();
    };
    this.image.onerror = () => console.error(`Unable to load ASCII artwork: ${source}`);
    this.image.src = source;

    window.addEventListener("resize", () => this.resize());
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        window.cancelAnimationFrame(this.frame);
        this.frame = 0;
      } else {
        this.start();
      }
    });
    this.motionPreference.addEventListener("change", () => {
      if (this.motionPreference.matches) {
        window.cancelAnimationFrame(this.frame);
        this.frame = 0;
        this.draw(performance.now(), 0);
      } else {
        this.start();
      }
    });
    canvas.addEventListener("pointermove", (event) => {
      if (!this.active || this.motionPreference.matches) return;
      const bounds = canvas.getBoundingClientRect();
      this.pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    }, { passive: true });
    canvas.addEventListener("pointerleave", () => {
      this.pointer = null;
    });
    canvas.addEventListener("pointerdown", (event) => {
      this.triggerRipple(event.clientX, event.clientY);
    }, { passive: true });
  }

  setActive(active) {
    this.active = active;
    if (!active) {
      window.cancelAnimationFrame(this.frame);
      this.frame = 0;
      this.pointer = null;
      this.waves = [];
      this.setParallax(0);
      return;
    }

    this.resize();
    this.start();
  }

  triggerRipple(clientX, clientY) {
    if (!this.active || this.motionPreference.matches) return;
    const bounds = this.canvas.getBoundingClientRect();
    this.waves.push({ x: clientX - bounds.left, y: clientY - bounds.top, time: performance.now() });
    if (this.waves.length > 5) this.waves.shift();
  }

  // A ripple from the centre of the MOVE IT word (it is drawn level with the
  // character's middle).
  rippleFromWord() {
    const canvasBounds = this.canvas.getBoundingClientRect();
    const characterBounds = this.character.getBoundingClientRect();
    this.triggerRipple(canvasBounds.left + canvasBounds.width / 2, characterBounds.top + characterBounds.height / 2);
  }

  setParallax(offsetX) {
    this.parallaxX = offsetX;
  }

  resize() {
    if (!this.active || !this.image.naturalWidth) return;

    const bounds = this.canvas.getBoundingClientRect();
    this.width = bounds.width;
    this.height = bounds.height;
    if (!this.width || !this.height) return;

    const ratio = Math.min(window.devicePixelRatio || 1, this.options.maxDPR);
    this.canvas.width = Math.round(this.width * ratio);
    this.canvas.height = Math.round(this.height * ratio);
    this.context.setTransform(ratio, 0, 0, ratio, 0, 0);

    const scale = Math.min(this.width / 1920, this.height / 1080);
    const artWidth = 1920 * scale;
    const artHeight = 1080 * scale;
    this.artTop = (this.height - artHeight) / 2;
    this.artHeight = artHeight;
    const fontSize = Math.max(
      5,
      this.options.fontSize * scale,
      Math.sqrt((artWidth * artHeight) / (this.options.maxCells * 0.61)),
    );
    const columns = Math.max(1, Math.floor(artWidth / (fontSize * 0.61)));
    const rows = Math.max(1, Math.floor(artHeight / fontSize));
    const cellWidth = artWidth / columns;
    const cellHeight = artHeight / rows;
    const sample = document.createElement("canvas");
    sample.width = columns;
    sample.height = rows;
    const sampleContext = sample.getContext("2d", { willReadFrequently: true });
    sampleContext.drawImage(this.image, 0, 0, columns, rows);
    const pixels = sampleContext.getImageData(0, 0, columns, rows).data;
    const characters = this.options.characters;

    this.cells = [];
    this.fontSize = fontSize;
    this.context.font = `${fontSize}px monospace`;
    this.context.textAlign = "center";
    this.context.textBaseline = "middle";
    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < columns; x += 1) {
        const pixel = (y * columns + x) * 4;
        const luminance = (0.2126 * pixels[pixel] + 0.7152 * pixels[pixel + 1] + 0.0722 * pixels[pixel + 2]) / 255;
        const value = Math.max(0, Math.min(1, (1 - luminance - 0.5) * this.options.contrast + 0.5));
        const character = characters[Math.round(value * (characters.length - 1))];
        if (character !== " ") {
          this.cells.push({
            x: (this.width - artWidth) / 2 + (x + 0.5) * cellWidth,
            y: this.artTop + (y + 0.5) * cellHeight,
            offsetX: 0,
            offsetY: 0,
            velocityX: 0,
            velocityY: 0,
            character,
            phase: x * 0.15 + y * 0.12,
          });
        }
      }
    }
    this.draw(performance.now(), 0);
  }

  start() {
    if (!this.active || !this.image.naturalWidth || this.frame || document.hidden) return;
    if (this.motionPreference.matches) {
      this.draw(performance.now(), 0);
      return;
    }

    let previousTime = performance.now();
    const tick = (time) => {
      this.frame = 0;
      this.draw(time, Math.min(2, (time - previousTime) / 16.667));
      previousTime = time;
      if (this.active && !document.hidden && !this.motionPreference.matches) {
        this.frame = window.requestAnimationFrame(tick);
      }
    };
    this.frame = window.requestAnimationFrame(tick);
  }

  draw(time, delta = 1) {
    if (!this.width || !this.height) return;

    const { context, options } = this;
    const reducedMotion = this.motionPreference.matches;
    const canvasBounds = this.canvas.getBoundingClientRect();
    const characterBounds = this.character.getBoundingClientRect();
    const characterCenterY = characterBounds.top + characterBounds.height / 2 - canvasBounds.top;
    // The word itself sits below the source image's midpoint.
    const artworkTextCenterY = this.artTop + this.artHeight * 0.564;
    const verticalAlignment = characterCenterY - artworkTextCenterY;
    context.clearRect(0, 0, this.width, this.height);
    context.fillStyle = options.color;
    this.waves = this.waves.filter((wave) => time - wave.time < 1800);
    this.cells.forEach((cell) => {
      const baseX = cell.x + this.parallaxX;
      const baseY = cell.y + verticalAlignment;
      let targetX = 0;
      let targetY = 0;
      if (!reducedMotion) {
        targetX = Math.sin(time * 0.0014 + cell.phase) * options.idle;
        targetY = Math.cos(time * 0.001 + cell.phase) * options.idle;
        if (this.pointer) {
          const x = baseX + cell.offsetX - this.pointer.x;
          const y = baseY + cell.offsetY - this.pointer.y;
          const distance = Math.hypot(x, y);
          if (distance < options.radius) {
            const force = (1 - distance / options.radius) ** 2 * options.force;
            targetX += (x / (distance || 1)) * force;
            targetY += (y / (distance || 1)) * force;
          }
        }
        this.waves.forEach((wave) => {
          const x = baseX + cell.offsetX - wave.x;
          const y = baseY + cell.offsetY - wave.y;
          const distance = Math.hypot(x, y);
          const age = time - wave.time;
          const waveOffset = distance - age * 0.42;
          if (Math.abs(waveOffset) < 65) {
            const force = Math.sin((waveOffset / 65) * Math.PI) * Math.exp(-age / 650) * options.ripple;
            targetX += (x / (distance || 1)) * force;
            targetY += (y / (distance || 1)) * force;
          }
        });
        const damping = options.damping ** delta;
        cell.velocityX = (cell.velocityX + (targetX - cell.offsetX) * options.spring * delta) * damping;
        cell.velocityY = (cell.velocityY + (targetY - cell.offsetY) * options.spring * delta) * damping;
        cell.offsetX += cell.velocityX * delta;
        cell.offsetY += cell.velocityY * delta;
      } else {
        cell.offsetX = 0;
        cell.offsetY = 0;
        cell.velocityX = 0;
        cell.velocityY = 0;
      }
      context.fillText(
        cell.character,
        baseX + cell.offsetX,
        baseY + cell.offsetY,
      );
    });
  }
}

const aiseeHeroCanvas = hero?.querySelector(".hero-aisee");
const aiseeHeroBackground = aiseeHeroCanvas
  ? new AiseeHeroBackground(aiseeHeroCanvas, "assets/aisee/move-it-source.png", heroCharacter)
  : null;
aiseeHeroBackground?.setActive(document.documentElement.dataset.mode === "neutral");

const brandSession = document.querySelector(".brand-session");
const brandImage = document.querySelector(".brand-session__image");

if (hero && brandSession) {
  const alignBrandSession = () => {
    if (window.innerWidth <= 760) {
      brandSession.style.removeProperty("bottom");
      return;
    }

    const heroRect = hero.getBoundingClientRect();
    const socialRect = document.querySelector(".social-links")?.getBoundingClientRect();
    if (!socialRect) return;

    brandSession.style.bottom = `${Math.max(0, heroRect.bottom - socialRect.bottom)}px`;
  };

  window.addEventListener("resize", alignBrandSession);
  window.requestAnimationFrame(alignBrandSession);
}

if (brandSession && brandImage) {
  const brandSets = [1, 2, 3, 4];
  let brandSetIndex = 0;
  let brandMode = "bw";

  const brandSetPath = (index, mode) => {
    const setNumber = String(brandSets[index]).padStart(2, "0");
    return `assets/brandsets/${mode}/brandset_${mode}_${setNumber}.png`;
  };

  brandSets.forEach((setNumber) => {
    ["bw", "clr"].forEach((mode) => {
      const setName = String(setNumber).padStart(2, "0");
      const preload = new Image();
      preload.src = `assets/brandsets/${mode}/brandset_${mode}_${setName}.png`;
    });
  });

  const updateBrandSet = (animate = true) => {
    const nextSource = brandSetPath(brandSetIndex, brandMode);

    if (!animate || reducedMotionPreference.matches) {
      brandImage.src = nextSource;
      brandImage.dataset.set = String(brandSets[brandSetIndex]);
      return;
    }

    brandImage.classList.add("is-glitching");
    window.setTimeout(() => {
      brandImage.src = nextSource;
      brandImage.dataset.set = String(brandSets[brandSetIndex]);
      brandImage.classList.remove("is-glitching");
    }, 140);
  };

  brandSession.addEventListener("characterhoverchange", (event) => {
    brandMode = event.detail.hovered ? "clr" : "bw";
    updateBrandSet(false);
  });

  window.setInterval(() => {
    brandSetIndex = (brandSetIndex + 1) % brandSets.length;
    updateBrandSet(true);
  }, 3000);
}

const frameCount = 40;
const framePath = (direction, index) => {
  if (direction === "left-turn") {
    if (index === 30) return "assets/character/left-turn/L_00029 2.png";
    if (index >= 31) {
      const frameNumber = String(index).padStart(5, "0");
      return `assets/character/left-turn/L_${frameNumber} 1.png`;
    }
    const frameNumber = String(index).padStart(5, "0");
    return `assets/character/left-turn/L_${frameNumber} 1.png`;
  }

  if (index <= 2) {
    const variant = index + 1;
    return `assets/character/right-turn/R_00001 ${variant}.png`;
  }
  if (index >= 3 && index <= 32) {
    const frameNumber = String(index).padStart(5, "0");
    return `assets/character/right-turn/R_000${String(index).padStart(2, "0")} 1.png`;
  }
  if (index === 33) return "assets/character/right-turn/R_00033 1.png";
  if (index === 34) return "assets/character/right-turn/R_00035 1.png";
  if (index === 35) return "assets/character/right-turn/R_00035 2.png";

  const frameNumber = String(index).padStart(5, "0");
  return `assets/character/right-turn/R_${frameNumber} 1.png`;
};

const factualLeftVariants = [
  2, 4, 2, 4, 5, 2, 2, 2, 4, 2,
  5, 2, 2, 4, 2, 5, 2, 2, 4, 2,
  5, 2, 2, 4, 5, 2, 2, 4, 2, 6,
  1, 2, 2, 2, 2, 2, 2, 2, 2, 2,
];
const factualLeftFrames = factualLeftVariants.map((variant, index) => {
  const frameNumber = String(index).padStart(5, "0");
  return `assets/Factual Character/ed L/L_${frameNumber} ${variant}.png`;
});
const factualRightSourceFrames = [
  [1, 2], [3, 2], [4, 2], [8, 2], [10, 2], [13, 2], [15, 2], [18, 2],
  [20, 2], [23, 2], [24, 2], [27, 2], [29, 3], [33, 3], [34, 3], [37, 3], [39, 3],
].map(([index, variant]) => {
  const frameNumber = String(index).padStart(5, "0");
  return {
    index,
    source: `assets/Factual Character/ed R/L_${frameNumber} ${variant}.png`,
  };
});
const factualRightFrames = Array.from({ length: frameCount }, (_, index) => {
  const nearestFrame = factualRightSourceFrames.reduce((nearest, candidate) => (
    Math.abs(candidate.index - index) < Math.abs(nearest.index - index) ? candidate : nearest
 ));
  return nearestFrame.source;
});

// The frames are served as WebP copies of the PNG sources (about a tenth of the size).
const asWebp = (source) => source.replace(/\.png$/, ".webp");
const characterSets = {
  factual: {
    neutral: "assets/Factual Character/neutral_eid.webp",
    frames: {
      left: factualLeftFrames.map(asWebp),
      right: factualRightFrames.map(asWebp),
    },
  },
  creative: {
    neutral: "assets/character/neutral.webp",
    frames: {
      left: Array.from({ length: frameCount }, (_, index) => asWebp(framePath("left-turn", index))),
      right: Array.from({ length: frameCount }, (_, index) => asWebp(framePath("right-turn", index))),
    },
  },
};

// The turn animator's state lives here so a mode change can settle it: `pos` is the frame
// on screen and `goal` the one it eases towards (negative = turned left, positive = right).
const heroTurnMotion = { pos: 0, goal: 0, raf: 0, rest: null };

// Whenever the outfit changes (a mode switch, or a turn crossing the rest pose in Neutral,
// where the left turn and rest wear one outfit and the right turn the other), the old one
// fades out on top of the new one instead of cutting, using a short-lived copy of the character image.
const crossfadeHeroCharacter = (previousSource) => {
  if (!heroCharacter || !previousSource || reducedMotionPreference.matches) return;
  heroCharacter.parentElement?.querySelectorAll(".hero-character--fading").forEach((ghost) => ghost.remove());
  const ghost = heroCharacter.cloneNode(false);
  ghost.src = previousSource;
  ghost.alt = "";
  ghost.setAttribute("aria-hidden", "true");
  ghost.classList.add("hero-character--fading");
  ghost.style.translate = heroCharacter.style.translate;
  heroCharacter.after(ghost);
  const fade = ghost.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: "ease-out", fill: "forwards" });
  fade.onfinish = () => ghost.remove();
};

let lastSource = heroCharacter?.getAttribute("src") ?? null;
const showFrame = (source) => {
  if (!heroCharacter || source === lastSource) return;
  const previousSource = lastSource;
  const previousOutfit = heroCharacter.dataset.character;
  heroCharacter.src = source;
  heroCharacter.dataset.character = source.startsWith("assets/Factual Character/") ? "factual" : "creative";
  lastSource = source;
  if (previousOutfit && heroCharacter.dataset.character !== previousOutfit) crossfadeHeroCharacter(previousSource);
};


const modeControl = document.querySelector(".mode-control");
const modeButtons = modeControl ? Array.from(modeControl.querySelectorAll("[data-mode-option]")) : [];
const modeIcon = modeControl?.querySelector(".brain-option img");
const modeIndicator = modeControl?.querySelector(".mode-indicator");
const modeAssets = {
  factual: { icon: "assets/ui/brain-factual.svg", indicator: "assets/ui/indicator-factual.svg" },
  neutral: { icon: "assets/ui/brain-neutral.svg", indicator: "assets/ui/indicator-neutral.svg" },
  creative: { icon: "assets/ui/brain-creative.svg", indicator: "assets/ui/indicator-creative.svg" },
};

let modeHandoffTimer = 0;
let modeTransitionTimer = 0;

// Mode-switch wipes (prototyped in lab/hero-wipe): Neutral → Creative plays the ribbon
// pass-over (1s), Neutral → Factual a wave of ten pillars on the same easing curve (2s), and going
// back to Neutral plays the one you're leaving in reverse. The mode changes underneath at
// the moment the wipe covers the most. Until the files load, the old fade is used.
const heroWipeCanvas = document.querySelector(".hero-wipe");
const heroWipe = heroWipeCanvas && window.HeroWipe ? new window.HeroWipe(heroWipeCanvas) : null;
// Factual pillars: 10 on wider screens, 6 on phones.
if (heroWipe) {
  const phoneWipe = window.matchMedia("(max-width: 767px)");
  const setPillars = () => { heroWipe.factualOptions = { ...heroWipe.factualOptions, count: phoneWipe.matches ? 6 : 10 }; };
  setPillars();
  phoneWipe.addEventListener("change", setPillars);
}
let heroWipeReady = false;
// Factual's pillar wave plays at half speed; Creative's ribbons at the file's own 1s.
const HERO_WIPE_SECONDS = { creative: 1, factual: 2 };
if (heroWipe) {
  const loadHeroWipe = () => heroWipe.load({
    creative: "assets/hero-wipe/normal-to-creative.lottie?v=1",
    factual: "assets/hero-wipe/normal-to-factual.lottie?v=1",
  }).then(() => {
    heroWipeReady = true;
    // Work out each wipe's swap moment now, so the first click starts at once.
    heroWipe.peak("creative");
    heroWipe.peak("factual");
  }).catch(() => { heroWipeReady = false; });
  if (document.readyState === "complete") loadHeroWipe();
  else window.addEventListener("load", loadHeroWipe, { once: true });
}

const applyMode = (mode, assets) => {
  document.documentElement.dataset.mode = mode;
  modeControl.dataset.mode = mode;
  modeControl.dataset.indicatorMode = mode;
  aiseeHeroBackground?.setActive(mode === "neutral");
  modeIcon.src = assets.icon;
  modeIndicator.src = assets.indicator;
  window.cancelAnimationFrame(heroTurnMotion.raf);
  heroTurnMotion.raf = 0;
  heroTurnMotion.pos = 0;
  heroTurnMotion.goal = 0;
  heroTurnMotion.rest = null;
  showFrame(mode === "neutral" ? characterSets.factual.neutral : characterSets[mode].neutral);
  modeButtons.forEach((button) => {
    const isSelected = button.dataset.modeOption === mode;
    button.setAttribute("aria-checked", String(isSelected));
    button.tabIndex = isSelected ? 0 : -1;
  });

  brandSession?.dispatchEvent(new CustomEvent("characterhoverchange", {
    detail: { hovered: mode !== "neutral" },
  }));
};

const selectMode = (mode) => {
  const assets = modeAssets[mode];
  if (!modeControl || !assets || !modeIcon || !modeIndicator) return;

  window.clearTimeout(modeHandoffTimer);
  window.clearTimeout(modeTransitionTimer);
  modeHandoffTimer = 0;
  modeTransitionTimer = 0;
  if (cursorModeBubble) cursorModeBubble.hidden = true;
  // Face forward before the wipe changes the mode (the switch moment is 0.4s or later).
  window.heroTurnHome?.(mode);

  if (!hero || document.documentElement.dataset.mode === mode || reducedMotionPreference.matches) {
    hero?.classList.remove("is-mode-fading");
    applyMode(mode, assets);
    return;
  }

  const from = document.documentElement.dataset.mode;
  const wipeName = mode === "neutral" ? from : mode;
  heroWipe?.stop();
  if (heroWipeReady && heroWipe.wipes[wipeName]) {
    hero.classList.remove("is-mode-fading");
    // Keeps other input (drag, cursor zones) waiting while the wipe plays.
    modeTransitionTimer = window.setTimeout(() => { modeTransitionTimer = 0; }, HERO_WIPE_SECONDS[wipeName] * 1000 + 100);
    heroWipe.play(wipeName, {
      duration: HERO_WIPE_SECONDS[wipeName],
      reverse: mode === "neutral",
      swapAt: heroWipe.peak(wipeName).at,
      onSwap: () => applyMode(mode, assets),
      onEnd: () => {
        window.clearTimeout(modeTransitionTimer);
        modeTransitionTimer = 0;
      },
    });
    return;
  }

  hero.classList.add("is-mode-fading");
  modeTransitionTimer = window.setTimeout(() => {
    modeTransitionTimer = 0;
    applyMode(mode, assets);
    hero.classList.remove("is-mode-fading");
  }, 540);
};

modeButtons.forEach((button) => {
  button.addEventListener("click", () => selectMode(button.dataset.modeOption));
  button.addEventListener("keydown", (event) => {
    const currentIndex = modeButtons.indexOf(button);
    let nextIndex;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (currentIndex + 1) % modeButtons.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (currentIndex - 1 + modeButtons.length) % modeButtons.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = modeButtons.length - 1;
    else return;

    event.preventDefault();
    const nextButton = modeButtons[nextIndex];
    selectMode(nextButton.dataset.modeOption);
    nextButton.focus();
  });
});

// Preload every frame, neutrals first, then outwards from the centre on both sides,
// so the frames needed for small turns arrive first. Only frames that have finished
// loading are shown; until then the turn holds the nearest loaded frame.
const readyFrames = new Set();
const keptFrames = [];
const preloadFrame = (source) => {
  if (keptFrames.some((image) => image.dataset.source === source)) return;
  const image = new Image();
  image.dataset.source = source;
  image.decoding = "async";
  image.addEventListener("load", () => {
    const markReady = () => readyFrames.add(source);
    if (image.decode) image.decode().then(markReady, markReady);
    else markReady();
  }, { once: true });
  image.src = source;
  keptFrames.push(image);
};
Object.values(characterSets).forEach(({ neutral }) => preloadFrame(neutral));
for (let index = 1; index < frameCount; index += 1) {
  Object.values(characterSets).forEach(({ frames }) => {
    preloadFrame(frames.left[index]);
    preloadFrame(frames.right[index]);
  });
}

// The character turns towards a pointer's horizontal position over the hero.
// Mouse: follows the cursor. Touch: follows a sideways drag, then glides back.
let heroTurn = { direction: "left", index: 0 };

const heroCharacterFor = (direction) => {
  const selectedMode = modeControl?.dataset.mode ?? "neutral";
  if (selectedMode !== "neutral") return characterSets[selectedMode];
  return characterSets[direction === "left" ? "factual" : "creative"];
};

const showTurn = (direction, index) => {
  heroTurn = { direction, index };
  const character = heroCharacterFor(direction);
  const frames = character.frames[direction];
  // Step back towards the centre until a loaded frame is found.
  let shown = index;
  while (shown > 0 && !readyFrames.has(frames[shown])) shown -= 1;
  showFrame(shown === 0 ? character.neutral : frames[shown]);
};

// Shows the frame for a signed turn position (negative = left); 0 is the rest pose.
const showTurnPosition = (position) => {
  const index = Math.round(Math.abs(position));
  if (index === 0) showHeroNeutral();
  else showTurn(position < 0 ? "left" : "right", index);
};

// Eases the character towards `heroTurnMotion.goal` a little each frame, so it turns
// smoothly instead of jumping when the cursor moves fast, leaves, or a mode switch starts.
const stepHeroTurn = (last) => (now) => {
  const motion = heroTurnMotion;
  const elapsed = Math.min(64, now - last);
  const follow = 1 - Math.pow(1 - 0.22, elapsed / 16.7);
  motion.pos += (motion.goal - motion.pos) * follow;
  if (Math.abs(motion.goal - motion.pos) < 0.5) motion.pos = motion.goal;
  showTurnPosition(motion.pos);
  motion.raf = motion.pos === motion.goal ? 0 : window.requestAnimationFrame(stepHeroTurn(now));
};
const easeHeroTurnTo = (goal) => {
  heroTurnMotion.goal = goal;
  if (reducedMotionPreference.matches) {
    window.cancelAnimationFrame(heroTurnMotion.raf);
    heroTurnMotion.raf = 0;
    heroTurnMotion.pos = goal;
    showTurnPosition(goal);
    return;
  }
  if (!heroTurnMotion.raf) heroTurnMotion.raf = window.requestAnimationFrame(stepHeroTurn(performance.now()));
};
// `towardsMode`: the mode a switch is heading to. Turning back for a switch to Creative
// lands on Creative's rest pose, so the outfit doesn't change twice in half a second.
const heroTurnHome = (towardsMode) => {
  if (!heroCharacter) return;
  heroTurnMotion.rest = towardsMode === "creative" ? "creative" : null;
  easeHeroTurnTo(0);
  resetHeroDrift();
};
window.heroTurnHome = heroTurnHome;

// While a mode switch is under way, the character stays facing forward.
const heroModeSwitching = () => Boolean(modeHandoffTimer || modeTransitionTimer);

const turnGoalFor = (clientX) => {
  const bounds = hero.getBoundingClientRect();
  const horizontalPosition = (clientX - bounds.left) / bounds.width;
  const distanceFromCenter = Math.min(1, Math.abs(horizontalPosition - 0.5) * 2);
  return (horizontalPosition < 0.5 ? -1 : 1) * distanceFromCenter * (frameCount - 1);
};

// Mouse: ease towards the cursor. Touch drags follow the finger exactly.
const turnHeroTo = (clientX, { immediate = false } = {}) => {
  if (heroModeSwitching()) return;
  const goal = turnGoalFor(clientX);
  if (!immediate) { easeHeroTurnTo(goal); return; }
  window.cancelAnimationFrame(heroTurnMotion.raf);
  heroTurnMotion.raf = 0;
  heroTurnMotion.pos = goal;
  heroTurnMotion.goal = goal;
  showTurnPosition(goal);
};

const driftHero = (clientX, clientY) => {
  if (heroModeSwitching()) return;
  const bounds = hero.getBoundingClientRect();
  const horizontalOffset = (clientX - bounds.left) / bounds.width - 0.5;
  const verticalOffset = (clientY - bounds.top) / bounds.height - 0.5;
  heroCharacter.style.translate = `${horizontalOffset * 28}px ${verticalOffset * 20}px`;
  if (heroCopy) heroCopy.style.translate = `${horizontalOffset * -12}px ${verticalOffset * -8}px`;
  aiseeHeroBackground?.setParallax(horizontalOffset * -12);
};

const resetHeroDrift = () => {
  heroCharacter.style.translate = "0px 0px";
  if (heroCopy) heroCopy.style.translate = "0px 0px";
  aiseeHeroBackground?.setParallax(0);
};

const showHeroNeutral = () => {
  const selectedMode = heroTurnMotion.rest ?? modeControl?.dataset.mode ?? "neutral";
  heroTurn = { direction: heroTurn.direction, index: 0 };
  showFrame(selectedMode === "neutral" ? characterSets.factual.neutral : characterSets[selectedMode].neutral);
};

if (hero && heroCharacter && supportsMouse) {
  hero.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    turnHeroTo(event.clientX);
    driftHero(event.clientX, event.clientY);
  });

  hero.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "mouse") return;
    heroTurnHome();
  });
}

if (hero && heroCharacter) {
  const interactiveTarget = "a, button, input, select, textarea, [role='button'], .brand-session, .social-links";
  // Outer share of the hero, on each side, where releasing a drag switches mode.
  const switchZone = 0.12;
  let touch = null;
  let suppressTapUntil = 0;

  // Phones: a fixed pill above the character, styled like the desktop cursor tag.
  // In neutral mode it is a hint ("Drag to change mode"); in Factual (blue) and
  // Creative (orange) it becomes a "Tap to switch back normal" button back to neutral.
  let modeHint = null;
  let modeHintLabel = null;
  const currentMode = () => modeControl?.dataset.mode ?? "neutral";
  const setModeHint = (direction = "", armed = false) => {
    if (!modeHint || currentMode() !== "neutral") return;
    if (direction) modeHint.dataset.direction = direction;
    else delete modeHint.dataset.direction;
    modeHint.classList.toggle("is-armed", armed);
    modeHintLabel.textContent = armed
      ? `Release for ${direction === "left" ? "factual" : "creative"} mode`
      : "Drag to change mode";
  };
  if (!supportsMouse) {
    modeHint = document.createElement("button");
    modeHint.type = "button";
    modeHint.className = "hero-mode-hint";
    modeHint.addEventListener("click", () => {
      if (currentMode() === "neutral") return;
      selectMode("neutral");
      // Once the page has faded back to normal, MOVE IT ripples out from its
      // centre in two waves and settles.
      const fade = reducedMotionPreference.matches ? 0 : 600;
      window.setTimeout(() => aiseeHeroBackground?.rippleFromWord(), fade);
      window.setTimeout(() => aiseeHeroBackground?.rippleFromWord(), fade + 260);
    });
    modeHint.innerHTML = '<span class="hero-mode-hint__arrow">←</span><span class="hero-mode-hint__label"></span><span class="hero-mode-hint__arrow">→</span>';
    modeHintLabel = modeHint.querySelector(".hero-mode-hint__label");
    setModeHint();
    hero.append(modeHint);
    const syncModeHint = () => {
      const mode = currentMode();
      const isNeutral = mode === "neutral";
      modeHint.dataset.mode = mode;
      // Neutral: a decorative hint the finger drags straight through.
      // Factual / Creative: a real, tappable "back to neutral" button.
      modeHint.tabIndex = isNeutral ? -1 : 0;
      if (isNeutral) {
        modeHint.setAttribute("aria-hidden", "true");
        modeHint.removeAttribute("aria-label");
        setModeHint();
      } else {
        modeHint.removeAttribute("aria-hidden");
        modeHint.setAttribute("aria-label", "Switch back to normal mode");
        delete modeHint.dataset.direction;
        modeHint.classList.remove("is-armed");
        modeHintLabel.textContent = "Tap to switch back normal";
      }
    };
    // Centre the hint in the gap above the character's cap or "I LIKE TO",
    // whichever is higher (on short phones the words sit below the character).
    // The character image has ~5% empty space above the cap.
    const thinLine = hero.querySelector(".hero-copy__thin");
    const placeModeHint = () => {
      if (!thinLine || modeHint.hidden) return;
      const characterBounds = heroCharacter.getBoundingClientRect();
      const capTop = characterBounds.top + characterBounds.height * 0.05;
      const anchor = Math.min(thinLine.getBoundingClientRect().top, capTop);
      const gap = anchor - hero.getBoundingClientRect().top;
      const top = Math.max(12, (gap - modeHint.offsetHeight) / 2);
      modeHint.style.setProperty("--hero-mode-hint-top", `${Math.round(top)}px`);
    };
    window.addEventListener("resize", placeModeHint, { passive: true });
    document.fonts?.ready.then(placeModeHint);
    if (!heroCharacter.complete) heroCharacter.addEventListener("load", placeModeHint, { once: true });
    syncModeHint();
    placeModeHint();
    if (modeControl) new MutationObserver(() => { syncModeHint(); placeModeHint(); }).observe(modeControl, { attributes: true, attributeFilter: ["data-mode"] });
  }

  // Glide back to facing forward.
  const glideToNeutral = () => heroTurnHome();

  // Which switch zone (if any) a point is in; only neutral mode can switch.
  const zoneAt = (clientX) => {
    if ((modeControl?.dataset.mode ?? "neutral") !== "neutral") return "";
    const bounds = hero.getBoundingClientRect();
    const position = (clientX - bounds.left) / bounds.width;
    if (position <= switchZone) return "left";
    if (position >= 1 - switchZone) return "right";
    return "";
  };

  hero.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse") return;
    if (event.target instanceof Element && event.target.closest(interactiveTarget)) return;
    touch = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false, zone: "" };
  });

  hero.addEventListener("pointermove", (event) => {
    if (!touch || event.pointerId !== touch.id) return;
    if (!touch.dragging) {
      const dx = Math.abs(event.clientX - touch.x);
      const dy = Math.abs(event.clientY - touch.y);
      if (dx < 8 || dx < dy) return;
      touch.dragging = true;
      try { hero.setPointerCapture(event.pointerId); } catch {}
    }
    turnHeroTo(event.clientX, { immediate: true });
    driftHero(event.clientX, event.clientY);

    const zone = zoneAt(event.clientX);
    // Browsers allow vibration only after the page has had a tap or release.
    if (zone && zone !== touch.zone && navigator.userActivation?.hasBeenActive) navigator.vibrate?.(12);
    touch.zone = zone;
    const bounds = hero.getBoundingClientRect();
    setModeHint(event.clientX < bounds.left + bounds.width / 2 ? "left" : "right", Boolean(zone));
  });

  const endTouch = (event) => {
    if (!touch || event.pointerId !== touch.id) return;
    const { dragging, zone } = touch;
    touch = null;
    if (!dragging) return;
    suppressTapUntil = performance.now() + 400;
    resetHeroDrift();
    setModeHint();
    // Released inside a switch zone: change mode (a cancelled gesture never does).
    if (zone && event.type === "pointerup" && !modeHandoffTimer && !modeTransitionTimer) {
      selectMode(zone === "left" ? "factual" : "creative");
      return;
    }
    glideToNeutral();
  };
  hero.addEventListener("pointerup", endTouch);
  hero.addEventListener("pointercancel", endTouch);

  // Phones: a tap on either half picks a mode, like a click does on desktop.
  if (!supportsMouse) {
    hero.addEventListener("click", (event) => {
      if (performance.now() < suppressTapUntil) return;
      if (modeControl?.dataset.mode !== "neutral" || event.detail === 0) return;
      if (event.target instanceof Element && event.target.closest(interactiveTarget)) return;
      if (modeHandoffTimer || modeTransitionTimer) return;
      selectMode(event.clientX < window.innerWidth / 2 ? "factual" : "creative");
    });
  }
}

if (hero && cursorModeBubble && supportsMouse && !reducedMotionPreference.matches) {
  const bubbleText = cursorModeBubble.querySelector("span");

  hero.addEventListener("pointermove", (event) => {
    const isHoveringHeroUtility = event.target instanceof Element
      && event.target.closest(".brand-session, .social-links");
    if (
      event.pointerType !== "mouse"
      || modeControl?.dataset.mode !== "neutral"
      || !bubbleText
      || isHoveringHeroUtility
    ) {
      cursorModeBubble.hidden = true;
      return;
    }

    const side = event.clientX < window.innerWidth / 2 ? "left" : "right";
    cursorModeBubble.dataset.direction = side;
    bubbleText.textContent = side === "left" ? "Click for factual mode" : "Click for creative mode";
    cursorModeBubble.hidden = false;

    const bubbleBounds = cursorModeBubble.getBoundingClientRect();
    const cursorGap = 40;
    const rightPosition = event.clientX + cursorGap;
    const left = rightPosition + bubbleBounds.width <= window.innerWidth - 12
      ? rightPosition
      : event.clientX - bubbleBounds.width - cursorGap;
    const top = event.clientY + 16 - bubbleBounds.height / 2;
    cursorModeBubble.style.left = `${Math.max(12, Math.min(left, window.innerWidth - bubbleBounds.width - 12))}px`;
    cursorModeBubble.style.top = `${Math.max(12, Math.min(top, window.innerHeight - bubbleBounds.height - 12))}px`;
  });

  hero.addEventListener("pointerleave", () => {
    cursorModeBubble.hidden = true;
  });

  hero.addEventListener("click", (event) => {
    if (modeControl?.dataset.mode !== "neutral" || event.detail === 0) return;
    if (event.target instanceof Element && event.target.closest("a, button, input, select, textarea, [role='button']")) return;
    if (modeHandoffTimer || modeTransitionTimer) return;

    const nextMode = event.clientX < window.innerWidth / 2 ? "factual" : "creative";
    heroTurnHome(nextMode);
    modeHandoffTimer = window.setTimeout(() => {
      modeHandoffTimer = 0;
      selectMode(nextMode);
    }, 620);
  });
}

const projects = [
  {
    title: "Windows",
    category: "Product Experience",
    year: "2025 — 26",
    color: "#80b7d1",
    visual: "windows",
    tags: ["Product design", "Windows", "Exploration"],
  },
  {
    title: "Family",
    category: "Design Language",
    year: "2026",
    color: "#ecbd8e",
    visual: "family",
    tags: ["Design language", "Identity", "Systems"],
  },
  {
    title: "In motion",
    category: "Motion Design",
    year: "2025 — 26",
    color: "#b3b9fd",
    visual: "motion",
    tags: ["Motion", "Experiments", "Animation"],
  },
  {
    title: "The Cure",
    category: "Stop-motion Film",
    year: "Film / Craft",
    color: "#aebd9b",
    visual: "cure",
    tags: ["Stop-motion", "Film", "Craft"],
  },
  {
    title: "Domino’s",
    category: "Commerce UX",
    year: "Case Study",
    color: "#e66952",
    visual: "dominos",
    tags: ["Commerce", "Product design", "UX"],
  },
  {
    title: "Playground",
    category: "Creative Coding",
    year: "Ongoing",
    color: "#405e48",
    visual: "playground",
    tags: ["Creative coding", "Experiments", "Interaction"],
  },
  {
    title: "Letterforms",
    category: "Art & Workshops",
    year: "Ongoing",
    color: "#ad95a4",
    visual: "letterforms",
    tags: ["Typography", "Workshops", "Art"],
  },
];

const artworkMarkup = {
  windows: '<div class="windows-mark"><span></span><span></span><span></span><span></span></div>',
  family: '<div class="family-figures"><span></span><span></span><span></span></div>',
  motion: '<div class="motion-orb"></div>',
  cure: '<div class="cure-mark"></div>',
  dominos: '<div class="phone-mark"></div>',
  playground: '<div class="playground-rings"><span></span></div>',
  letterforms: '<div class="letterforms-mark">Ag</div>',
};

const createDraftCard = (project, href = `project.html?preview=${encodeURIComponent(project.slug)}`, actionLabel = "VIEW CASE STUDY ", ariaKind = "case study", actionIcon = "arrow") => {
  const card = document.createElement("a");
  card.className = "work-project-card work-project-card--draft";
  card.href = href;
  card.setAttribute("aria-label", `View ${project.title}, ${ariaKind}`);

  const artwork = document.createElement("span");
  artwork.className = "work-project-card__art";
  artwork.style.setProperty("--card-color", project.color);

  if (project.cover) {
    const cover = document.createElement("img");
    cover.className = "work-project-card__cover";
    cover.src = project.cover.src;
    cover.alt = "";
    cover.width = project.cover.width;
    cover.height = project.cover.height;
    cover.loading = "lazy";
    cover.decoding = "async";
    artwork.append(cover);
  } else {
    // Optional backdrop: a photo behind the placeholder labels.
    if (project.backdrop) {
      const backdrop = document.createElement("img");
      backdrop.className = "work-project-card__cover work-project-card__backdrop";
      backdrop.src = project.backdrop.src;
      backdrop.alt = "";
      backdrop.width = project.backdrop.width;
      backdrop.height = project.backdrop.height;
      // Optional position sets which part of the photo stays in the crop, e.g. "center 30%".
      if (project.backdrop.position) backdrop.style.objectPosition = project.backdrop.position;
      backdrop.loading = "lazy";
      backdrop.decoding = "async";
      artwork.append(backdrop);
    }
    // Optional overlay: an animation between the backdrop and the title.
    if (project.overlay) {
      const picture = document.createElement("picture");
      picture.className = "work-project-card__overlay";
      picture.setAttribute("aria-hidden", "true");
      if (project.overlay.still) {
        const still = document.createElement("source");
        still.media = "(prefers-reduced-motion: reduce)";
        still.srcset = project.overlay.still;
        picture.append(still);
      }
      const overlay = document.createElement("img");
      overlay.src = project.overlay.src;
      overlay.alt = "";
      overlay.width = project.overlay.width;
      overlay.height = project.overlay.height;
      overlay.loading = "lazy";
      overlay.decoding = "async";
      picture.append(overlay);
      artwork.append(picture);
    }
    const placeholder = document.createElement("span");
    placeholder.className = `work-project-card__placeholder${project.backdrop ? " work-project-card__placeholder--over" : ""}${project.overlay ? " work-project-card__placeholder--clear" : ""}`;
    placeholder.setAttribute("aria-hidden", "true");
    const placeholderLabel = document.createElement("span");
    placeholderLabel.textContent = "ARTWORK COMING SOON";
    const placeholderTitle = document.createElement("strong");
    // Optional displayLines sets where the title breaks, e.g. ["PERSONAL,", "ON PURPOSE"].
    if (project.displayLines) {
      project.displayLines.forEach((line, index) => {
        if (index) placeholderTitle.append(document.createElement("br"));
        placeholderTitle.append(line);
      });
    } else {
      placeholderTitle.textContent = project.displayTitle;
    }
    // A card with a backdrop photo shows the photo alone, like the home page
    // carousel; the project name sits in the label at the bottom instead.
    if (!project.backdrop) {
      placeholder.append(placeholderLabel, placeholderTitle);
      artwork.append(placeholder);
    }
  }

  const meta = document.createElement("span");
  meta.className = "work-project-card__meta";
  const category = document.createElement("span");
  category.className = "work-project-card__category";
  category.textContent = project.category.toUpperCase();
  const year = document.createElement("span");
  year.className = "work-project-card__year";
  year.textContent = project.year;
  const title = document.createElement("span");
  title.className = "work-project-card__title";
  title.textContent = project.title;
  const action = document.createElement("span");
  action.className = "work-project-card__action";
  action.append(actionLabel);
  const arrow = document.createElement("span");
  arrow.setAttribute("aria-hidden", "true");
  if (actionIcon === "key") {
    // Key icon: the case study needs a password.
    arrow.className = "work-project-card__key";
    arrow.innerHTML = '<svg viewBox="0 0 20 20" width="15" height="15"><circle cx="6.5" cy="10" r="3.5"/><path d="M10 10h8M15 10v3M17.5 10v2"/></svg>';
  } else {
    arrow.textContent = "↗";
  }
  action.append(arrow);
  // Like the home page carousel cards: category, title and year in white,
  // centred over a dark fade at the bottom of the cover; the action sits in
  // the top-right corner.
  meta.append(category, title, year);
  artwork.append(meta, action);
  card.append(artwork);
  return card;
};

// These case studies are open to everyone: no password screen, and their cards keep "VIEW CASE STUDY ↗".
const OPEN_CASE_STUDIES = new Set(["windows-ai-personalization", "hongs-kitchen-dine-in-takeaway", "dominos-address-fix", "ai-design-tooling"]);
// Case studies still being written: listed and reachable only on localhost, so they
// can be edited there. Remove a slug once its case study is finished to publish it.
const IN_PROGRESS_CASE_STUDIES = new Set(["microsoft-family", "windows-motion", "family-reporting"]);
const isCaseStudyPublished = (slug) => isLocalMachine || !IN_PROGRESS_CASE_STUDIES.has(slug);
// showcase.js uses this to hide the "full case study" button for unfinished ones.
// It follows the live rule even on localhost, so previews never link to a draft.
window.portfolioCaseStudyPublished = (slug) => !IN_PROGRESS_CASE_STUDIES.has(slug);

const localDraftProjects = [
  {
    slug: "windows-ai-personalization",
    title: "Windows AI Personalization",
    displayTitle: "PERSONAL, ON PURPOSE",
    displayLines: ["PERSONAL,", "ON PURPOSE"],
    category: "AI Product Design",
    year: "2025 — 2026",
    color: "#eef1f4",
    backdrop: {
      src: "assets/showcase/windows-ai-personalization/card-cover.jpg",
      width: 1600,
      height: 1598,
    },
  },
  {
    slug: "microsoft-family",
    title: "Microsoft Family",
    displayTitle: "ONE FAMILY, EVERY SCREEN",
    category: "Product Systems",
    year: "2026",
    color: "#f1f0ec",
    backdrop: {
      src: "assets/showcase/microsoft-family/card-cover.jpg",
      width: 2400,
      height: 1298,
    },
  },
  {
    slug: "hongs-kitchen-dine-in-takeaway",
    title: "Hong’s Kitchen — Dine-in & Takeaway",
    displayTitle: "BEYOND THE COUNTER",
    category: "Product & Service Design",
    year: "2024",
    color: "#f1eee8",
    displayLines: ["DINE IN", "TAKE AWAY"],
    backdrop: {
      src: "assets/showcase/hongs-kitchen/card-cover.jpg?v=5",
      width: 1737,
      height: 1542,
    },
  },
  {
    slug: "dominos-address-fix",
    title: "Domino’s Address Fix",
    displayTitle: "LET’S FIX THE ADDRESS",
    displayLines: ["LET’S", "FIX THE", "ADDRESS"],
    category: "Product Design / UX Optimisation",
    year: "2023",
    color: "#f7f7f7",
    backdrop: {
      src: "assets/showcase/dominos-address-fix/card-cover.jpg?v=3",
      width: 1001,
      height: 795,
    },
  },
  {
    slug: "windows-motion",
    title: "Windows Setup & Hello Motion",
    displayTitle: "MOTION WITH MEANING",
    displayLines: ["MOTION", "WITH", "MEANING"],
    category: "Motion Design",
    year: "2025",
    color: "#eff0f2",
    backdrop: {
      src: "assets/showcase/windows-motion/card-cover.jpg?v=3",
      width: 2010,
      height: 1508,
    },
    // Animation on the right of the cover, behind the title layer (still frame for reduced motion).
    overlay: {
      src: "assets/showcase/windows-motion/oobe-loop.webp",
      still: "assets/showcase/windows-motion/oobe-still.png",
      width: 552,
      height: 552,
    },
  },
  {
    slug: "family-reporting",
    title: "Family Activity Reports",
    displayTitle: "REPORTS PARENTS CAN ACT ON",
    displayLines: ["REPORTS", "PARENTS", "CAN", "ACT ON"],
    category: "Information Design",
    year: "2026",
    color: "#f3f1ee",
    backdrop: {
      src: "assets/showcase/family-reporting/card-cover.jpg",
      width: 2400,
      height: 1744,
    },
  },
  {
    slug: "ai-design-tooling",
    title: "Cursor Configurator",
    displayTitle: "YOUR WALLPAPER, YOUR CURSOR",
    displayLines: ["YOUR", "WALLPAPER,", "YOUR CURSOR"],
    category: "Design Technology",
    year: "2025 — 2026",
    color: "#f0efeb",
    backdrop: {
      src: "assets/showcase/ai-cursor-creator/card-cover.jpg?v=2",
      width: 1737,
      height: 1542,
    },
  },
];

// Quick project previews: content lives in assets/showcase/<slug>.js.
const showcasePreviews = [
  {
    slug: "windows-ai-personalization",
    title: "Windows AI Personalization",
    displayTitle: "PERSONAL, ON PURPOSE",
    displayLines: ["PERSONAL,", "ON PURPOSE"],
    category: "AI Product Design",
    year: "2025 — 2026",
    color: "#eef1f4",
    backdrop: {
      src: "assets/showcase/windows-ai-personalization/card-cover.jpg",
      width: 1600,
      height: 1598,
    },
  },
  {
    slug: "microsoft-family",
    title: "Microsoft Family",
    displayTitle: "ONE FAMILY, EVERY SCREEN",
    category: "Product Systems",
    year: "2026",
    color: "#f1f0ec",
    backdrop: {
      src: "assets/showcase/microsoft-family/card-cover.jpg",
      width: 2400,
      height: 1298,
    },
  },
  {
    slug: "ai-cursor-creator",
    title: "Cursor Configurator",
    displayTitle: "YOUR WALLPAPER, YOUR CURSOR",
    displayLines: ["YOUR", "WALLPAPER,", "YOUR", "CURSOR"],
    category: "Design Technology",
    year: "2025 — 2026",
    color: "#f0efeb",
    backdrop: {
      src: "assets/showcase/ai-cursor-creator/card-cover.jpg?v=2",
      width: 1737,
      height: 1542,
    },
  },
  {
    slug: "family-reporting",
    title: "Family Activity Reports",
    displayTitle: "REPORTS PARENTS CAN ACT ON",
    displayLines: ["REPORTS", "PARENTS", "CAN", "ACT ON"],
    category: "Information Design",
    year: "2026",
    color: "#f3f1ee",
    backdrop: {
      src: "assets/showcase/family-reporting/card-cover.jpg",
      width: 2400,
      height: 1744,
    },
  },
  {
    slug: "hongs-kitchen",
    title: "Hong’s Kitchen — Dine-in & Takeaway",
    displayTitle: "BEYOND THE COUNTER",
    category: "Product & Service Design",
    year: "2024",
    color: "#f1eee8",
    displayLines: ["DINE IN", "TAKE AWAY"],
    backdrop: {
      src: "assets/showcase/hongs-kitchen/card-cover.jpg?v=5",
      width: 1737,
      height: 1542,
    },
  },
  {
    slug: "dominos-address-fix",
    title: "Domino’s Address Fix",
    displayTitle: "LET’S FIX THE ADDRESS",
    displayLines: ["LET’S", "FIX THE", "ADDRESS"],
    category: "Product Design / UX Optimisation",
    year: "2023",
    color: "#f7f7f7",
    backdrop: {
      src: "assets/showcase/dominos-address-fix/card-cover.jpg?v=3",
      width: 1001,
      height: 795,
    },
  },
];

const workProjectGrid = document.querySelector("#work-project-grid");

// The original shape-artwork cards are hidden wherever the preview cards show,
// so the Work page lists only projects with real covers. Set to true to bring them back.
const showLegacyWorkCards = !isLocalDraftEnvironment;
const workCards = showLegacyWorkCards ? projects : [];

if (workProjectGrid) {
  workProjectGrid.innerHTML = workCards.map((project) => `
    <a class="work-project-card" href="project.html?project=${encodeURIComponent(project.visual)}" aria-label="View ${project.title}, ${project.category}">
      <span class="work-project-card__art" style="--card-color: ${project.color}">
        <span class="visual visual--${project.visual}" aria-hidden="true">${artworkMarkup[project.visual]}</span>
      </span>
      <span class="work-project-card__meta">
        <span class="work-project-card__category">${project.category.toUpperCase()}</span>
        <span class="work-project-card__year">${project.year}</span>
        <span class="work-project-card__title">${project.title}</span>
        <span class="work-project-card__action">VIEW PROJECT <span aria-hidden="true">↗</span></span>
      </span>
    </a>
  `).join("");

  if (isLocalDraftEnvironment) {
    // Quick project previews (showcase.html) sit in the Work listing, after Domino's.
    let insertionPoint = workProjectGrid.querySelector('.work-project-card[href="project.html?project=dominos"]');
    showcasePreviews.forEach((project) => {
      const card = createDraftCard(
        project,
        `showcase.html?project=${encodeURIComponent(project.slug)}`,
        "VIEW PREVIEW ",
        "project preview"
      );
      if (insertionPoint) insertionPoint.after(card);
      else workProjectGrid.append(card);
      insertionPoint = card;
    });
  }

  const projectCount = document.querySelector(".work-index-heading .section-label:last-child");
  if (projectCount) {
    const total = workCards.length + (isLocalDraftEnvironment ? showcasePreviews.length : 0);
    projectCount.textContent = `${String(total).padStart(2, "0")} PROJECTS / 2020 — 2026`;
  }
}

const caseStudyGrid = document.querySelector("#case-study-grid");

if (caseStudyGrid) {
  const caseStudyCount = document.querySelector("[data-case-study-count]");
  const caseStudyEmpty = document.querySelector("[data-case-study-empty]");
  if (isLocalDraftEnvironment) {
    // Locked case studies say LOCKED with a key icon; open ones keep VIEW CASE STUDY ↗.
    const listedCaseStudies = localDraftProjects.filter((project) => isCaseStudyPublished(project.slug));
    listedCaseStudies.forEach((project) => caseStudyGrid.append(
      OPEN_CASE_STUDIES.has(project.slug)
        ? createDraftCard(project)
        : createDraftCard(project, undefined, "LOCKED ", "locked case study, password required", "key")
    ));
    if (caseStudyCount) caseStudyCount.textContent = `${String(listedCaseStudies.length).padStart(2, "0")} CASE STUDIES / 2023 — 2026`;
  } else {
    caseStudyGrid.hidden = true;
    if (caseStudyEmpty) caseStudyEmpty.hidden = false;
    if (caseStudyCount) caseStudyCount.textContent = "COMING SOON";
  }
}

const projectDeck = document.querySelector("#project-deck");
const projectCounter = document.querySelector(".project-count");
const workSection = document.querySelector("#work");

if (projectDeck && projectCounter) {
  // The deck is a small 3D scene. The stage holds the cards and takes the
  // gentle pointer tilt; the deck itself supplies the perspective.
  const DECK_PERSPECTIVE = 1800; // keep in sync with .project-deck in styles.css
  const DEPTH_STEP = 80; // px each card sits behind the one nearer the centre
  const projectStage = document.createElement("div");
  projectStage.className = "project-stage";
  projectDeck.append(projectStage);

  // Locally the deck shows the project previews: a portrait cover (deck-cover.jpg,
  // 3:4, subject centred) plus the card's own category, title and year.
  // Elsewhere it keeps the original projects.
  const deckCover = (slug) => ({ src: `assets/showcase/${slug}/deck-cover.jpg`, width: 600, height: 795 });
  const deckProjects = isLocalDraftEnvironment
    ? showcasePreviews.map((project) => ({
        ...project,
        href: `showcase.html?project=${encodeURIComponent(project.slug)}`,
        image: deckCover(project.slug),
        // Short year range ("2025 — 26") so it fits beside a two-line title on narrow cards.
        year: project.year.replace(/(\d{4}) — \d{2}(\d{2})/, "$1 — $2"),
      }))
    : projects.map((project) => ({
        ...project,
        href: `project.html?project=${encodeURIComponent(project.visual)}`,
      }));

  const projectCards = deckProjects.map((project, index) => {
    const card = document.createElement("button");
    card.className = "project-card";
    card.type = "button";
    card.dataset.projectIndex = String(index);
    card.style.setProperty("--card-color", project.color);
    card.style.setProperty("--float-delay", `${-index * 0.9}s`);
    // Layers: the button is the card's resting shape and its hit area (it
    // never moves on hover, so hover zones stay put). __float bobs gently;
    // __lift carries the hover motion and the visible card.
    card.innerHTML = `
      <span class="project-card__float">
        <span class="project-card__lift">
          ${project.image
            ? `<span class="project-card__art project-card__art--photo" aria-hidden="true"><img src="${project.image.src}" alt="" width="${project.image.width}" height="${project.image.height}" decoding="async"></span>`
            : `<span class="project-card__art visual--${project.visual}" aria-hidden="true">${artworkMarkup[project.visual]}</span>`}
          <span class="project-card__meta">
            <span class="project-card__category">${project.category.toUpperCase()}</span>
            <span class="project-card__title">${project.title}</span>
            <span class="project-card__year">${project.year}</span>
          </span>
        </span>
      </span>
    `;
    projectStage.append(card);
    return card;
  });
  const cardRest = projectCards.map(() => ({ distance: 0, rotation: 0, scale: 1, visible: false }));
  let hoveredCard = null;

  // The deck is driven by one continuous number, `deckPosition`: 0 puts the
  // first card at the front, 1.5 sits halfway between the second and third.
  // Every card's place, size, depth, lean and colour follows from how far it
  // is from that number, so dragging, flicking, the arrow buttons and the
  // keyboard all carry the cards through the same in-between states.
  const projectCount = deckProjects.length;
  const wrapIndex = (value) => ((Math.round(value) % projectCount) + projectCount) % projectCount;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let deckPosition = 0;
  let deckTarget = 0;
  let deckVelocity = 0; // cards per second
  let deckFrame = 0;
  let deckTime = 0;
  let currentProject = 0; // the card the deck is heading to
  let shownProject = -1; // the card currently nearest the front
  let dragState = null;
  let suppressClickUntil = 0;

  // Spring for settling: a short, soft landing with a hint of overshoot.
  const SPRING_STIFFNESS = 210;
  const SPRING_DAMPING = 2 * Math.sqrt(SPRING_STIFFNESS) * 0.82;
  // Flick: how far a release keeps travelling, in seconds of its speed.
  const FLICK_CARRY = 0.22;
  const FLICK_MAX_CARDS = 3;
  const DRAG_THRESHOLD = 8; // px before a press becomes a drag

  const cardStepRatio = () => (window.innerWidth < 720 ? 0.49 : 0.41);
  // Pixels of drag that move the deck by one card, so the card under the
  // pointer stays under it.
  const pixelsPerCard = () => Math.max(60, (projectCards[0]?.offsetWidth || 300) * cardStepRatio());

  // Lean grows 5° for the first step out, then 9° per step, matching the
  // original 5° / 14° fan at rest without a jump in between.
  const leanFor = (distance) => {
    const away = Math.abs(distance);
    return Math.sign(distance) * (away <= 1 ? away * 5 : 5 + (away - 1) * 9);
  };

  const renderDeck = () => {
    const move = cardStepRatio() * 100;

    projectCards.forEach((card, index) => {
      let distance = (((index - deckPosition) % projectCount) + projectCount) % projectCount;
      if (distance > projectCount / 2) distance -= projectCount;

      const away = Math.abs(distance);
      const rotation = leanFor(distance);
      const scale = Math.max(0.68, 1 - away * 0.1);
      // Each card sits further back the further it is from the centre.
      // Perspective would shrink it and pull it inward, so scale and offset
      // are multiplied by `grow` to keep the original 2D composition.
      const depth = -away * DEPTH_STEP;
      const grow = (DECK_PERSPECTIVE - depth) / DECK_PERSPECTIVE;
      const opacity = Math.min(1, Math.max(0, 3 - away));

      cardRest[index] = { distance, rotation, scale: scale * grow, visible: away <= 2.01 };
      // Stacking follows distance, so two passing cards swap order halfway.
      card.style.zIndex = String(Math.round(100 - away * 10));
      card.style.opacity = opacity.toFixed(3);
      card.style.pointerEvents = opacity > 0.5 ? "auto" : "none";
      card.style.setProperty("--card-filter", `saturate(${(1 - 0.22 * Math.min(1, away)).toFixed(3)})`);
      card.style.transform =
        `translate(calc(-50% + ${(distance * move * grow).toFixed(3)}%), -50%) ` +
        `translateZ(${depth.toFixed(2)}px) rotate(${rotation.toFixed(3)}deg) scale(${(scale * grow).toFixed(4)})`;
    });

    syncFrontCard();
  };

  // Labels, focus order and the counter change only when a new card reaches
  // the front, not on every frame.
  function syncFrontCard() {
    const front = wrapIndex(deckPosition);
    if (front === shownProject) return;
    shownProject = front;

    projectCards.forEach((card, index) => {
      let distance = index - front;
      if (distance > projectCount / 2) distance -= projectCount;
      if (distance < -projectCount / 2) distance += projectCount;
      const visible = Math.abs(distance) <= 2;
      card.tabIndex = visible ? 0 : -1;
      card.setAttribute("aria-hidden", String(!visible));
      card.setAttribute("aria-current", distance === 0 ? "true" : "false");
      card.setAttribute(
        "aria-label",
        `${deckProjects[index].title}, ${deckProjects[index].category}, ${deckProjects[index].year}. View project details.`,
      );
      card.classList.toggle("is-current", distance === 0);
    });

    projectCounter.innerHTML = `${String(front + 1).padStart(2, "0")} <span>/ ${String(projectCount).padStart(2, "0")}</span>`;
  }

  const settleDeck = () => {
    // Positions a whole loop apart look identical; fold back to keep numbers small.
    const loops = Math.floor(deckTarget / projectCount) * projectCount;
    deckTarget -= loops;
    deckPosition = deckTarget;
    deckVelocity = 0;
    deckFrame = 0;
    renderDeck();
    applyHover();
  };

  const stepDeck = (time) => {
    const dt = Math.min(0.032, Math.max(0.001, (time - deckTime) / 1000));
    deckTime = time;
    const force = SPRING_STIFFNESS * (deckTarget - deckPosition) - SPRING_DAMPING * deckVelocity;
    deckVelocity += force * dt;
    deckPosition += deckVelocity * dt;

    if (Math.abs(deckTarget - deckPosition) < 0.0008 && Math.abs(deckVelocity) < 0.01) {
      settleDeck();
      return;
    }
    renderDeck();
    deckFrame = window.requestAnimationFrame(stepDeck);
  };

  const animateDeckTo = (target, velocity = deckVelocity) => {
    deckTarget = target;
    currentProject = wrapIndex(target);
    window.cancelAnimationFrame(deckFrame);
    if (reduceMotion.matches) {
      settleDeck();
      return;
    }
    deckVelocity = velocity;
    deckTime = performance.now();
    deckFrame = window.requestAnimationFrame(stepDeck);
  };

  const stopDeck = () => {
    window.cancelAnimationFrame(deckFrame);
    deckFrame = 0;
  };

  const updateProjectDeck = () => {
    renderDeck();
    applyHover();
  };

  // Hover choreography. The hovered card comes forward in its own slot,
  // straightens most of its tilt and lifts slightly; its neighbours slide
  // outward, step back and turn away a touch, fading with distance.
  const HOVER_DEPTH = 70; // px in front of the centre plane
  const HOVER_LIFT = 10; // px up
  const STRAIGHTEN = 0.7; // share of the card's tilt removed on hover
  const PART_X = [44, 22, 10]; // px sideways for neighbours 1, 2, 3 away
  const PART_Z = [30, 16, 8]; // px further back
  const PART_TURN = [6, 3, 1.5]; // degrees turned away

  function applyHover() {
    const hovered = hoveredCard ? projectCards.indexOf(hoveredCard) : -1;
    const hoveredRest = hovered >= 0 && cardRest[hovered].visible ? cardRest[hovered] : null;
    projectDeck.classList.toggle("has-hover", Boolean(hoveredRest));

    projectCards.forEach((card, index) => {
      const rest = cardRest[index];
      let x = 0, y = 0, z = 0, turnZ = 0, turnY = 0;

      if (hoveredRest && rest.visible) {
        if (index === hovered) {
          z = HOVER_DEPTH + Math.abs(rest.distance) * DEPTH_STEP;
          y = -HOVER_LIFT / rest.scale;
          turnZ = -rest.rotation * STRAIGHTEN;
        } else {
          const relative = rest.distance - hoveredRest.distance;
          const away = Math.min(Math.abs(relative), PART_X.length) - 1;
          const side = Math.sign(relative);
          x = (side * PART_X[away]) / rest.scale;
          z = -PART_Z[away];
          turnY = side * PART_TURN[away];
        }
      }

      card.classList.toggle("is-hovered", hoveredRest !== null && index === hovered);
      card.style.setProperty("--hover-x", `${x}px`);
      card.style.setProperty("--hover-y", `${y}px`);
      card.style.setProperty("--hover-z", `${z}px`);
      card.style.setProperty("--hover-turn-z", `${turnZ}deg`);
      card.style.setProperty("--hover-turn-y", `${turnY}deg`);
    });
  }

  const setHoveredCard = (card) => {
    // Cards in motion don't take hover; it returns once the deck settles.
    if (card && (deckFrame || dragState?.moved)) return;
    if (hoveredCard === card) return;
    hoveredCard = card;
    applyHover();
  };

  const setCurrentProject = (delta) => {
    cancelNudge();
    hoveredCard = null;
    applyHover();
    animateDeckTo(deckTarget + delta);
  };

  projectCards.forEach((card, index) => {
    card.addEventListener("click", () => {
      if (performance.now() < suppressClickUntil) return;
      window.location.href = deckProjects[index].href;
    });
  });

  document.querySelectorAll("[data-project-step]").forEach((button) => {
    button.addEventListener("click", () => setCurrentProject(Number(button.dataset.projectStep)));
  });

  document.querySelector("[data-project-open]")?.addEventListener("click", () => {
    window.location.href = deckProjects[currentProject].href;
  });

  // Hold and drag: the deck follows the pointer card by card. On release it
  // keeps the drag's speed: a slow release settles on the nearest card, a
  // flick carries on past several before slowing to a stop.
  projectDeck.addEventListener("pointerdown", (event) => {
    const card = event.target.closest(".project-card");
    if (event.button !== 0 || !card) return;
    dragState = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startPosition: deckPosition,
      moved: false,
      samples: [],
    };
    card.setPointerCapture(event.pointerId);
  });

  projectDeck.addEventListener("pointermove", (event) => {
    if (!dragState || dragState.pointerId !== event.pointerId) return;

    if (!dragState.moved) {
      if (Math.abs(event.clientX - dragState.startX) <= DRAG_THRESHOLD) return;
      // Start from here, so the deck doesn't jump by the threshold.
      dragState.moved = true;
      dragState.startX = event.clientX;
      stopDeck();
      dragState.startPosition = deckPosition;
      setHoveredCard(null);
      hoveredCard = null;
      applyHover();
      projectDeck.classList.add("is-dragging");
    }

    const now = performance.now();
    dragState.samples.push({ x: event.clientX, t: now });
    while (dragState.samples.length > 2 && now - dragState.samples[0].t > 90) dragState.samples.shift();

    deckPosition = dragState.startPosition - (event.clientX - dragState.startX) / pixelsPerCard();
    deckTarget = deckPosition;
    renderDeck();
  });

  const finishDrag = (event) => {
    if (!dragState || (event && dragState.pointerId !== event.pointerId)) return;
    const { moved, samples } = dragState;
    dragState = null;
    if (!moved) return;

    suppressClickUntil = performance.now() + 450;
    projectDeck.classList.remove("is-dragging");

    // Release speed from the last moments of the drag, in cards per second.
    let velocity = 0;
    if (samples.length > 1) {
      const first = samples[0];
      const last = samples[samples.length - 1];
      const elapsed = (last.t - first.t) / 1000;
      if (elapsed > 0 && performance.now() - last.t < 120) {
        velocity = -((last.x - first.x) / elapsed) / pixelsPerCard();
      }
    }

    const nearest = Math.round(deckPosition);
    const carried = deckPosition + velocity * FLICK_CARRY;
    const target = Math.max(nearest - FLICK_MAX_CARDS, Math.min(nearest + FLICK_MAX_CARDS, Math.round(carried)));
    animateDeckTo(target, velocity);
  };

  projectDeck.addEventListener("pointerup", finishDrag);
  projectDeck.addEventListener("pointercancel", finishDrag);

  // Hover intent: a short pause before the deck first reacts, so a pointer
  // just passing through doesn't ripple it; moving between cards is instant.
  // Leaving waits a moment, so crossing a gap between cards doesn't collapse
  // and reopen the deck.
  const ENTER_DELAY = 60;
  const LEAVE_DELAY = 90;
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
  let enterTimer = 0;
  let leaveTimer = 0;

  projectCards.forEach((card) => {
    card.addEventListener("pointerenter", () => {
      if (!canHover.matches || dragState?.moved) return;
      window.clearTimeout(leaveTimer);
      window.clearTimeout(enterTimer);
      enterTimer = window.setTimeout(() => setHoveredCard(card), hoveredCard ? 0 : ENTER_DELAY);
    });

    card.addEventListener("pointerleave", () => {
      window.clearTimeout(enterTimer);
      leaveTimer = window.setTimeout(() => setHoveredCard(null), LEAVE_DELAY);
    });

    // Keyboard focus gets the same presentation as hover.
    card.addEventListener("focus", () => {
      if (card.matches(":focus-visible")) setHoveredCard(card);
    });
    card.addEventListener("blur", () => {
      if (hoveredCard === card) setHoveredCard(null);
    });
  });

  // A very light tilt of the whole stack toward the pointer.
  const TILT_Y = 2.5; // degrees, left-right
  const TILT_X = 1.5; // degrees, up-down
  let tiltFrame = 0;

  projectDeck.addEventListener("pointermove", (event) => {
    if (!canHover.matches || reduceMotion.matches || dragState?.moved) return;
    const bounds = projectDeck.getBoundingClientRect();
    const px = (event.clientX - bounds.left) / bounds.width - 0.5;
    const py = (event.clientY - bounds.top) / bounds.height - 0.5;
    window.cancelAnimationFrame(tiltFrame);
    tiltFrame = window.requestAnimationFrame(() => {
      projectStage.style.setProperty("--tilt-y", `${px * TILT_Y * 2}deg`);
      projectStage.style.setProperty("--tilt-x", `${-py * TILT_X * 2}deg`);
    });
  });

  projectDeck.addEventListener("pointerleave", () => {
    window.cancelAnimationFrame(tiltFrame);
    projectStage.style.setProperty("--tilt-y", "0deg");
    projectStage.style.setProperty("--tilt-x", "0deg");
  });

  document.addEventListener("keydown", (event) => {
    if (!workSection?.contains(document.activeElement)) return;
    if (event.target instanceof HTMLElement && event.target.isContentEditable) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setCurrentProject(-1);
      if (projectDeck.contains(document.activeElement)) projectCards[currentProject].focus({ preventScroll: true });
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setCurrentProject(1);
      if (projectDeck.contains(document.activeElement)) projectCards[currentProject].focus({ preventScroll: true });
    }
  });

  // Phone swipe cues. The three dots under the deck ripple towards the side
  // the deck moves; tapping an outer dot steps that way.
  const deckDots = document.querySelector(".deck-dots");
  let dotsTimer = 0;
  let lastFront = 0;
  const pulseDots = (direction) => {
    if (!deckDots || !direction) return;
    deckDots.classList.remove("is-stepping-next", "is-stepping-prev");
    void deckDots.offsetWidth; // restart the transition
    deckDots.classList.add(direction > 0 ? "is-stepping-next" : "is-stepping-prev");
    window.clearTimeout(dotsTimer);
    dotsTimer = window.setTimeout(() => deckDots.classList.remove("is-stepping-next", "is-stepping-prev"), 340);
  };
  deckDots?.querySelectorAll("[data-deck-dot]").forEach((dot) => {
    dot.addEventListener("click", () => setCurrentProject(Number(dot.dataset.deckDot)));
  });
  // A dial-like haptic tick each time a new card reaches the front, on phones
  // that allow it (Android; iPhone browsers ignore it). Only after the visitor
  // has touched the page, never under Reduce Motion, and at most one tick
  // every 45 ms so a fast flick reads as quick clicks, not a buzz.
  let lastTick = 0;
  const dialTick = () => {
    if (!("vibrate" in navigator) || reduceMotion.matches) return;
    if (!window.matchMedia("(max-width: 760px)").matches) return;
    if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
    const now = performance.now();
    if (now - lastTick < 45) return;
    lastTick = now;
    navigator.vibrate(10);
  };
  // Ripple each time a new card reaches the front, whatever moved it.
  const watchFront = new MutationObserver(() => {
    if (shownProject === lastFront) return;
    let step = shownProject - lastFront;
    if (step > projectCount / 2) step -= projectCount;
    if (step < -projectCount / 2) step += projectCount;
    lastFront = shownProject;
    pulseDots(Math.sign(step));
    dialTick();
  });
  watchFront.observe(projectCounter, { childList: true });

  // One-time nudge on phones: the first time the deck is half in view, it
  // slides a little left, then right, then settles, so it reads as swipeable.
  // It stops at once if the visitor touches or steps the deck, and it is
  // skipped under Reduce Motion.
  const NUDGE_MS = 1300;
  const NUDGE_PX = 40;
  let nudgeFrame = 0;
  let nudgeBase = 0;
  const cancelNudge = () => {
    if (!nudgeFrame) return;
    window.cancelAnimationFrame(nudgeFrame);
    nudgeFrame = 0;
    deckPosition = nudgeBase;
    deckTarget = nudgeBase;
    renderDeck();
  };
  const runNudge = () => {
    if (reduceMotion.matches || dragState || deckFrame) return;
    nudgeBase = deckPosition;
    const amount = NUDGE_PX / pixelsPerCard();
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / NUDGE_MS);
      // Ease in and out over the whole run; one full sine wave inside it goes
      // towards the next card, back past centre to the previous, and home.
      const eased = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
      deckPosition = nudgeBase + amount * Math.sin(eased * Math.PI * 2) * (1 - 0.35 * eased);
      deckTarget = deckPosition;
      renderDeck();
      if (p < 1) {
        nudgeFrame = window.requestAnimationFrame(tick);
      } else {
        nudgeFrame = 0;
        deckPosition = nudgeBase;
        deckTarget = nudgeBase;
        renderDeck();
      }
    };
    nudgeFrame = window.requestAnimationFrame(tick);
  };
  projectDeck.addEventListener("pointerdown", cancelNudge, { capture: true });
  document.querySelectorAll("[data-project-step], [data-deck-dot]").forEach((control) => {
    control.addEventListener("click", cancelNudge, { capture: true });
  });
  const isPhone = window.matchMedia("(max-width: 760px)");
  if ("IntersectionObserver" in window) {
    const nudgeWatch = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      if (!isPhone.matches) return;
      nudgeWatch.disconnect();
      window.setTimeout(runNudge, 250);
    }, { threshold: 0.5 });
    nudgeWatch.observe(projectDeck);
  }

  window.addEventListener("resize", updateProjectDeck);
  updateProjectDeck();
}

// Password screen for case studies.
// The site is static, so this keeps casual visitors out but is not real security:
// the content files can still be fetched directly. Only a SHA-256 hash of the
// password is stored here. To change the password, replace the hash with the
// output of: printf '%s' 'new-password' | shasum -a 256
const CASE_STUDY_PASSWORD_HASH = "875229eec64a43481b7da1499077f988241755cbd9f0055be47715af5708c183";
const CASE_STUDY_UNLOCK_KEY = "kg-case-studies-unlocked";

// SHA-256 in plain JS, used where crypto.subtle is unavailable (e.g. file:// pages).
const sha256Fallback = (text) => {
  const K = [];
  const H = [];
  let n = 2;
  for (let found = 0; found < 64; n += 1) {
    let prime = true;
    for (let d = 2; d * d <= n; d += 1) if (n % d === 0) { prime = false; break; }
    if (!prime) continue;
    if (found < 8) H[found] = (Math.pow(n, 1 / 2) * 2 ** 32) | 0;
    K[found] = (Math.pow(n, 1 / 3) * 2 ** 32) | 0;
    found += 1;
  }
  const bytes = Array.from(new TextEncoder().encode(text));
  const bitLength = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  for (let i = 7; i >= 0; i -= 1) bytes.push(i > 3 ? 0 : (bitLength >>> (i * 8)) & 0xff);
  const rotr = (x, r) => (x >>> r) | (x << (32 - r));
  for (let offset = 0; offset < bytes.length; offset += 64) {
    const w = [];
    for (let i = 0; i < 16; i += 1) {
      const j = offset + i * 4;
      w[i] = (bytes[j] << 24) | (bytes[j + 1] << 16) | (bytes[j + 2] << 8) | bytes[j + 3];
    }
    for (let i = 16; i < 64; i += 1) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i += 1) {
      const t1 = (h + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
      const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    [a, b, c, d, e, f, g, h].forEach((value, i) => { H[i] = (H[i] + value) | 0; });
  }
  return H.map((value) => (value >>> 0).toString(16).padStart(8, "0")).join("");
};

const sha256Hex = async (text) => {
  if (window.crypto?.subtle) {
    const digest = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
  }
  return sha256Fallback(text);
};

const isCaseStudyUnlocked = () => {
  try {
    return sessionStorage.getItem(CASE_STUDY_UNLOCK_KEY) === CASE_STUDY_PASSWORD_HASH;
  } catch {
    return false;
  }
};

// Resolves once the visitor has entered the right password (at once if already unlocked).
const unlockCaseStudy = (slug) => new Promise((resolve) => {
  const lock = document.querySelector("[data-case-lock]");
  if (!lock || OPEN_CASE_STUDIES.has(slug) || isCaseStudyUnlocked()) {
    resolve();
    return;
  }
  const form = lock.querySelector("[data-case-lock-form]");
  const input = form.querySelector("input");
  const error = lock.querySelector("[data-case-lock-error]");
  const lockTitle = lock.querySelector("[data-case-lock-title]");
  const listed = localDraftProjects.find((project) => project.slug === slug);
  if (listed) {
    lockTitle.textContent = listed.title;
    document.title = `${listed.title} (locked) | Kapil Gopinathan`;
  }
  lock.hidden = false;
  input.focus();

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const value = input.value.trim();
    if (!value) {
      error.textContent = "Enter the password to continue.";
      input.setAttribute("aria-invalid", "true");
      input.focus();
      return;
    }
    if ((await sha256Hex(value)) !== CASE_STUDY_PASSWORD_HASH) {
      error.textContent = "That password isn’t right. Try again.";
      input.setAttribute("aria-invalid", "true");
      input.select();
      return;
    }
    try {
      sessionStorage.setItem(CASE_STUDY_UNLOCK_KEY, CASE_STUDY_PASSWORD_HASH);
    } catch {
      // Private mode: the unlock lasts for this page only.
    }
    error.textContent = "";
    input.removeAttribute("aria-invalid");
    lock.hidden = true;
    window.scrollTo(0, 0);
    resolve();
  });

  input.addEventListener("input", () => {
    if (input.getAttribute("aria-invalid")) {
      input.removeAttribute("aria-invalid");
      error.textContent = "";
    }
  });
});

const projectPage = document.querySelector("#project-page");

if (projectPage) {
  const searchParams = new URLSearchParams(window.location.search);
  const previewSlug = searchParams.get("preview");
  if (previewSlug) {
    // Detailed case studies belong to the Case studies section of the nav.
    document.querySelector('.main-nav a[href="work.html"]')?.removeAttribute("aria-current");
    document.querySelector('.main-nav a[href="case-studies.html"]')?.setAttribute("aria-current", "page");
  }
  const previewDataSources = {
    "dominos-address-fix": "assets/portfolio-migration/projects/dominos-address-fix/case-study-data.js",
    "hongs-kitchen-dine-in-takeaway": "assets/hk-migration/projects/hongs-kitchen-dine-in-takeaway/case-study-data.js?v=20",
    "windows-ai-personalization": "assets/case-studies/06-windows-ai-personalization/case-study-data.js?v=25",
    "microsoft-family": "assets/case-studies/01-family-mobile-rearchitecture/case-study-data.js",
    "family-reporting": "assets/case-studies/03-family-reporting-mailers/case-study-data.js",
    "windows-motion": "assets/case-studies/08-windows-oobe-hello-motion/case-study-data.js",
    "ai-design-tooling": "assets/case-studies/12-ai-design-tooling/case-study-data.js?v=11",
  };
  const title = projectPage.querySelector("[data-project-title]");
  const category = projectPage.querySelector("[data-project-category]");
  const year = projectPage.querySelector("[data-project-year]");
  const tagline = projectPage.querySelector("[data-project-tagline]");
  const intro = projectPage.querySelector("[data-project-intro]");
  const artwork = projectPage.querySelector("[data-project-artwork]");
  const sampleStory = projectPage.querySelector(".project-story--sample");
  const caseStudyStory = projectPage.querySelector("[data-case-study-story]");
  const previewStatus = document.querySelector("[data-preview-unavailable]");

  const showPreviewMessage = (label, message) => {
    projectPage.hidden = true;
    previewStatus.hidden = false;
    previewStatus.querySelector(".section-label").textContent = label;
    previewStatus.querySelector("h1").textContent = message;
    document.title = `${label} | Kapil Gopinathan`;
  };

  const createTextElement = (tagName, className, text) => {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    element.textContent = text;
    return element;
  };

  // Hero film: muted autoplay loop (paused for reduced motion), with mute and pause buttons.
  const createHeroVideo = (hero) => {
    // Click-to-play film: the cover frame shows until the visitor presses play.
    const wrap = document.createElement("div");
    wrap.className = "hero-video is-idle";
    const video = document.createElement("video");
    video.className = "hero-video__media";
    video.src = hero.video;
    if (hero.poster) video.poster = hero.poster;
    video.playsInline = true;
    video.preload = "metadata";
    video.setAttribute("aria-label", hero.videoLabel ?? hero.alt ?? "");

    const formatTime = (seconds) => {
      const total = Math.max(0, Math.floor(seconds || 0));
      return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
    };
    const playIcon = '<svg class="sc-icon-play" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4.5v11l9-5.5z"></path></svg>';

    const startButton = document.createElement("button");
    startButton.type = "button";
    startButton.className = "hero-video__start";
    startButton.setAttribute("aria-label", "Play film");
    startButton.innerHTML = `<span class="hero-video__start-icon">${playIcon}</span><span class="hero-video__start-label">PLAY FILM</span>`;

    const bar = document.createElement("div");
    bar.className = "hero-video__bar";
    const seek = document.createElement("input");
    seek.type = "range";
    seek.className = "hero-video__seek";
    seek.min = "0";
    seek.max = "0";
    seek.step = "any";
    seek.value = "0";
    seek.setAttribute("aria-label", "Film position");
    const time = document.createElement("span");
    time.className = "hero-video__time";
    time.setAttribute("aria-hidden", "true");
    time.textContent = "0:00 / 0:00";

    const soundButton = document.createElement("button");
    soundButton.type = "button";
    soundButton.className = "sc-round hero-video__button";
    soundButton.innerHTML = '<svg class="sc-icon-muted" viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 8v4h3l4 3.5v-11l-4 3.5zM13.5 8l4 4M17.5 8l-4 4"></path></svg><svg class="sc-icon-sound" viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 8v4h3l4 3.5v-11l-4 3.5zM13.5 7.5a3.5 3.5 0 0 1 0 5M15.5 5.5a6.5 6.5 0 0 1 0 9"></path></svg>';
    const playButton = document.createElement("button");
    playButton.type = "button";
    playButton.className = "sc-round hero-video__button";
    playButton.innerHTML = `<svg class="sc-icon-pause" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5v10M13 5v10"></path></svg>${playIcon}`;

    let scrubbing = false;
    let hideTimer = 0;
    const syncSound = () => {
      const on = !video.muted;
      soundButton.classList.toggle("is-sound-on", on);
      soundButton.setAttribute("aria-pressed", String(on));
      soundButton.setAttribute("aria-label", on ? "Mute film" : "Unmute film");
    };
    const syncPlay = () => {
      const paused = video.paused;
      playButton.classList.toggle("is-paused", paused);
      playButton.setAttribute("aria-label", paused ? "Play film" : "Pause film");
      wrap.classList.toggle("is-playing", !paused);
    };
    const syncTime = () => {
      const duration = Number.isFinite(video.duration) ? video.duration : 0;
      const current = scrubbing ? Number(seek.value) : video.currentTime;
      seek.max = String(duration);
      if (!scrubbing) seek.value = String(current);
      seek.style.setProperty("--progress", duration ? `${(current / duration) * 100}%` : "0%");
      seek.setAttribute("aria-valuetext", `${formatTime(current)} of ${formatTime(duration)}`);
      time.textContent = `${formatTime(current)} / ${formatTime(duration)}`;
      if (duration && wrap.classList.contains("is-idle")) {
        startButton.setAttribute("aria-label", `Play film, ${formatTime(duration)}`);
        startButton.querySelector(".hero-video__start-label").textContent = `PLAY FILM · ${formatTime(duration)}`;
      }
    };
    const showChrome = () => {
      wrap.classList.remove("is-chrome-hidden");
      window.clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => {
        if (!video.paused && !scrubbing && !wrap.contains(document.activeElement)) wrap.classList.add("is-chrome-hidden");
      }, 2500);
    };
    const play = () => video.play().catch(() => {});

    startButton.addEventListener("click", () => {
      wrap.classList.remove("is-idle");
      video.muted = false;
      syncSound();
      play();
      playButton.focus({ preventScroll: true });
      showChrome();
    });
    soundButton.addEventListener("click", () => {
      video.muted = !video.muted;
      syncSound();
    });
    playButton.addEventListener("click", () => (video.paused ? play() : video.pause()));
    video.addEventListener("click", () => {
      if (wrap.classList.contains("is-idle")) return;
      video.paused ? play() : video.pause();
    });

    seek.addEventListener("pointerdown", () => { scrubbing = true; });
    seek.addEventListener("input", () => {
      scrubbing = true;
      video.currentTime = Number(seek.value);
      syncTime();
    });
    const endScrub = () => {
      if (!scrubbing) return;
      scrubbing = false;
      video.currentTime = Number(seek.value);
      syncTime();
    };
    seek.addEventListener("change", endScrub);
    seek.addEventListener("pointerup", endScrub);
    seek.addEventListener("keydown", (event) => {
      const jumps = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 };
      let target = null;
      if (event.key in jumps) target = video.currentTime + jumps[event.key];
      else if (event.key === "Home") target = 0;
      else if (event.key === "End") target = video.duration;
      if (target === null || !Number.isFinite(video.duration)) return;
      event.preventDefault();
      video.currentTime = Math.min(Math.max(target, 0), video.duration);
      syncTime();
    });

    video.addEventListener("play", syncPlay);
    video.addEventListener("pause", syncPlay);
    video.addEventListener("loadedmetadata", syncTime);
    video.addEventListener("durationchange", syncTime);
    video.addEventListener("timeupdate", syncTime);
    video.addEventListener("seeked", syncTime);
    video.addEventListener("ended", () => {
      video.currentTime = 0;
      wrap.classList.add("is-idle");
      syncTime();
    });
    ["pointermove", "pointerdown", "focusin", "keydown"].forEach((type) => wrap.addEventListener(type, showChrome));
    wrap.addEventListener("pointerleave", () => {
      if (!video.paused && !scrubbing) wrap.classList.add("is-chrome-hidden");
    });
    syncSound();
    syncPlay();
    syncTime();

    bar.append(seek, time, soundButton, playButton);
    wrap.append(video, startButton, bar);
    return wrap;
  };

  // Reusable 3D card deck: give an asset `loop: { interval, frames: [{ src, alt, label }] }`.
  // The current frame is the front card; the previous and next peek out behind
  // it on each side. It advances on its own and keeps going after a click.
  const createLoopingFrames = (asset) => {
    const { frames, interval = 4000 } = asset.loop;
    const root = document.createElement("div");
    root.className = "loop-frames";
    root.style.setProperty("--loop-interval", `${interval}ms`);
    // The deck holds the front card's shape; the side cards sit outside it.
    const deck = document.createElement("div");
    deck.className = "loop-frames__deck";
    deck.style.aspectRatio = `${asset.width ?? 16} / ${asset.height ?? 9}`;
    root.setAttribute("role", "group");
    root.setAttribute("aria-roledescription", "slideshow");
    root.setAttribute("aria-label", asset.title);

    const stage = document.createElement("div");
    stage.className = "loop-frames__stage";
    const live = document.createElement("p");
    live.className = "visually-hidden";
    live.setAttribute("aria-live", "polite");

    const cards = [];
    const images = frames.map((frame, index) => {
      const card = document.createElement("div");
      card.className = "loop-frames__card";
      const image = document.createElement("img");
      image.className = "loop-frames__image";
      image.src = frame.src;
      image.alt = frame.alt ?? "";
      image.width = asset.width ?? 1600;
      image.height = asset.height ?? 900;
      image.loading = "lazy";
      image.decoding = "async";
      card.append(image);
      // A side card brings itself to the front when clicked.
      card.addEventListener("click", () => {
        if (index !== current && card.classList.contains("is-side")) go(index);
      });
      stage.append(card);
      cards.push(card);
      return image;
    });
    const tag = createTextElement("span", "loop-frames__tag", "");
    tag.setAttribute("aria-hidden", "true");

    const controls = document.createElement("div");
    controls.className = "loop-frames__controls";
    const bars = frames.map((frame, index) => {
      const bar = document.createElement("button");
      bar.type = "button";
      bar.className = "loop-frames__bar";
      bar.setAttribute("aria-label", `Show step ${index + 1}: ${frame.label ?? ""}`.trim());
      bar.innerHTML = '<span class="loop-frames__fill"></span>';
      controls.append(bar);
      return bar;
    });
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "loop-frames__toggle";
    toggle.innerHTML = '<svg class="loop-frames__icon-pause" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 5v10M13 5v10"></path></svg><svg class="loop-frames__icon-play" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4.5v11l9-5.5z"></path></svg>';
    controls.append(toggle);

    const makeArrow = (direction) => {
      const arrow = document.createElement("button");
      arrow.type = "button";
      arrow.className = `loop-frames__arrow loop-frames__arrow--${direction}`;
      arrow.setAttribute("aria-label", direction === "prev" ? "Previous step" : "Next step");
      arrow.innerHTML = direction === "prev"
        ? '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12 5l-5 5 5 5"></path></svg>'
        : '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 5l5 5-5 5"></path></svg>';
      return arrow;
    };
    const prevArrow = makeArrow("prev");
    const nextArrow = makeArrow("next");
    const counter = createTextElement("p", "loop-frames__counter", "");
    counter.setAttribute("aria-hidden", "true");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = 0;
    let userPaused = reduceMotion;
    let hovered = false;
    let visible = false;
    let timer = 0;
    let started = 0;
    let remaining = interval;

    const running = () => !userPaused && !hovered && visible && frames.length > 1;
    const show = (index, announce = false) => {
      current = (index + frames.length) % frames.length;
      images.forEach((image, i) => image.classList.toggle("is-active", i === current));
      const count = frames.length;
      cards.forEach((card, i) => {
        // Position relative to the front card, wrapping round: -1 left, +1 right.
        let offset = (i - current + count) % count;
        if (offset > count / 2) offset -= count;
        card.dataset.offset = String(Math.max(-2, Math.min(2, offset)));
        card.classList.toggle("is-front", offset === 0);
        card.classList.toggle("is-side", Math.abs(offset) === 1);
        card.setAttribute("aria-hidden", offset === 0 ? "false" : "true");
      });
      counter.textContent = `${current + 1} / ${count}`;
      bars.forEach((bar, i) => {
        bar.classList.toggle("is-done", i < current);
        bar.classList.toggle("is-active", i === current);
        bar.setAttribute("aria-current", i === current ? "step" : "false");
        // Restart the fill animation on the active bar.
        const fill = bar.firstElementChild;
        fill.style.animation = "none";
        void fill.offsetWidth;
        fill.style.animation = "";
      });
      const label = frames[current].label;
      tag.textContent = label ? `${current + 1} · ${label}` : `${current + 1} / ${frames.length}`;
      if (announce) live.textContent = `Step ${current + 1} of ${frames.length}${label ? `: ${label}` : ""}`;
      remaining = interval;
    };
    const schedule = () => {
      window.clearTimeout(timer);
      root.classList.toggle("is-running", running());
      if (!running()) return;
      started = performance.now();
      timer = window.setTimeout(() => {
        show(current + 1);
        schedule();
      }, remaining);
    };
    const hold = () => {
      if (root.classList.contains("is-running")) remaining = Math.max(0, remaining - (performance.now() - started));
      window.clearTimeout(timer);
      root.classList.remove("is-running");
    };
    const syncToggle = () => {
      toggle.classList.toggle("is-paused", userPaused);
      toggle.setAttribute("aria-label", userPaused ? "Play slideshow" : "Pause slideshow");
    };

    bars.forEach((bar, index) => bar.addEventListener("click", () => {
      hold();
      show(index, true);
      schedule();
    }));
    toggle.addEventListener("click", () => {
      userPaused = !userPaused;
      syncToggle();
      if (userPaused) hold();
      else schedule();
    });
    const go = (index) => {
      hold();
      show(index, true);
      schedule();
    };
    prevArrow.addEventListener("click", () => go(current - 1));
    nextArrow.addEventListener("click", () => go(current + 1));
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
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(current + (dx < 0 ? 1 : -1));
    });
    stage.addEventListener("pointercancel", () => { swipeStart = null; });
    root.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") { event.preventDefault(); go(current + 1); bars[current].focus(); }
      if (event.key === "ArrowLeft") { event.preventDefault(); go(current - 1); bars[current].focus(); }
    });
    root.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "mouse") return;
      hovered = true;
      hold();
    });
    root.addEventListener("pointerleave", () => {
      if (!hovered) return;
      hovered = false;
      schedule();
    });
    root.addEventListener("focusin", () => { hovered = true; hold(); });
    root.addEventListener("focusout", (event) => {
      if (root.contains(event.relatedTarget)) return;
      hovered = false;
      schedule();
    });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        const nowVisible = entries.some((entry) => entry.isIntersecting);
        if (nowVisible === visible) return;
        visible = nowVisible;
        if (visible) schedule();
        else hold();
      }, { threshold: 0.4 }).observe(root);
    } else {
      visible = true;
    }

    show(0);
    syncToggle();
    schedule();
    deck.append(stage, tag, prevArrow, nextArrow, controls);
    root.append(deck, counter, live);
    return root;
  };

  // Before/after as a 3-card deck: give an asset `compare: { before: {src, alt}, after: {src, alt} }`.
  // The front card dissolves between old and new; the tilted side cards hold each one.
  // "Compare side by side" (or a click on the deck) unfolds the side cards into a full-screen view
  // with a linked magnifier: the same spot is enlarged on both images.
  const createCompareSlider = (asset) => {
    const { before, after } = asset.compare;
    const width = asset.width ?? 1600;
    const height = asset.height ?? 900;
    const beforeLabel = before.label ?? "Old";
    const afterLabel = after.label ?? "New";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
    const duration = 720;
    const sideTilt = 40;
    const sidePerspective = 1200;

    const makeImage = (image, className, lazy = true) => {
      const element = document.createElement("img");
      element.className = className;
      element.src = image.src;
      element.alt = image.alt ?? "";
      element.width = width;
      element.height = height;
      if (lazy) element.loading = "lazy";
      element.decoding = "async";
      element.draggable = false;
      return element;
    };

    const root = document.createElement("div");
    root.className = "compare-deck";
    const deck = document.createElement("div");
    deck.className = "compare-deck__deck";

    const makeSide = (image, side) => {
      const wrap = document.createElement("div");
      wrap.className = `compare-deck__side compare-deck__side--${side}`;
      wrap.style.aspectRatio = `${width} / ${height}`;
      const card = document.createElement("div");
      card.className = "compare-deck__side-card";
      card.append(makeImage({ ...image, alt: "" }, "compare-deck__side-image"));
      wrap.append(card);
      wrap.setAttribute("aria-hidden", "true");
      return wrap;
    };
    const beforeSide = makeSide(before, "before");
    const afterSide = makeSide(after, "after");

    const hero = document.createElement("div");
    hero.className = "compare-deck__hero";
    hero.style.aspectRatio = `${width} / ${height}`;
    const heroBefore = makeImage(before, "compare-deck__hero-image compare-deck__hero-image--before");
    const heroAfter = makeImage(after, "compare-deck__hero-image compare-deck__hero-image--after");
    const pills = document.createElement("div");
    pills.className = "compare-deck__pills";
    pills.setAttribute("aria-hidden", "true");
    pills.append(
      createTextElement("span", "compare-deck__pill compare-deck__pill--before", beforeLabel),
      createTextElement("span", "compare-deck__pill compare-deck__pill--after", afterLabel),
    );
    hero.append(heroBefore, heroAfter, pills);
    deck.append(beforeSide, afterSide, hero);

    const openButton = document.createElement("button");
    openButton.type = "button";
    openButton.className = "compare-deck__open";
    openButton.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2.5" y="5" width="6.5" height="10" rx="1.5"></rect><rect x="11" y="5" width="6.5" height="10" rx="1.5"></rect></svg><span>Compare side by side</span>';
    root.append(deck, openButton);

    // ----- Side-by-side view -----
    let overlay = null;
    let isOpen = false;
    let busy = false;
    let pushedHistory = false;
    const zoom = 2;

    const buildOverlay = () => {
      const view = document.createElement("div");
      view.className = "compare-view";
      view.setAttribute("role", "dialog");
      view.setAttribute("aria-modal", "true");
      view.setAttribute("aria-label", `${asset.title ?? "Before and after"}: ${beforeLabel.toLowerCase()} and ${afterLabel.toLowerCase()} side by side`);

      const backdrop = document.createElement("div");
      backdrop.className = "compare-view__backdrop";
      const stage = document.createElement("div");
      stage.className = "compare-view__stage";

      const makePane = (image, label, side) => {
        const pane = document.createElement("figure");
        pane.className = `compare-view__pane compare-view__pane--${side}`;
        const frame = document.createElement("div");
        frame.className = "compare-view__frame";
        frame.style.aspectRatio = `${width} / ${height}`;
        const clip = document.createElement("div");
        clip.className = "compare-view__clip";
        clip.append(makeImage(image, "compare-view__image", false));
        const lens = document.createElement("div");
        lens.className = "compare-view__lens";
        lens.setAttribute("aria-hidden", "true");
        lens.style.backgroundImage = `url("${image.src}")`;
        frame.append(clip, lens);
        const caption = createTextElement("figcaption", "compare-view__label", label);
        pane.append(frame, caption);
        return { pane, frame, lens, caption };
      };
      const panes = [makePane(before, beforeLabel, "before"), makePane(after, afterLabel, "after")];
      panes.forEach(({ pane }) => stage.append(pane));

      const tools = document.createElement("div");
      tools.className = "compare-view__tools";
      const makeTool = (className, label, svg) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = `compare-view__tool ${className}`;
        button.setAttribute("aria-label", label);
        button.innerHTML = `<svg viewBox="0 0 20 20" aria-hidden="true">${svg}</svg>`;
        return button;
      };
      const close = makeTool("compare-view__tool--close", "Close side by side view", '<path d="M5.5 5.5l9 9M14.5 5.5l-9 9"></path>');
      tools.append(close);

      const hint = createTextElement("p", "compare-view__hint", "");
      view.append(backdrop, stage, tools, hint);

      // Synced magnifiers at 2×: the same spot is enlarged on both images at once,
      // wherever the pointer (or finger) is on either of them.
      const showLens = (point) => {
        panes.forEach(({ frame, lens }) => {
          lens.classList.add("is-active");
          const box = frame.getBoundingClientRect();
          const size = lens.offsetWidth || 160;
          const x = point.x * box.width;
          const y = point.y * box.height;
          // Under a finger, the lens floats above it so the finger doesn't cover what it shows.
          const lift = point.touch ? size * 0.85 : 0;
          lens.style.transform = `translate(${x - size / 2}px, ${y - size / 2 - lift}px)`;
          lens.style.backgroundSize = `${box.width * zoom}px ${box.height * zoom}px`;
          lens.style.backgroundPosition = `${size / 2 - x * zoom}px ${size / 2 - y * zoom}px`;
        });
        view.classList.add("is-inspecting");
      };
      const hideLens = () => {
        view.classList.remove("is-inspecting");
      };
      panes.forEach(({ frame }, index) => {
        const pointFrom = (event) => {
          const box = frame.getBoundingClientRect();
          return {
            x: Math.min(1, Math.max(0, (event.clientX - box.left) / box.width)),
            y: Math.min(1, Math.max(0, (event.clientY - box.top) / box.height)),
            touch: event.pointerType !== "mouse",
            index,
          };
        };
        frame.addEventListener("pointerdown", (event) => {
          if (event.pointerType === "mouse") return;
          try { frame.setPointerCapture(event.pointerId); } catch { /* capture is a nicety */ }
          event.preventDefault();
          showLens(pointFrom(event));
        });
        frame.addEventListener("pointermove", (event) => {
          if (busy) return;
          if (event.pointerType === "mouse" || frame.hasPointerCapture(event.pointerId)) showLens(pointFrom(event));
        });
        frame.addEventListener("pointerleave", (event) => { if (event.pointerType === "mouse") hideLens(); });
        frame.addEventListener("pointerup", (event) => { if (event.pointerType !== "mouse") hideLens(); });
        frame.addEventListener("pointercancel", hideLens);
      });
      close.addEventListener("click", () => requestClose());

      // A click anywhere that isn't an image or a control takes you back to the page.
      view.addEventListener("click", (event) => {
        if (event.target.closest(".compare-view__frame, .compare-view__tools")) return;
        requestClose();
      });
      view.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          requestClose();
        } else if (event.key === "Tab") {
          const focusable = [...view.querySelectorAll("button:not(:disabled)")];
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
          else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
        }
      });

      const isTouch = window.matchMedia("(hover: none)").matches;
      hint.textContent = isTouch ? "Touch and drag on an image to magnify the same spot on both" : "Point at an image to magnify the same spot on both";
      return { view, backdrop, panes, tools, hint, close };
    };

    // Where a pane starts (or ends) its flight: exactly on its tilted side card.
    const sideTransform = (frame, sideWrap, side) => {
      const finalBox = frame.getBoundingClientRect();
      const sideBox = sideWrap.getBoundingClientRect();
      const scale = sideBox.width / finalBox.width;
      const dx = sideBox.left - finalBox.left;
      const dy = sideBox.top - finalBox.top;
      const w = frame.offsetWidth;
      const h = frame.offsetHeight;
      const pivotX = side === "before" ? 0 : w;
      const tilt = side === "before" ? -sideTilt : sideTilt;
      return `translate(${dx}px, ${dy}px) scale(${scale}) translate(${pivotX}px, ${h / 2}px) perspective(${sidePerspective / scale}px) rotateY(${tilt}deg) translate(${-pivotX}px, ${-h / 2}px)`;
    };

    const lockScroll = (lock) => {
      const html = document.documentElement;
      if (lock) {
        const gap = window.innerWidth - html.clientWidth;
        html.style.overflow = "hidden";
        if (gap > 0) html.style.paddingRight = `${gap}px`;
      } else {
        html.style.overflow = "";
        html.style.paddingRight = "";
      }
    };

    const animateView = (parts, opening) => {
      const { view, backdrop, panes, tools, hint } = parts;
      const run = (element, frames, options) => {
        const animation = element.animate(frames, { duration, easing: ease, fill: "both", ...options });
        return animation.finished.catch(() => {});
      };
      if (reduceMotion) {
        return run(view, opening ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: "ease" });
      }
      const sides = [[beforeSide, "before"], [afterSide, "after"]];
      const flights = panes.map(({ frame }, index) => {
        const [sideWrap, side] = sides[index];
        // Starts as the frosted side card and clears as it turns to face you.
        const from = { transform: sideTransform(frame, sideWrap, side), opacity: 0.6, filter: "blur(3px) saturate(0.4)" };
        const to = { transform: "none", opacity: 1, filter: "none" };
        return run(frame, opening ? [from, { opacity: 1, filter: "none", offset: 0.55 }, to] : [to, { opacity: 1, filter: "none", offset: 0.45 }, from]);
      });
      const heroBack = { transform: `perspective(${sidePerspective}px) translateZ(-280px)`, opacity: 0 };
      const heroHome = { transform: "none", opacity: 1 };
      const heroMove = opening
        ? run(hero, [heroHome, heroBack], { duration: 380 })
        : run(hero, [heroBack, heroHome], { duration: 420, delay: duration - 420 });
      const fade = opening
        ? run(backdrop, [{ opacity: 0 }, { opacity: 1 }], { duration: 520, easing: "ease-out" })
        : run(backdrop, [{ opacity: 1 }, { opacity: 0 }], { duration: 560, delay: 120, easing: "ease-in" });
      const chrome = [tools, hint, ...panes.map(({ caption }) => caption)].map((element) => (opening
        ? run(element, [{ opacity: 0 }, { opacity: 1 }], { duration: 240, delay: duration - 260, easing: "ease-out" })
        : run(element, [{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: "ease-in" })));
      return Promise.all([...flights, heroMove, fade, ...chrome]);
    };

    const open = async () => {
      if (isOpen || busy) return;
      busy = true;
      isOpen = true;
      lockScroll(true);
      overlay = buildOverlay();
      overlay.view.style.visibility = "hidden";
      document.body.append(overlay.view);
      // The images are already cached from the deck; wait for them to decode so they fly in drawn, not blank.
      await Promise.race([
        Promise.all([...overlay.view.querySelectorAll("img")].map((image) => image.decode().catch(() => {}))),
        new Promise((resolve) => { window.setTimeout(resolve, 400); }),
      ]);
      overlay.view.style.visibility = "";
      root.classList.add("is-open");
      if (!reduceMotion) [beforeSide, afterSide].forEach((side) => { side.style.visibility = "hidden"; });
      try {
        history.pushState({ ...(history.state ?? {}), compareView: true }, "");
        pushedHistory = true;
      } catch { pushedHistory = false; }
      const finished = animateView(overlay, true);
      overlay.close.focus({ preventScroll: true });
      await finished;
      busy = false;
    };

    const finishClose = async () => {
      if (!isOpen || !overlay) return;
      busy = true;
      const parts = overlay;
      parts.view.classList.remove("is-inspecting");
      await animateView(parts, false);
      parts.view.remove();
      [beforeSide, afterSide].forEach((side) => { side.style.visibility = ""; });
      hero.getAnimations().forEach((animation) => animation.cancel());
      root.classList.remove("is-open");
      lockScroll(false);
      overlay = null;
      isOpen = false;
      busy = false;
      openButton.focus({ preventScroll: true });
    };

    // Closing goes through history, so the phone's back gesture and the ✕ do the same thing.
    const requestClose = () => {
      if (!isOpen || busy) return;
      if (pushedHistory) {
        pushedHistory = false;
        history.back();
      } else {
        finishClose();
      }
    };
    window.addEventListener("popstate", () => {
      if (!isOpen) return;
      pushedHistory = false;
      if (busy) {
        // Back pressed mid-opening: close as soon as the opening lands.
        const wait = () => (busy ? requestAnimationFrame(wait) : finishClose());
        wait();
      } else {
        finishClose();
      }
    });

    openButton.addEventListener("click", open);
    deck.addEventListener("click", open);
    return root;
  };

  // Pop-up password screen for a locked card, styled like the case-lock page.
  // The right password (the shared case-study one) unlocks for the tab session; email stays as the fallback.
  let accessDialog;
  const openAccessDialog = (asset, opener, onUnlock) => {
    const { subject, dialogTitle, dialogText, items = [] } = asset.locked;
    if (!accessDialog) {
      accessDialog = document.createElement("dialog");
      accessDialog.className = "access-dialog";
      accessDialog.setAttribute("aria-labelledby", "access-dialog-title");
      accessDialog.innerHTML = `
        <button class="access-dialog__close" type="button" aria-label="Close">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" /></svg>
        </button>
        <div class="case-lock__inner">
          <p class="section-label case-lock__label">${KEY_ICON} SHARED ON REQUEST</p>
          <h2 class="case-lock__title access-dialog__title" id="access-dialog-title"></h2>
          <p class="case-lock__text access-dialog__text"></p>
          <form class="case-lock__form" novalidate>
            <label class="case-lock__field-label" for="access-dialog-password">Password</label>
            <div class="case-lock__row">
              <input class="case-lock__input" id="access-dialog-password" name="password" type="password" autocomplete="current-password" required aria-describedby="access-dialog-error" />
              <button class="case-lock__submit" type="submit">UNLOCK ${KEY_ICON}</button>
            </div>
            <p class="case-lock__error" id="access-dialog-error" aria-live="polite"></p>
          </form>
          <p class="case-lock__help access-dialog__help">Don’t have the password? <a>Email me</a> and I’ll share it.</p>
        </div>`;
      document.body.append(accessDialog);
      accessDialog.querySelector(".access-dialog__close").addEventListener("click", () => accessDialog.close());
      // A click on the dimmed backdrop (outside the panel) closes it too.
      accessDialog.addEventListener("click", (event) => {
        if (event.target === accessDialog) accessDialog.close();
      });
      const input = accessDialog.querySelector("input");
      input.addEventListener("input", () => {
        input.removeAttribute("aria-invalid");
        accessDialog.querySelector(".case-lock__error").textContent = "";
      });
      accessDialog.querySelector("form").addEventListener("submit", async (event) => {
        event.preventDefault();
        const error = accessDialog.querySelector(".case-lock__error");
        const value = input.value.trim();
        if (!value) {
          error.textContent = "Enter the password to continue.";
          input.setAttribute("aria-invalid", "true");
          input.focus();
          return;
        }
        if ((await sha256Hex(value)) !== CASE_STUDY_PASSWORD_HASH) {
          error.textContent = "That password isn’t right. Try again.";
          input.setAttribute("aria-invalid", "true");
          input.select();
          return;
        }
        try {
          sessionStorage.setItem(CASE_STUDY_UNLOCK_KEY, CASE_STUDY_PASSWORD_HASH);
        } catch {
          // Private mode: the unlock lasts for this page only.
        }
        input.value = "";
        // Swap the content in straight away rather than waiting for the close event,
        // which some browsers delay (e.g. in background tabs).
        const done = accessDialog.onUnlock;
        accessDialog.onUnlock = null;
        accessDialog.unlocked = true;
        accessDialog.close();
        document.documentElement.classList.remove("has-dialog");
        if (done) done();
      });
      accessDialog.addEventListener("close", () => {
        document.documentElement.classList.remove("has-dialog");
        if (accessDialog.unlocked) accessDialog.unlocked = false;
        else accessDialog.opener?.focus();
      });
    }

    accessDialog.opener = opener;
    accessDialog.onUnlock = onUnlock;
    accessDialog.querySelector(".access-dialog__title").textContent = dialogTitle ?? subject ?? "Shared on request";
    accessDialog.querySelector(".access-dialog__text").textContent =
      dialogText ?? `${items.length ? `${items.join(" and ")} aren’t public yet.` : "This work isn’t public yet."} Enter the password to view them here.`;
    accessDialog.querySelector(".access-dialog__help a").href =
      `mailto:kapilgnathan@gmail.com${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
    const input = accessDialog.querySelector("input");
    input.value = "";
    input.removeAttribute("aria-invalid");
    accessDialog.querySelector(".case-lock__error").textContent = "";
    document.documentElement.classList.add("has-dialog");
    accessDialog.showModal();
    input.focus();
  };

  // Locked card: work shared on request instead of shown. Follows the site's case-lock screen.
  const KEY_ICON =
    '<svg class="case-lock__key" viewBox="0 0 20 20" aria-hidden="true"><circle cx="6.5" cy="10" r="3.5" /><path d="M10 10h8M15 10v3M17.5 10v2" /></svg>';
  const createLockedCard = (asset) => {
    const { message = "This deeper cut is shared on request.", items = [], prompt, subject, logo } = asset.locked;
    const card = document.createElement("div");
    card.className = logo ? "locked-card locked-card--logo" : "locked-card";

    const label = document.createElement("p");
    label.className = "section-label locked-card__label";
    label.innerHTML = KEY_ICON;
    label.append(document.createTextNode(" SHARED ON REQUEST"));
    card.append(label, createTextElement("p", "locked-card__title", message));

    if (items.length) {
      const list = document.createElement("ul");
      list.className = "locked-card__items";
      list.setAttribute("aria-label", "Included");
      items.forEach((item) => list.append(createTextElement("li", "", item)));
      card.append(list);
    }

    const actions = document.createElement("div");
    actions.className = "locked-card__actions";
    const link = document.createElement("button");
    link.type = "button";
    link.className = "locked-card__button";
    link.append(document.createTextNode("REQUEST ACCESS "));
    const arrow = createTextElement("span", "locked-card__arrow", "↗");
    arrow.setAttribute("aria-hidden", "true");
    link.append(arrow);
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", () => {
      openAccessDialog(asset, link, () => {
        // Swap the locked card for the material it stood in for.
        const figure = card.closest("figure");
        const unlocked = createAssetPlaceholder(asset);
        figure.replaceWith(unlocked);
        unlocked.setAttribute("tabindex", "-1");
        unlocked.focus({ preventScroll: true });
        unlocked.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
    actions.append(link);
    if (prompt) actions.append(createTextElement("p", "locked-card__help", prompt));
    card.append(actions);
    if (logo) {
      // Decorative brand mark; the case study title already names the client.
      const mark = document.createElement("img");
      mark.className = "locked-card__logo";
      mark.src = logo;
      mark.alt = "";
      mark.setAttribute("aria-hidden", "true");
      mark.loading = "lazy";
      mark.decoding = "async";
      card.append(mark);
    }
    return card;
  };

  // An outcome figure whose digits roll like an odometer; the evidence qualifier sits right under it.
  const createOdometerValue = (display, qualifier) => {
    const value = document.createElement("p");
    value.className = "flagship-outcome-card__value";
    value.append(createTextElement("span", "visually-hidden", qualifier ? `${display}, ${qualifier.toLowerCase()}` : display));

    const odometer = document.createElement("span");
    odometer.className = "odometer";
    odometer.setAttribute("aria-hidden", "true");
    let column = 0;
    [...display].forEach((char) => {
      if (!/\d/.test(char)) {
        odometer.append(createTextElement("span", "odometer__char", char));
        return;
      }
      const digit = document.createElement("span");
      digit.className = "odometer__digit";
      const strip = document.createElement("span");
      strip.className = "odometer__strip";
      // Two full turns of 0–9, then the target, so every column visibly spins.
      const stop = 20 + Number(char);
      strip.style.setProperty("--odometer-stop", stop);
      strip.style.setProperty("--odometer-column", column);
      for (let n = 0; n <= stop; n += 1) strip.append(createTextElement("span", "", String(n % 10)));
      digit.append(strip);
      odometer.append(digit);
      column += 1;
    });
    value.append(odometer);
    if (qualifier) {
      const tag = createTextElement("span", "flagship-outcome-card__qualifier", qualifier);
      tag.setAttribute("aria-hidden", "true");
      value.append(tag);
    }
    return value;
  };

  // Rolls each outcome figure once, when its card comes up past the lower fifth of the screen.
  // Cards side by side arrive together (and stagger); stacked on phones, each rolls as it arrives.
  const watchOutcomeCount = (grid) => {
    const cards = [...grid.children];
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cards.forEach((card) => card.classList.add("is-counted"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-counted");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -20% 0px" });
    cards.forEach((card) => observer.observe(card));
  };

  // A drawn phone (rim, side buttons, island) around one screen; the screen takes the image's own ratio.
  const createPhone = (screen, index, island) => {
    const phone = document.createElement("div");
    phone.className = "phone";
    ["action", "vol-up", "vol-down", "power"].forEach((name) => {
      const button = document.createElement("span");
      button.className = `phone__button phone__button--${name}`;
      button.setAttribute("aria-hidden", "true");
      phone.append(button);
    });
    const display = document.createElement("div");
    display.className = "phone__screen";
    display.style.aspectRatio = `${screen.width ?? 1179} / ${screen.height ?? 2556}`;
    if (screen.src) {
      const image = document.createElement("img");
      image.className = "phone__image";
      image.src = screen.src;
      image.alt = screen.alt || screen.caption || `Screen ${index + 1}`;
      image.width = screen.width ?? 1179;
      image.height = screen.height ?? 2556;
      image.loading = "lazy";
      image.decoding = "async";
      display.append(image);
    } else {
      display.classList.add("phone__screen--empty");
      display.setAttribute("aria-hidden", "true");
      display.append(
        createTextElement("span", "phone__empty-number", String(index + 1).padStart(2, "0")),
        createTextElement("span", "phone__empty-text", "Screen pending"),
      );
    }
    // Motion layers sit over the still image; reduced motion keeps the still.
    const motion = screen.motion;
    if (motion?.type === "scroll") {
      phone.dataset.motion = "scroll";
      phone.dataset.duration = motion.duration ?? 9000;
      const layer = document.createElement("div");
      layer.className = "phone__motion phone__motion--scroll";
      layer.setAttribute("aria-hidden", "true");
      const long = document.createElement("img");
      long.src = motion.src;
      long.alt = "";
      long.loading = "lazy";
      long.decoding = "async";
      const viewport = screen.height ?? 800;
      long.style.setProperty("--scroll-end", `${(-(motion.height - viewport) / motion.height) * 100}%`);
      layer.append(long);
      display.append(layer);
    } else if (motion?.type === "sheet") {
      phone.dataset.motion = "sheet";
      phone.dataset.duration = motion.duration ?? 6000;
      const layer = document.createElement("div");
      layer.className = "phone__motion phone__motion--sheet";
      layer.setAttribute("aria-hidden", "true");
      const base = document.createElement("img");
      base.className = "phone__sheet-base";
      base.src = motion.base;
      base.alt = "";
      base.loading = "lazy";
      const dim = document.createElement("span");
      dim.className = "phone__sheet-dim";
      const sheet = document.createElement("img");
      sheet.className = "phone__sheet";
      sheet.src = motion.sheet;
      sheet.alt = "";
      sheet.loading = "lazy";
      layer.append(base, dim, sheet);
      if (motion.tap) {
        const tap = document.createElement("span");
        tap.className = "phone__tap";
        tap.style.left = `${motion.tap[0]}%`;
        tap.style.top = `${motion.tap[1]}%`;
        layer.append(tap);
      }
      display.append(layer);
    }
    if (island) {
      const pill = document.createElement("span");
      pill.className = "phone__island";
      pill.setAttribute("aria-hidden", "true");
      display.append(pill);
    }
    phone.append(display);
    return phone;
  };

  const createScreenList = (screens, island) => {
    const list = document.createElement("ol");
    list.className = "screen-row";
    list.style.setProperty("--screen-count", screens.length);
    screens.forEach((screen, index) => {
      const item = document.createElement("li");
      item.className = "screen-row__item";
      const caption = document.createElement("p");
      caption.className = "screen-row__caption";
      caption.append(createTextElement("span", "screen-row__number", String(index + 1).padStart(2, "0")), document.createTextNode(screen.caption ?? ""));
      item.append(createPhone(screen, index, island), caption);
      list.append(item);
    });
    return list;
  };

  // One row of phones, or several sets of phones paged with the slideshow's arrow controls.
  const createScreenRow = (asset) => {
    const fragment = document.createDocumentFragment();
    const island = asset.island !== false;
    const sets = asset.sets ?? [{ label: asset.label ?? "Key screens", screens: asset.screens }];
    const head = document.createElement("div");
    head.className = "screen-row__head";
    const label = createTextElement("p", "section-label screen-row__label", "");
    label.setAttribute("aria-live", "polite");
    head.append(label);
    fragment.append(head);

    const panels = sets.map((set, index) => {
      const panel = createScreenList(set.screens, island);
      panel.hidden = index !== 0;
      panel.setAttribute("aria-label", `${asset.title}: ${set.label}`);
      fragment.append(panel);
      return panel;
    });

    const setLabel = (index) => {
      label.textContent = `${asset.title} · ${sets[index].label}`;
    };
    setLabel(0);

    // Plays the phones of the visible set one at a time, in order, while the row is on screen.
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let activePanel = panels[0];
    let step = 0;
    let stepTimer = 0;
    let inView = false;
    let hovered = false;
    const clearSteps = () => {
      window.clearTimeout(stepTimer);
      panels.forEach((panel) => panel.querySelectorAll(".is-playing").forEach((item) => item.classList.remove("is-playing")));
    };
    const playStep = (index) => {
      clearSteps();
      const items = Array.from(activePanel.children);
      step = index % items.length;
      const item = items[step];
      const duration = Number(item.querySelector(".phone")?.dataset.duration ?? 3200);
      item.style.setProperty("--play-duration", `${duration}ms`);
      void item.offsetWidth;
      item.classList.add("is-playing");
      stepTimer = window.setTimeout(() => playStep(step + 1), duration);
    };
    const update = () => {
      if (inView && !hovered && !reduceMotion.matches) playStep(step);
      else clearSteps();
    };
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === activePanel) inView = entry.isIntersecting;
        });
        update();
      },
      { threshold: 0.35 },
    );
    panels.forEach((panel) => {
      observer.observe(panel);
      panel.addEventListener("mouseenter", () => {
        hovered = true;
        update();
      });
      panel.addEventListener("mouseleave", () => {
        hovered = false;
        update();
      });
    });
    reduceMotion.addEventListener?.("change", update);
    const switchPanel = (panel) => {
      activePanel = panel;
      step = 0;
      const box = panel.getBoundingClientRect();
      inView = box.bottom > 0 && box.top < window.innerHeight;
      update();
    };

    if (sets.length < 2) return fragment;

    const controls = document.createElement("div");
    controls.className = "flagship-carousel__controls screen-row__controls";
    const previous = createTextElement("button", "flagship-carousel__button", "←");
    previous.type = "button";
    previous.setAttribute("aria-label", `Previous ${asset.title.toLowerCase()} flow`);
    const status = createTextElement("span", "flagship-carousel__status", "");
    const next = createTextElement("button", "flagship-carousel__button", "→");
    next.type = "button";
    next.setAttribute("aria-label", `Next ${asset.title.toLowerCase()} flow`);
    controls.append(previous, status, next);
    head.append(controls);

    let current = 0;
    const show = (index, direction) => {
      current = (index + panels.length) % panels.length;
      panels.forEach((panel, panelIndex) => {
        panel.hidden = panelIndex !== current;
        if (panelIndex === current) panel.dataset.direction = direction;
      });
      panels[current].scrollLeft = 0;
      status.textContent = `${String(current + 1).padStart(2, "0")} / ${String(panels.length).padStart(2, "0")}`;
      setLabel(current);
      if (direction) switchPanel(panels[current]);
    };
    show(0, "");
    previous.addEventListener("click", () => show(current - 1, "previous"));
    next.addEventListener("click", () => show(current + 1, "next"));
    return fragment;
  };

  const createAssetPlaceholder = (asset) => {
    // Once unlocked, a locked card shows the material it stood in for.
    if (asset.locked?.content && isCaseStudyUnlocked()) {
      const unlocked = document.createElement("div");
      unlocked.className = "flagship-unlocked";
      unlocked.dataset.assetId = asset.id;
      asset.locked.content.forEach((item) => unlocked.append(createAssetPlaceholder(item)));
      return unlocked;
    }
    const figure = document.createElement("figure");
    figure.className = asset.screens || asset.sets
      ? "project-story-figure flagship-screens"
      : asset.slides
      ? "project-story-figure flagship-carousel"
      : asset.locked
      ? "project-story-figure flagship-locked"
      : asset.src || asset.compare || asset.loop || asset.video
      ? "project-story-figure flagship-artwork"
      : "project-story-figure flagship-artwork-placeholder";
    figure.dataset.assetId = asset.id;

    if (asset.slides) {
      const viewport = document.createElement("div");
      viewport.className = "flagship-carousel__viewport";

      const track = document.createElement("div");
      track.className = "flagship-carousel__track";

      asset.slides.forEach((slide, index) => {
        const panel = document.createElement("article");
        panel.className = "flagship-carousel__slide";
        panel.hidden = index !== 0;

        let image;
        if (slide.src) {
          image = document.createElement("img");
          image.className = slide.fit === "contain" ? "flagship-carousel__image flagship-carousel__image--contain" : "flagship-carousel__image";
          image.src = slide.src;
          image.alt = slide.alt ?? slide.title;
          image.loading = index === 0 ? "eager" : "lazy";
          image.decoding = "async";
        } else {
          // Empty frame until an image is added: set the slide's src in the case-study data.
          image = document.createElement("div");
          image.className = "flagship-carousel__image flagship-carousel__image--empty";
          image.setAttribute("aria-hidden", "true");
          image.append(createTextElement("span", "", "IMAGE PENDING"));
        }

        const copy = document.createElement("div");
        copy.className = "flagship-carousel__copy";
        copy.append(
          createTextElement("strong", "flagship-carousel__title", slide.title),
          createTextElement("p", "flagship-carousel__caption", slide.caption),
        );
        panel.append(image, copy);
        track.append(panel);
      });

      viewport.append(track);

      const controls = document.createElement("div");
      controls.className = "flagship-carousel__controls";
      const previous = createTextElement("button", "flagship-carousel__button", "←");
      previous.type = "button";
      previous.setAttribute("aria-label", `Previous ${asset.slideLabel ?? "research image"}`);
      const status = createTextElement("span", "flagship-carousel__status", `01 / ${String(asset.slides.length).padStart(2, "0")}`);
      const next = createTextElement("button", "flagship-carousel__button", "→");
      next.type = "button";
      next.setAttribute("aria-label", `Next ${asset.slideLabel ?? "research image"}`);
      controls.append(previous, status, next);

      let currentSlide = 0;
      let timer = 0;
      const slides = Array.from(track.children);
      const showSlide = (index, direction = "next") => {
        currentSlide = (index + slides.length) % slides.length;
        slides.forEach((slide, slideIndex) => {
          slide.hidden = slideIndex !== currentSlide;
          if (slideIndex === currentSlide) {
            slide.dataset.direction = direction;
          } else {
            delete slide.dataset.direction;
          }
        });
        status.textContent = `${String(currentSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
      };
      const restartTimer = () => {
        window.clearInterval(timer);
        timer = window.setInterval(() => showSlide(currentSlide + 1), 5000);
      };

      previous.addEventListener("click", () => {
        showSlide(currentSlide - 1, "previous");
        restartTimer();
      });
      next.addEventListener("click", () => {
        showSlide(currentSlide + 1, "next");
        restartTimer();
      });
      figure.addEventListener("mouseenter", () => window.clearInterval(timer));
      figure.addEventListener("mouseleave", restartTimer);
      figure.addEventListener("focusin", () => window.clearInterval(timer));
      figure.addEventListener("focusout", restartTimer);

      figure.append(viewport, controls);
      window.requestAnimationFrame(() => {
        let maxCopyHeight = 92;
        slides.forEach((slide, slideIndex) => {
          slide.hidden = false;
          const copy = slide.querySelector(".flagship-carousel__copy");
          if (copy) {
            copy.style.height = "auto";
            copy.style.overflow = "visible";
          }
          maxCopyHeight = Math.max(maxCopyHeight, copy?.scrollHeight ?? 92);
          slide.hidden = slideIndex !== 0;
        });
        slides.forEach((slide) => {
          const copy = slide.querySelector(".flagship-carousel__copy");
          if (copy) {
            copy.style.height = `${maxCopyHeight}px`;
            copy.style.overflow = "hidden";
          }
        });
      });
      restartTimer();
      return figure;
    } else if (asset.video) {
      // Same click-to-play film player as the hero, sized to the figure.
      const frame = document.createElement("div");
      frame.className = "flagship-video";
      frame.style.aspectRatio = `${asset.width ?? 16} / ${asset.height ?? 9}`;
      frame.append(createHeroVideo(asset));
      if (asset.tag) {
        const tag = createTextElement("span", "flagship-video__tag", asset.tag);
        tag.setAttribute("aria-hidden", "true");
        frame.append(tag);
      }
      figure.append(frame);
    } else if (asset.screens || asset.sets) {
      figure.append(createScreenRow(asset));
    } else if (asset.locked) {
      figure.append(createLockedCard(asset));
    } else if (asset.loop) {
      figure.append(createLoopingFrames(asset));
    } else if (asset.compare) {
      figure.append(createCompareSlider(asset));
    } else if (asset.src && asset.diagram) {
      // Vector diagrams are inlined so their text uses the page's Inter font and stays selectable.
      figure.classList.add("flagship-artwork--diagram");
      const frame = document.createElement("div");
      frame.className = "flagship-diagram";
      frame.tabIndex = 0;
      frame.setAttribute("aria-label", `${asset.title} (scrolls sideways on small screens)`);
      frame.style.aspectRatio = `${asset.width ?? 16} / ${asset.height ?? 9}`;
      figure.append(frame);
      fetch(asset.src)
        .then((response) => (response.ok ? response.text() : Promise.reject(response.status)))
        .then((markup) => {
          const svg = new DOMParser().parseFromString(markup, "image/svg+xml").documentElement;
          if (svg.nodeName !== "svg") throw new Error("not svg");
          svg.removeAttribute("width");
          svg.removeAttribute("height");
          frame.style.aspectRatio = "";
          frame.append(document.importNode(svg, true));
        })
        .catch(() => {
          const image = document.createElement("img");
          image.className = "flagship-artwork__image";
          image.src = asset.src;
          image.alt = asset.alt || asset.title;
          frame.append(image);
        });
    } else if (asset.src) {
      const image = document.createElement("img");
      // fit: "natural" shows the whole image at its own proportions instead of a 16:9 crop.
      image.className = asset.fit === "natural" ? "flagship-artwork__image flagship-artwork__image--natural" : "flagship-artwork__image";
      image.src = asset.src;
      image.alt = asset.alt || asset.title;
      image.width = asset.width ?? 2880;
      image.height = asset.height ?? 1920;
      image.loading = "lazy";
      image.decoding = "async";
      figure.append(image);
    } else {
      const panel = document.createElement("div");
      panel.className = "flagship-artwork-placeholder__panel";
      panel.setAttribute("aria-hidden", "true");
      panel.append(
        createTextElement("span", "flagship-artwork-placeholder__status", "ARTWORK COMING SOON"),
        createTextElement("strong", "flagship-artwork-placeholder__title", asset.title),
        ...(isLocalMachine ? [createTextElement("span", "flagship-artwork-placeholder__id", asset.id)] : []),
      );
      figure.append(panel);
    }

    if (asset.locked) return figure;

    if (asset.screens || asset.sets) {
      const ready = (asset.sets ?? [{ screens: asset.screens }]).every((set) => set.screens.every((screen) => screen.src));
      if (asset.description) {
        figure.append(
          createTextElement(
            "figcaption",
            ready ? "flagship-artwork__caption" : "flagship-artwork-placeholder__caption",
            asset.description,
          ),
        );
      }
      return figure;
    }

    const caption = createTextElement(
      "figcaption",
      asset.src || asset.compare || asset.loop || asset.video ? "flagship-artwork__caption" : "flagship-artwork-placeholder__caption",
      asset.description,
    );
    figure.append(caption);
    return figure;
  };

  const appendAssetPlaceholders = (parent, assets) => {
    if (!assets?.length) return;
    if (assets.length === 1) {
      parent.append(createAssetPlaceholder(assets[0]));
      return;
    }

    const gallery = document.createElement("div");
    gallery.className = "flagship-artwork-grid";
    assets.forEach((asset) => gallery.append(createAssetPlaceholder(asset)));
    parent.append(gallery);

    const syncCarouselRowHeights = () => {
      window.requestAnimationFrame(() => {
        const rows = new Map();
        gallery.querySelectorAll(".flagship-carousel").forEach((carousel) => {
          const rowTop = Math.round(carousel.getBoundingClientRect().top);
          const row = rows.get(rowTop) ?? [];
          row.push(carousel);
          rows.set(rowTop, row);
        });

        rows.forEach((carousels) => {
          let maxCopyHeight = 92;
          carousels.forEach((carousel) => {
            carousel.querySelectorAll(".flagship-carousel__slide").forEach((slide) => {
              const wasHidden = slide.hidden;
              slide.hidden = false;
              const copy = slide.querySelector(".flagship-carousel__copy");
              if (copy) {
                copy.style.height = "auto";
                copy.style.overflow = "visible";
                maxCopyHeight = Math.max(maxCopyHeight, copy.scrollHeight);
              }
              slide.hidden = wasHidden;
            });
          });

          carousels.forEach((carousel) => {
            carousel.querySelectorAll(".flagship-carousel__copy").forEach((copy) => {
              copy.style.height = `${maxCopyHeight}px`;
              copy.style.overflow = "hidden";
            });
          });
        });
      });
    };

    syncCarouselRowHeights();
    window.addEventListener("resize", syncCarouselRowHeights);
  };

  const createAccessibleTable = ({ caption, label, columns, rows }) => {
    const region = document.createElement("div");
    region.className = "flagship-table-scroll";
    region.setAttribute("role", "region");
    region.setAttribute("aria-label", label);
    region.tabIndex = 0;

    const table = document.createElement("table");
    table.className = "flagship-table";
    table.append(createTextElement("caption", "", caption));

    const head = document.createElement("thead");
    const headerRow = document.createElement("tr");
    columns.forEach((column) => {
      const cell = createTextElement("th", "", column);
      cell.scope = "col";
      headerRow.append(cell);
    });
    head.append(headerRow);

    const body = document.createElement("tbody");
    rows.forEach((row) => {
      const tableRow = document.createElement("tr");
      row.forEach((value, index) => {
        const cell = createTextElement(index === 0 ? "th" : "td", "", value);
        if (index === 0) cell.scope = "row";
        tableRow.append(cell);
      });
      body.append(tableRow);
    });

    table.append(head, body);
    region.append(table);
    return region;
  };

  const renderAtAGlance = (glance) => {
    const block = document.createElement("section");
    block.className = "flagship-glance";
    block.setAttribute("aria-labelledby", "flagship-glance-title");
    const heading = createTextElement("h2", "flagship-glance__title", glance.title ?? "At a glance");
    heading.id = "flagship-glance-title";
    const list = document.createElement("dl");
    list.className = "flagship-glance__grid";
    glance.items.forEach((item) => {
      const entry = document.createElement("div");
      entry.className = "flagship-glance__item";
      entry.append(createTextElement("dt", "", item.label));
      const detail = document.createElement("dd");
      if (item.points?.length) {
        const points = document.createElement("ul");
        item.points.forEach((point) => points.append(createTextElement("li", "", point)));
        detail.append(points);
      } else {
        detail.textContent = item.text;
      }
      entry.append(detail);
      list.append(entry);
    });
    block.append(heading, list);
    return block;
  };

  // "Try the prototype" card: links a case study to its interactive prototype.
  const renderPrototypeLink = (prototype) => {
    const block = document.createElement("section");
    block.className = "flagship-prototype";
    block.setAttribute("aria-labelledby", "flagship-prototype-title");
    const copy = document.createElement("div");
    copy.append(createTextElement("p", "section-label", prototype.label ?? "INTERACTIVE PROTOTYPE"));
    const heading = createTextElement("h2", "flagship-prototype__title", prototype.title);
    heading.id = "flagship-prototype-title";
    copy.append(heading, createTextElement("p", "flagship-prototype__text", prototype.text));
    const link = createTextElement("a", "flagship-prototype__link", `${prototype.cta ?? "TRY THE PROTOTYPE"} `);
    link.href = prototype.href;
    const arrow = createTextElement("span", "flagship-prototype__arrow", "↗");
    arrow.setAttribute("aria-hidden", "true");
    link.append(arrow);
    block.append(copy, link);
    return block;
  };

  const setupChapterNav = (navigation, content) => {
    const header = document.querySelector(".site-header");
    const links = [...navigation.querySelectorAll("a")];
    const list = navigation.querySelector("ol");
    const sections = links.map((link) => document.querySelector(link.getAttribute("href")));
    const root = document.documentElement;
    let currentIndex = -1;
    let frame = 0;

    const measure = () => {
      const headerHeight = header ? header.getBoundingClientRect().height : 0;
      root.style.setProperty("--site-header-height", `${headerHeight}px`);
      // Anchor jumps land below both bars.
      root.style.scrollPaddingTop = `${headerHeight + navigation.offsetHeight + 16}px`;
      return headerHeight;
    };
    let headerHeight = measure();

    const setCurrent = (index) => {
      if (index === currentIndex) return;
      currentIndex = index;
      links.forEach((link, i) => {
        link.classList.toggle("is-current", i === index);
        if (i === index) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
      const active = links[index];
      if (active && list.scrollWidth > list.clientWidth) {
        const left = active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2;
        list.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
      }
    };

    const update = () => {
      frame = 0;
      const navBox = navigation.getBoundingClientRect();
      navigation.classList.toggle("is-stuck", navBox.top <= headerHeight + 0.5);
      // A chapter counts as current once its title is in the top quarter of the view.
      const line = headerHeight + navigation.offsetHeight + Math.max(120, window.innerHeight * 0.25);
      let index = -1;
      sections.forEach((section, i) => {
        if (section && section.getBoundingClientRect().top <= line) index = i;
      });
      setCurrent(index);
      const box = content.getBoundingClientRect();
      const start = box.top + window.scrollY - headerHeight;
      const span = Math.max(1, box.height - window.innerHeight + headerHeight);
      const ratio = Math.min(1, Math.max(0, (window.scrollY - start) / span));
      navigation.style.setProperty("--reading-progress", ratio.toFixed(4));
    };
    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", () => {
      headerHeight = measure();
      requestUpdate();
    });
    if ("ResizeObserver" in window && header) {
      new ResizeObserver(() => {
        headerHeight = measure();
        requestUpdate();
      }).observe(header);
    }
    update();
  };

  const renderFlagshipStory = (caseStudy, content) => {
    const chapters = caseStudy.sections ?? [];
    if (caseStudy.atAGlance?.items?.length) {
      content.append(renderAtAGlance(caseStudy.atAGlance));
    }
    // The prototype card goes after "At a glance", or inside a chapter when
    // prototype.chapter names one (placed after that chapter's paragraphs).
    if (caseStudy.prototype?.href && !caseStudy.prototype.chapter) {
      content.append(renderPrototypeLink(caseStudy.prototype));
    }
    const navigation = document.createElement("nav");
    navigation.className = "flagship-chapter-nav";
    navigation.setAttribute("aria-label", "Case study chapters");
    const chapterList = document.createElement("ol");
    chapters.forEach((chapter) => {
      const item = document.createElement("li");
      const link = createTextElement("a", "", `${chapter.number} ${chapter.title}`);
      link.href = `#case-study-${chapter.id}`;
      item.append(link);
      chapterList.append(item);
    });
    navigation.append(chapterList);
    const progress = document.createElement("span");
    progress.className = "flagship-chapter-nav__progress";
    progress.setAttribute("aria-hidden", "true");
    navigation.append(progress);
    content.append(navigation);
    // Sticky chapter bar: tracks the current chapter and reading progress once the story is rendered.
    requestAnimationFrame(() => setupChapterNav(navigation, content));

    chapters.forEach((chapter) => {
      const section = document.createElement("section");
      section.className = "project-story-block flagship-chapter";
      section.id = `case-study-${chapter.id}`;
      section.setAttribute("aria-labelledby", `${section.id}-title`);

      const heading = createTextElement("h2", "", chapter.title);
      heading.id = `${section.id}-title`;
      section.append(
        createTextElement(
          "p",
          "flagship-chapter__eyebrow",
          `${chapter.number} / ${String(chapters.length).padStart(2, "0")}`,
        ),
        heading,
      );
      // Optional image boxes right under the chapter title (chapter.leadAssets).
      appendAssetPlaceholders(section, chapter.leadAssets);

      (chapter.paragraphs ?? []).forEach((paragraph) => {
        section.append(createTextElement("p", "flagship-chapter__paragraph", paragraph));
      });
      if (caseStudy.prototype?.href && caseStudy.prototype.chapter === chapter.id) {
        const card = renderPrototypeLink(caseStudy.prototype);
        card.classList.add("flagship-prototype--in-chapter");
        section.append(card);
      }

      // Optional sub-sections: a heading with paragraphs and/or a bulleted list.
      (chapter.blocks ?? []).forEach((block) => {
        section.append(createTextElement("h3", "", block.title));
        (block.paragraphs ?? []).forEach((paragraph) => {
          section.append(createTextElement("p", "flagship-chapter__paragraph", paragraph));
        });
        if (block.points?.length) {
          const list = document.createElement("ul");
          list.className = "flagship-chapter__list";
          block.points.forEach((point) => list.append(createTextElement("li", "", point)));
          section.append(list);
        }
      });

      if (chapter.transformation) {
        const transformation = document.createElement("section");
        transformation.className = "flagship-transformation";
        transformation.setAttribute("aria-labelledby", "flagship-transformation-title");
        const transformationTitle = createTextElement("h3", "", caseStudy.transformation.title);
        transformationTitle.id = "flagship-transformation-title";
        transformation.append(transformationTitle);
        transformation.append(createAccessibleTable({
          caption: caseStudy.transformation.caption,
          label: caseStudy.transformation.caption,
          columns: caseStudy.transformation.columns ?? ["Existing experience", "Redesigned experience"],
          rows: caseStudy.transformation.rows,
        }));
        section.append(transformation);
      }
      // Optional images right after the "shift at a glance" table.
      appendAssetPlaceholders(section, chapter.transformationAssets);

      if (chapter.findings?.length) {
        section.append(createTextElement("h3", "", chapter.findingsTitle));
        const findings = document.createElement("ol");
        findings.className = "flagship-findings";
        chapter.findings.forEach(([title, description]) => {
          const item = document.createElement("li");
          item.append(
            createTextElement("strong", "", title),
            createTextElement("p", "", description),
          );
          findings.append(item);
        });
        section.append(findings);
      }

      if (chapter.evidenceMatrix) {
        section.append(createAccessibleTable({
          caption: caseStudy.evidenceMatrix.caption,
          label: caseStudy.evidenceMatrix.title,
          columns: caseStudy.evidenceMatrix.columns ?? ["Evidence from field research", "Design response", "Intended value"],
          rows: caseStudy.evidenceMatrix.rows,
        }));
      }

      if (chapter.principles) {
        section.append(createTextElement("h3", "", "Design principles"));
        const principles = document.createElement("ul");
        principles.className = "flagship-principles";
        caseStudy.principles.forEach((principle) => {
          const item = document.createElement("li");
          item.append(
            createTextElement("strong", "", principle.title),
            createTextElement("p", "", principle.description),
          );
          principles.append(item);
        });
        section.append(principles);
      }

      appendAssetPlaceholders(section, chapter.assets);

      (chapter.deepDiveIds ?? []).forEach((deepDiveId) => {
        const deepDive = (caseStudy.deepDives ?? []).find(({ id }) => id === deepDiveId);
        if (!deepDive) return;
        const details = document.createElement("details");
        details.className = "flagship-deep-dive";
        details.append(
          createTextElement("summary", "", deepDive.title),
          createTextElement("p", "", deepDive.description),
        );
        appendAssetPlaceholders(details, deepDive.assets);
        section.append(details);
      });

      if (chapter.features) {
        const features = document.createElement("div");
        features.className = "flagship-features";
        caseStudy.features.forEach((feature, index) => {
          const featureSection = document.createElement("section");
          featureSection.className = "flagship-feature";
          const featureTitle = createTextElement("h3", "", feature.title);
          featureTitle.id = `flagship-feature-${index + 1}`;
          featureSection.setAttribute("aria-labelledby", featureTitle.id);
          featureSection.append(featureTitle);
          feature.paragraphs.forEach((paragraph) => {
            featureSection.append(createTextElement("p", "", paragraph));
          });

          if (feature.walkthrough?.length) {
            featureSection.append(createTextElement("h4", "", feature.walkthroughTitle));
            const walkthrough = document.createElement("ol");
            walkthrough.className = "flagship-walkthrough";
            feature.walkthrough.forEach((step) => walkthrough.append(createTextElement("li", "", step)));
            featureSection.append(walkthrough);
          }

          appendAssetPlaceholders(featureSection, feature.assets);
          features.append(featureSection);
        });
        section.append(features);
      }

      if (chapter.architecture) {
        const architecture = document.createElement("figure");
        architecture.className = "flagship-architecture";
        architecture.setAttribute("aria-labelledby", "flagship-architecture-title");
        const architectureTitle = createTextElement("h3", "", caseStudy.serviceArchitecture.title);
        architectureTitle.id = "flagship-architecture-title";
        architecture.append(
          architectureTitle,
          createTextElement("p", "", caseStudy.serviceArchitecture.description),
        );

        const lanes = document.createElement("div");
        lanes.className = "flagship-architecture__lanes";
        const laneData = caseStudy.serviceArchitecture.lanes;
        lanes.style.setProperty("--lanes", String(laneData.length));
        if (caseStudy.serviceArchitecture.flow) architecture.classList.add("flagship-architecture--flow");
        laneData.forEach((lane, index) => {
          const laneSection = document.createElement("section");
          laneSection.className = "flagship-architecture__lane";
          const laneTitle = document.createElement("h4");
          laneTitle.id = `flagship-architecture-lane-${index + 1}`;
          laneTitle.append(
            createTextElement("span", "flagship-architecture__number", String(index + 1).padStart(2, "0")),
            document.createTextNode(lane.title),
          );
          laneSection.setAttribute("aria-labelledby", laneTitle.id);
          laneSection.append(laneTitle);
          const steps = document.createElement("ol");
          lane.steps.forEach((step) => {
            // A step is a string, or { text, highlight, future } for emphasis.
            const item = createTextElement("li", "", typeof step === "string" ? step : step.text);
            if (step.highlight) item.classList.add("is-highlight");
            if (step.future) {
              item.classList.add("is-future");
              item.append(createTextElement("span", "visually-hidden", " (future)"));
            }
            steps.append(item);
          });
          laneSection.append(steps);
          lanes.append(laneSection);
        });
        architecture.append(
          lanes,
          createTextElement("figcaption", "", caseStudy.serviceArchitecture.caption),
        );
        section.append(architecture);
      }

      if (chapter.tradeoffs) {
        section.append(createAccessibleTable({
          caption: caseStudy.tradeoffs.caption,
          label: caseStudy.tradeoffs.title,
          columns: caseStudy.tradeoffs.columns ?? ["Operational question", "Design consideration"],
          rows: caseStudy.tradeoffs.rows,
        }));
      }

      // Optional images or films at the very end of the chapter (chapter.closingAssets).
      appendAssetPlaceholders(section, chapter.closingAssets);

      if (chapter.outcomes) {
        const outcomes = document.createElement("section");
        outcomes.className = "flagship-outcomes";
        outcomes.setAttribute("aria-labelledby", "flagship-outcomes-title");
        const outcomesTitle = createTextElement("h3", "", caseStudy.outcomesTitle ?? "Business impact and adaptation");
        outcomesTitle.id = "flagship-outcomes-title";
        outcomes.append(outcomesTitle);

        const outcomeGrid = document.createElement("div");
        outcomeGrid.className = "flagship-outcomes__grid";
        caseStudy.chartData.metrics.forEach((metric) => {
          const card = document.createElement("article");
          card.className = "flagship-outcome-card";
          card.append(
            createTextElement("span", "flagship-outcome-card__status", metric.statusLabel),
            createTextElement("h4", "", metric.label),
          );
          card.style.setProperty("--card-index", outcomeGrid.children.length);
          if (metric.display) {
            card.append(createOdometerValue(metric.display, metric.qualifier));
          } else {
            card.append(createTextElement("p", "flagship-outcome-card__value flagship-outcome-card__value--text", "Qualitative report"));
          }
          // Description and any brand tags share one row, so tags follow their own text.
          const body = document.createElement("div");
          body.className = "flagship-outcome-card__body";
          body.append(createTextElement("p", "flagship-outcome-card__detail", metric.detail));

          if (metric.brands?.length) {
            const brands = document.createElement("ul");
            brands.className = "flagship-brand-list";
            metric.brands.forEach((brand) => brands.append(createTextElement("li", "", brand)));
            body.append(brands);
          }
          card.append(body);
          outcomeGrid.append(card);
        });
        outcomes.append(outcomeGrid);
        section.append(outcomes);
        watchOutcomeCount(outcomeGrid);
      }

      content.append(section);
    });
  };

  const renderProject = (project) => {
    document.title = `${project.title} | Kapil Gopinathan`;
    title.textContent = project.title;
    category.textContent = project.category;
    year.textContent = project.year;
    intro.textContent = `A sample ${project.category.toLowerCase()} project page. Replace this introduction with approved project details before publication.`;
    artwork.className = `project-detail-artwork visual--${project.visual}`;
    artwork.setAttribute("aria-hidden", "true");
    artwork.style.setProperty("--card-color", project.color);
    artwork.innerHTML = `<span class="visual visual--${project.visual}" aria-hidden="true">${artworkMarkup[project.visual]}</span>`;
  };

  const renderCaseStudy = (caseStudy) => {
    if (
      caseStudy.status !== "draft" ||
      caseStudy.publishReady !== false ||
      caseStudy.hero?.referenceOnly !== true
    ) {
      showPreviewMessage("PREVIEW UNAVAILABLE", "This case study is not approved for publication.");
      return;
    }

    document.title = `${caseStudy.projectTitle} | Kapil Gopinathan`;
    document.querySelector('meta[name="description"]').content = caseStudy.summary;
    document.body.classList.add("is-local-draft-preview");
    const isFlagship = caseStudy.layout === "flagship";
    projectPage.classList.toggle("project-detail--flagship", isFlagship);
    caseStudyStory.classList.toggle("project-story--flagship", isFlagship);
    projectPage.setAttribute("aria-busy", "true");

    title.textContent = caseStudy.displayTitle;
    category.textContent = caseStudy.category;
    year.textContent = caseStudy.year;
    tagline.textContent = caseStudy.tagline;
    tagline.hidden = false;
    intro.textContent = caseStudy.summary;

    artwork.className = caseStudy.hero.video
      ? "project-detail-artwork project-detail-artwork--video"
      : caseStudy.hero.src
      ? "project-detail-artwork project-detail-artwork--cover"
      : "project-detail-artwork project-detail-artwork--pending";
    artwork.removeAttribute("aria-hidden");
    artwork.setAttribute(
      "aria-label",
      caseStudy.hero.src
        ? `${caseStudy.projectTitle} cover`
        : `${caseStudy.projectTitle} artwork coming soon`,
    );
    if (caseStudy.hero.video) {
      artwork.setAttribute("aria-label", caseStudy.hero.videoLabel ?? `${caseStudy.projectTitle} film`);
      artwork.replaceChildren(createHeroVideo(caseStudy.hero));
    } else if (caseStudy.hero.src) {
      const cover = document.createElement("img");
      cover.className = "project-detail-cover";
      cover.src = caseStudy.hero.src;
      cover.alt = caseStudy.hero.alt;
      cover.width = caseStudy.hero.width;
      cover.height = caseStudy.hero.height;
      cover.fetchPriority = "high";
      cover.decoding = "async";
      artwork.replaceChildren(cover);
    } else {
      const placeholder = document.createElement("div");
      placeholder.className = "flagship-hero-placeholder";
      placeholder.setAttribute("aria-hidden", "true");
      placeholder.append(
        createTextElement("span", "flagship-artwork-placeholder__status", "ARTWORK COMING SOON"),
        createTextElement("strong", "", caseStudy.projectTitle),
        ...(isLocalMachine ? [createTextElement("span", "", `Asset: ${caseStudy.hero.assetId}`)] : []),
      );
      artwork.replaceChildren(placeholder);
    }

    const impact = projectPage.querySelector("[data-project-impact]");
    if (isFlagship) {
      impact.replaceChildren();
      impact.hidden = true;
    } else {
      const metrics = caseStudy.metrics ?? [];
      impact.classList.toggle("project-impact--single", metrics.length === 1);
      impact.replaceChildren(...metrics.map((metric) => {
        const item = document.createElement("div");
        item.className = "project-impact-item";
        const value = document.createElement("p");
        value.className = "project-impact-value";
        value.textContent = metric.value;
        const label = document.createElement("p");
        label.className = "project-impact-label";
        label.textContent = metric.label;
        item.append(value, label);
        return item;
      }));
      impact.hidden = metrics.length === 0;
    }

    const facts = projectPage.querySelector("[data-project-facts]");
    const metadata = caseStudy.metadata ?? [];
    facts.replaceChildren(...metadata.filter(({ value }) => value).map(({ label, value }) => {
      const item = document.createElement("div");
      if (label.toLowerCase() === "services") item.className = "project-detail-fact--wide";
      const term = document.createElement("dt");
      term.textContent = label;
      const description = document.createElement("dd");
      description.textContent = value;
      item.append(term, description);
      return item;
    }));
    facts.hidden = facts.childElementCount === 0;

    sampleStory.hidden = true;
    caseStudyStory.hidden = false;
    const content = caseStudyStory.querySelector("[data-case-study-content]");
    content.replaceChildren();
    if (isFlagship) {
      renderFlagshipStory(caseStudy, content);
    } else {
      content.replaceChildren(...(caseStudy.sections ?? []).map((section) => {
        const block = document.createElement("section");
        block.className = "project-story-block";
        block.id = `case-study-${section.id}`;

        const copy = document.createElement("div");
        copy.className = "project-story-copy";
        const heading = document.createElement("h2");
        heading.textContent = section.title;
        copy.append(heading);
        (section.paragraphs ?? []).forEach((paragraph) => {
          const text = document.createElement("p");
          text.textContent = paragraph;
          copy.append(text);
        });
        block.append(copy);

        if (section.media) {
          const figure = document.createElement("figure");
          figure.className = "project-story-figure";
          const image = document.createElement("img");
          image.src = section.media.src;
          image.alt = section.media.alt;
          image.width = section.media.width;
          image.height = section.media.height;
          image.loading = "lazy";
          image.decoding = "async";
          const caption = document.createElement("figcaption");
          caption.textContent = section.media.caption;
          figure.append(image, caption);
          block.append(figure);
        }

        return block;
      }));
    }
    projectPage.removeAttribute("aria-busy");
  };

  if (previewSlug) {
    const dataSource = previewDataSources[previewSlug];
    if (!isLocalDraftEnvironment) {
      showPreviewMessage("PREVIEW UNAVAILABLE", "This project preview isn’t available yet.");
    } else if (!dataSource) {
      showPreviewMessage("PREVIEW UNAVAILABLE", "No preview exists for this project.");
    } else if (!isCaseStudyPublished(previewSlug)) {
      showPreviewMessage("COMING SOON", "This case study isn’t available yet.");
    } else {
      projectPage.hidden = true;
      projectPage.setAttribute("aria-busy", "true");
      // Case studies sit behind a password screen; one unlock lasts for the tab session.
      unlockCaseStudy(previewSlug).then(() => {
      const dataScript = document.createElement("script");
      dataScript.src = dataSource;
      dataScript.onload = () => {
        const caseStudy = window.portfolioCaseStudies?.[previewSlug];
        if (!caseStudy) {
          showPreviewMessage("PREVIEW ERROR", "The case study could not be found.");
          console.error(`Missing case study data for local preview: ${previewSlug}`);
          return;
        }
        projectPage.hidden = false;
        document.body.dataset.caseStudy = previewSlug;
        renderCaseStudy(caseStudy);
      };
      dataScript.onerror = () => {
        showPreviewMessage("PREVIEW ERROR", "The case study failed to load.");
        console.error(`Unable to load local case study data: ${dataSource}`);
      };
      document.head.append(dataScript);
      });
    }
  } else {
    const requestedProject = searchParams.get("project");
    const projectIndex = projects.findIndex((project) => project.visual === requestedProject);
    const currentProjectIndex = projectIndex < 0 ? 0 : projectIndex;
    renderProject(projects[currentProjectIndex]);
  }
}
// Statement strip: seamless, constant-speed loop.
// The track animates by -50%, so it must hold two equal halves, and each half
// must be at least as wide as the screen or the right edge runs empty.
// We repeat the base set until that holds and derive the duration from the
// distance travelled, so adding words never changes the speed.
const statementTrack = document.querySelector(".statement-track");

if (statementTrack) {
  const STRIP_SPEED = 50; // px per second
  const baseSet = statementTrack.querySelector(".statement-set");

  const buildStrip = () => {
    if (!baseSet) return;
    const setWidth = baseSet.getBoundingClientRect().width;
    if (!setWidth) return;
    const setsPerHalf = Math.max(1, Math.ceil(window.innerWidth / setWidth));
    const wanted = setsPerHalf * 2;
    const sets = statementTrack.querySelectorAll(".statement-set");

    if (sets.length !== wanted) {
      statementTrack.replaceChildren(
        ...Array.from({ length: wanted }, (_, index) => (index === 0 ? baseSet : baseSet.cloneNode(true))),
      );
    }

    const duration = (setWidth * setsPerHalf) / STRIP_SPEED;
    statementTrack.style.setProperty("--strip-duration", `${duration.toFixed(2)}s`);
  };

  let stripFrame = 0;
  const scheduleStrip = () => {
    cancelAnimationFrame(stripFrame);
    stripFrame = requestAnimationFrame(buildStrip);
  };

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(scheduleStrip);
  }
  scheduleStrip();
  window.addEventListener("resize", scheduleStrip);
}

