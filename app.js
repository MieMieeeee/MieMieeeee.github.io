/* ============================================================================
   视频目录配置（中文版仅放 B 站视频，英文版仅放 YouTube 视频）
   以后新增视频或分类，直接往这里加即可，不用动 HTML
   ============================================================================ */
const VIDEO_CATEGORIES = [
  { key: "all", zh: "全部", en: "All" },
  { key: "craft", zh: "制作过程", en: "Process" },
  { key: "encyclopedia", zh: "模型实测", en: "Model tests" },
];

// 中文版：只放 B 站内容
const VIDEOS_ZH = [
  {
    id: "minimax-h3",
    category: "craft",
    image: "assets/h3-work.webp",
    external: false,
    title: "从一句话到一段完整视频",
    desc: "用 MiniMax H3 和本地 ComfyUI 循环管线，把单句想法拍成多镜头短片。",
    tag: "B站 · 制作手记",
    previewCap: "BILIBILI · 制作手记",
    url: "minimax-h3.html",
  },
  {
    id: "ltx-23-zh",
    category: "encyclopedia",
    image: "assets/ltx-work.webp",
    external: true,
    title: "LTX 2.3 百科全书",
    desc: "完整实测生成画质、显存占用与多套本地 1080P 音视频直出工作流。",
    tag: "B站 · 模型实测",
    previewCap: "BILIBILI · LTX 2.3",
    url: "https://www.bilibili.com/video/BV1NnXWBrEW7/",
  },
  {
    id: "minimax-h3-wiki",
    category: "encyclopedia",
    image: "assets/h3-model-study.webp",
    external: true,
    title: "MiniMax H3 百科全书",
    desc: "全面实测 MiniMax H3 模型表现与多种本地 ComfyUI 视频生成玩法。",
    tag: "B站 · 模型实测",
    previewCap: "BILIBILI · MINIMAX H3",
    url: "https://www.bilibili.com/video/BV19K8F6PEzN/",
  },
];

// 英文版：只放 YouTube 内容
const VIDEOS_EN = [
  {
    id: "minimax-h3-en",
    category: "craft",
    image: "assets/h3-work.webp",
    external: false,
    title: "From One Line to a Full Video",
    desc: "Turn a single premise into a multi-shot short with MiniMax H3 and local ComfyUI loops.",
    tag: "YOUTUBE · NOTES",
    previewCap: "YOUTUBE · CASE STUDY",
    url: "minimax-h3.html",
  },
  {
    id: "dance-outfit-en",
    category: "craft",
    image: "assets/dance-work.webp",
    external: true,
    title: "One Dance, Multiple Outfits",
    desc: "Chain custom ComfyUI loop nodes to seamlessly swap outfits across one continuous dance.",
    tag: "YOUTUBE · PROCESS",
    previewCap: "YOUTUBE · LOOP NODES",
    url: "https://www.youtube.com/watch?v=Icq6ZyZ_ivs",
  },
  {
    id: "ltx-23-en",
    category: "encyclopedia",
    image: "assets/ltx-work.webp",
    external: true,
    title: "LTX 2.3 Encyclopedia",
    desc: "Hands-on tests covering output fidelity, VRAM footprint, and local ComfyUI workflows.",
    tag: "YOUTUBE · REVIEW",
    previewCap: "YOUTUBE · LTX 2.3",
    url: "https://www.youtube.com/watch?v=xEUpj51e2A8",
  },
];

// 3D 玻璃骰子掷出的随机结果（1–6）
const DICE_FORTUNES = {
  zh: {
    1: "今日宜：先拍一段 7 秒小片子",
    2: "今日宜：喝杯冰美式再调节点",
    3: "今日宜：试试 MiniMax H3 多镜头",
    4: "今日宜：摸摸路过的小羊，咩~",
    5: "今日宜：去 GitHub 写个顺手工具",
    6: "大吉：一次出片，显存稳稳的！",
  },
  en: {
    1: "Today: Make a 7s short clip first",
    2: "Today: Iced Americano, then nodes",
    3: "Today: Try MiniMax H3 multi-shot",
    4: "Today: Pet the little sheep, baa~",
    5: "Today: Ship a tiny open-source tool",
    6: "Jackpot: First-try render, zero OOM!",
  },
};

const projects = {
  hero: {
    title: "featureTitle",
    time: 5,
    sample: "assets/feature.mp4",
    zh: { platform: "bilibili", id: "BV1YKhb6SEqt" },
    en: { platform: "youtube", id: "jBM7JPZhyqQ" },
  },
};

/* ============================================================================
   英文双语字典（中文以 HTML 文本为准自动提取）
   ============================================================================ */
const english = {
  homeDocumentTitle: "SweetValberry · AI Filmmaking & ComfyUI",
  libraryDocumentTitle: "Resources · SweetValberry",
  projectDocumentTitle: "MiniMax H3: From One Line to a Full Video · SweetValberry",
  skip: "Skip to content",
  navVideos: "Tutorials",
  navResources: "Resources",
  navOss: "Open Source",
  navigation: "Main navigation",
  language: "Site language",

  heroName: "SweetValberry",
  stickerBubble: "Hi, I'm Mie ✦",
  indexSticker: "SweetValberry's holographic sticker",
  indexSignature: "Replay the lamb signature or pet the lamb",
  sigHint: "Tap ink to replay · Tap lamb to pet",
  indexIntro: "I make short films with AI, then show how I made the ones I want to watch twice.",
  indexBilibili: "Bilibili",

  indexVideos: "Films & Tutorials",
  indexPlay: "Play the 7-second MiniMax H3 clip",
  featuredCaption: "Café Clip · MiniMax H3",
  indexBreakdown: "How I made it",
  indexFilters: "Filter videos by category",

  indexResources: "Downloads & Guides",
  indexLibrary: "Full library",
  bundleTitle: "ComfyUI V9 Bundle",
  bundleVariants: "Performance, compatibility and preloaded-model editions",
  downloadModels: "Model Library",
  downloadModelsDesc: "Download checkpoints, CLIP, VAEs and LoRAs on demand",
  downloadWorkflows: "Workflow Collection",
  downloadWorkflowsDesc: "Import-ready ComfyUI workflow JSONs from my videos",
  mirrorTitle: "Cloud Mirrors",
  mirrorPreviewList: "Qingjiao Cloud · Featurize · Cephalon Cloud",
  promptTitle: "Prompt Guides",
  promptPreviewList: "MiniMax H3 · Flux Kontext · LTX 2.5",

  indexTools: "Tools I Make",
  launcherTitle: "ComfyUI Package Launcher",
  launcherDesc: "Launch ComfyUI, switch presets and manage custom plugins",
  nodesDesc: "Everyday ComfyUI utility nodes for loops and batch workflows",
  agentDesc: "Let AI agents execute local ComfyUI workflows through a CLI",

  heroPoem: "Before the dream of spring grass fades, autumn whispers in the leaves by the steps.",
  poemNote: "AUTUMN · 2026",
  diceTip: "Drag · Double-click to roll",
  featureTitle: "MiniMax H3 · From Idea to Video",
  modalClipNote: "7-second local ComfyUI film sample",
  closeVideo: "Close video",
  teleCrafting: "GRAZING & CRAFTING IN CHINA",
  teleNow: "NOW · MINIMAX H3 & V9 BUNDLE",
  teleGridHint: "DOUBLE-CLICK DICE · STRUM GRID",

  /* Resources Page */
  backHome: "Back home",
  libraryTitle: "ComfyUI Resources",
  libraryIntro: "Everything mentioned in my videos in one tidy place: V9 Windows bundle, model drives, cloud GPU images, Feishu prompt handbooks, and open-source repos.",
  resourceNav: "Resource sections",
  navDownloads: "Downloads",
  navMirrors: "Cloud Mirrors",
  navPrompts: "Prompts",
  navOpenSource: "Open Source",
  bundleDesc: "Preinstalled custom nodes, curated workflows and a GUI launcher in one package.",
  bundleRelease: "Setup guide ↗",
  bundleDownload: "V9 Bundle",
  quarkDrive: "Quark Drive",
  baiduDrive: "Baidu Drive",
  bundleModels: "Find models for a workflow",
  bundleModelsDesc: "Browse the V9 model checklist by workflow on Feishu (Chinese)",
  bundleHelp: "Troubleshoot startup",
  bundleHelpDesc: "Driver, dependency and startup crash fixes on Feishu (Chinese)",
  mirrorDocs: "Mirror notes ↗",
  qingjiao: "Qingjiao Cloud",
  qingjiaoDesc: "All-purpose ComfyUI image covering video generation, outfit swaps & image editing.",
  featurizeDesc: "Dedicated video generation image preloaded with MiniMax H3 and LTX 2.5.",
  cephalon: "Cephalon Cloud",
  cephalonDesc: "All-purpose ComfyUI image synchronized with the V6 bundle.",
  mirrorInvite: "INVITE",
  mirrorOpen: "LAUNCH",
  promptCatalog: "Feishu catalog ↗",
  promptImage: "IMAGE GENERATION & EDITING",
  promptVideo: "VIDEO GENERATION & MOTION TRANSFER",
  promptMoreImage: "+ More image prompt guides (7)",
  promptMoreVideo: "+ More video prompt guides (2)",
  promptH3Image: "MiniMax H3 Image prompt guide",
  promptFlux3: "Flux.3 Klein prompt guide",
  promptNano: "Nano Banana image editing prompts",
  promptKontext: "Flux Kontext prompt handbook",
  promptKontextSystem: "Image generation and Kontext editing instructions",
  promptDessert: "Dessert animal prompt template",
  promptFlux2Text: "Flux 2 text-to-image system instructions",
  promptFlux2Reference: "Flux 2 reference-image prompts",
  promptFlux2Klein: "Flux.2 Klein prompt guide",
  promptIdeogram: "Ideogram 4 prompt guide",
  promptKrea: "Krea 2 prompt guide",
  promptH3Video: "MiniMax H3 prompt instructions",
  promptH3Examples: "MiniMax H3 prompt examples",
  promptH3Context: "H3 Context Loop storyboard instructions",
  promptLtx25: "LTX 2.5 prompt refinement",
  promptScail: "SCAIL-2 prompt handbook",
  promptLtx2: "LTX-2 system prompting",
  promptBernini: "Bernini node system prompts",
  openSourceTitle: "Tools I Make",
  allRepos: "All GitHub repos ↗",

  /* Case Study Page */
  backToWork: "Back home",
  projectTitleFull: "From one line to a full video.",
  projectIntro: "Turn a single premise into a coherent multi-shot short with MiniMax H3 and local ComfyUI — starting from text or visual references.",
  watchFull: "Watch full tutorial ↗",
  jumpToChapters: "Jump to chapters ↓",
  screening: "Film sample and tutorial chapters",
  sampleTitle: "FILM SAMPLE · MINIMAX H3",
  sampleLength: "00:07 / SILENT",
  sampleVideo: "Sample from the MiniMax H3 film",
  downloadSample: "Open MP4 sample",
  projectWhy: "Why I built this pipeline",
  projectWhyDesc: "A complete story usually carries the same characters across several scenes. Single-shot generation caps clip length, and every scene cut requires repetitive prompt tweaking. Wiring those stages into one local workflow lets me iterate shot by shot.",
  chaptersTitle: "Tutorial Chapters",
  chaptersIntro: "Pick a timestamp to jump straight to that chapter on YouTube.",
  projectProcess: "How the workflow runs",
  processOne: "Start with a premise",
  processOneDesc: "Write a one-line story setup or gather character and atmosphere references.",
  processTwo: "Break down shot prompts",
  processTwoDesc: "Split the story into shots and flesh out action, framing, setting and characters.",
  processThree: "Generate & stitch locally",
  processThreeDesc: "Run MiniMax H3 through ComfyUI context loops, then stitch clips into a complete film.",
  relatedTitle: "Keep Exploring",
  relatedH3: "MiniMax H3 Encyclopedia",
  relatedH3Desc: "Broader model benchmarks and generation modes on Bilibili (Chinese).",
  relatedLoopDesc: "The context-loop custom nodes used in this workflow.",
  relatedToolsDesc: "Grab the V9 bundle, model checklist, cloud mirrors and open-source tools.",
  chapterTime0: "00:00", chapterTitle0: "Results showcase",
  chapterTime1: "01:08", chapterTitle1: "Why this pipeline",
  chapterTime2: "02:30", chapterTitle2: "How it works",
  chapterTime3: "04:48", chapterTitle3: "Environment setup",
  chapterTime4: "08:02", chapterTitle4: "Long text-to-video",
  chapterTime5: "18:34", chapterTitle5: "Prompt enhancement",
  chapterTime6: "24:18", chapterTitle6: "Long reference-to-video",
  chapterTime7: "32:28", chapterTitle7: "Summary",
};

const motionReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

/* ============================================================================
   1. WEB AUDIO MICRO-SOUNDS (Off by default until toggled ON)
   ============================================================================ */
let soundOn = false;
let audioCtx = null;

function ensureAudio() {
  if (!soundOn) return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
  return audioCtx;
}

const SoundFX = {
  tick() {
    const ctx = ensureAudio();
    if (!ctx) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(760, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(320, ctx.currentTime + 0.025);
    g.gain.setValueAtTime(0.035, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.03);
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 0.032);
  },
  sparkle() {
    const ctx = ensureAudio();
    if (!ctx) return;
    [659.25, 880, 1174.66].forEach((freq, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t = ctx.currentTime + i * 0.045;
      o.type = "sine";
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.04, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.2);
    });
  },
  diceRoll() {
    const ctx = ensureAudio();
    if (!ctx) return;
    [0, 0.07, 0.15, 0.25, 0.39, 0.57, 0.78].forEach((delay, idx) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t = ctx.currentTime + delay;
      o.type = "triangle";
      o.frequency.setValueAtTime(520 + (idx % 3) * 140, t);
      o.frequency.exponentialRampToValueAtTime(190, t + 0.032);
      g.gain.setValueAtTime(0.045 - idx * 0.004, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.045);
    });
  },
  pluck(idx = 0) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const notes = [392.0, 440.0, 493.88, 587.33, 659.25, 783.99, 880.0];
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(notes[Math.abs(idx) % notes.length], ctx.currentTime);
    g.gain.setValueAtTime(0.03, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.26);
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 0.28);
  },
  snap() {
    const ctx = ensureAudio();
    if (!ctx) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(420, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(660, ctx.currentTime + 0.08);
    g.gain.setValueAtTime(0.04, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.11);
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 0.12);
  },
};

const soundBtn = document.getElementById("sound-toggle");
function syncSoundBtn() {
  if (!soundBtn) return;
  soundBtn.setAttribute("aria-pressed", String(soundOn));
  soundBtn.textContent = soundOn ? "SOUND: ON" : "SOUND: OFF";
}
soundBtn?.addEventListener("click", () => {
  soundOn = !soundOn;
  syncSoundBtn();
  if (soundOn) SoundFX.sparkle();
});
syncSoundBtn();

/* ============================================================================
   2. HOLOGRAPHIC AVATAR STICKER
   ============================================================================ */
const sticker = document.getElementById("holo-sticker");
if (sticker) {
  sticker.addEventListener("pointermove", e => {
    if (motionReduced.matches || !finePointer.matches) return;
    const rect = sticker.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    sticker.style.setProperty("--rx", `${((0.5 - py) * 26).toFixed(1)}deg`);
    sticker.style.setProperty("--ry", `${((px - 0.5) * 26).toFixed(1)}deg`);
    sticker.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    sticker.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    sticker.style.setProperty("--glare", "1");
  });
  sticker.addEventListener("pointerleave", () => {
    sticker.style.setProperty("--rx", "0deg");
    sticker.style.setProperty("--ry", "0deg");
    sticker.style.setProperty("--glare", "0");
  });
  let bubbleTimer = 0;
  sticker.addEventListener("click", () => {
    SoundFX.sparkle();
    sticker.classList.remove("popped");
    void sticker.offsetWidth;
    sticker.classList.add("popped", "show-bubble");
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => sticker.classList.remove("show-bubble"), 1900);
  });
}

/* ============================================================================
   3. INLINE EXCALIDRAW LAMB WRITES "mie", BOOPS THE DOT, THEN PLAYS BESIDE IT
   ============================================================================ */
const sheepCanvas = document.getElementById("sheep-sig-canvas");
const miePath = document.getElementById("mie-path");
const mieDot = document.getElementById("mie-dot");
const sheepActor = document.getElementById("sheep-actor");
const sheepBaa = document.getElementById("sheep-baa");

if (sheepCanvas && miePath && mieDot && sheepActor) {
  const totalLen = miePath.getTotalLength();
  const restPos = { x: 204, y: 56 };
  let animId = 0;
  let isPlaying = false;

  function placeSheep(x, y, flip = 1) {
    sheepActor.setAttribute("transform", `translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${flip}, 1)`);
  }

  function finishStatic() {
    miePath.style.strokeDasharray = `${totalLen}`;
    miePath.style.strokeDashoffset = "0";
    mieDot.classList.add("placed");
    placeSheep(restPos.x, restPos.y, 1);
    sheepActor.classList.add("idle");
    isPlaying = false;
  }

  function runSheepShow() {
    cancelAnimationFrame(animId);
    if (motionReduced.matches) {
      finishStatic();
      return;
    }
    isPlaying = true;
    sheepActor.classList.remove("idle", "hop");
    mieDot.classList.remove("placed");
    miePath.style.strokeDasharray = `${totalLen}`;
    miePath.style.strokeDashoffset = `${totalLen}`;

    const startTime = performance.now();
    const writeDur = 1350;
    const hopDotDur = 460;
    const settleDur = 440;
    let dotPlaced = false;

    const endPt = miePath.getPointAtLength(totalLen);
    const dotTarget = { x: 86, y: 28 };

    function tick(now) {
      const elapsed = now - startTime;
      if (elapsed <= writeDur) {
        const p = elapsed / writeDur;
        const easeP = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        miePath.style.strokeDashoffset = `${totalLen * (1 - easeP)}`;
        const pt = miePath.getPointAtLength(easeP * totalLen);
        const bounce = -Math.abs(Math.sin(p * Math.PI * 9)) * 4;
        placeSheep(pt.x + 12, pt.y + bounce + 2, 1);
      } else if (elapsed <= writeDur + hopDotDur) {
        miePath.style.strokeDashoffset = "0";
        const p = (elapsed - writeDur) / hopDotDur;
        const x = endPt.x + 12 + (dotTarget.x - (endPt.x + 12)) * p;
        const yLinear = endPt.y + (dotTarget.y - endPt.y) * p;
        const arc = -Math.sin(p * Math.PI) * 20;
        placeSheep(x, yLinear + arc, -1);
      } else if (elapsed <= writeDur + hopDotDur + settleDur) {
        if (!dotPlaced) {
          dotPlaced = true;
          mieDot.classList.add("placed");
          SoundFX.sparkle();
        }
        const p = (elapsed - writeDur - hopDotDur) / settleDur;
        const easeP = 1 - Math.pow(1 - p, 3);
        const x = dotTarget.x + (restPos.x - dotTarget.x) * easeP;
        const yLinear = dotTarget.y + (restPos.y - dotTarget.y) * easeP;
        const arc = -Math.sin(p * Math.PI) * 22;
        placeSheep(x, yLinear + arc, 1);
      } else {
        finishStatic();
        return;
      }
      animId = requestAnimationFrame(tick);
    }
    animId = requestAnimationFrame(tick);
  }

  let baaTimer = 0;
  function petSheep(e) {
    e.stopPropagation();
    if (isPlaying) return;
    SoundFX.sparkle();
    sheepActor.classList.remove("hop");
    void sheepActor.getBoundingClientRect();
    sheepActor.classList.add("hop");
    if (sheepBaa) sheepBaa.textContent = language === "en" ? "baa~ ✦" : "咩~ ✦";
    sheepCanvas.classList.add("baa");
    clearTimeout(baaTimer);
    baaTimer = setTimeout(() => {
      sheepCanvas.classList.remove("baa");
      sheepActor.classList.remove("hop");
    }, 1150);
  }

  sheepActor.addEventListener("click", petSheep);
  sheepCanvas.addEventListener("click", () => {
    SoundFX.tick();
    runSheepShow();
  });
  sheepCanvas.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      SoundFX.tick();
      runSheepShow();
    }
  });

  setTimeout(runSheepShow, 240);
}

/* ============================================================================
   4. DRAGGABLE + DOUBLE-CLICK ROLLING 3D GLASS DICE
   ============================================================================ */
const diceHome = document.getElementById("dice-home");
const diceToy = document.getElementById("dice-toy");
const diceGhost = document.getElementById("dice-ghost");
const diceResult = document.getElementById("dice-result");
const diceResultNum = document.getElementById("dice-result-num");
const diceResultText = document.getElementById("dice-result-text");

if (diceHome && diceToy) {
  const FACE_ANGLES = {
    1: { x: 0, y: 0 },
    2: { x: 0, y: -90 },
    3: { x: -90, y: 0 },
    4: { x: 90, y: 0 },
    5: { x: 0, y: 90 },
    6: { x: 0, y: 180 },
  };
  const DIE_SYMBOLS = ["", "⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

  let tx = 0, ty = 0, rx = -22, ry = 28, rz = 0;
  let lastFace = 1;
  let dragging = false, moved = false;
  let startX = 0, startY = 0, baseTx = 0, baseTy = 0;
  let resultTimer = 0;

  function applyDice() {
    diceToy.style.setProperty("--tx", `${tx}px`);
    diceToy.style.setProperty("--ty", `${ty}px`);
    diceToy.style.setProperty("--rx", `${rx}deg`);
    diceToy.style.setProperty("--ry", `${ry}deg`);
    diceToy.style.setProperty("--rz", `${rz}deg`);
    diceHome.classList.toggle("displaced", Math.hypot(tx, ty) > 14);
  }

  function rollDice() {
    let next = Math.floor(Math.random() * 6) + 1;
    if (next === lastFace) next = (next % 6) + 1;
    lastFace = next;

    const target = FACE_ANGLES[next];
    rx = Math.round(rx / 360) * 360 + 720 + target.x - 10;
    ry = Math.round(ry / 360) * 360 + 720 + target.y + 12;
    rz = 0;

    diceResult?.classList.remove("visible");
    diceToy.classList.add("rolling");
    diceToy.style.setProperty("--tz-hop", "-18px");
    applyDice();
    SoundFX.diceRoll();

    setTimeout(() => diceToy.style.setProperty("--tz-hop", "0px"), 340);
    setTimeout(() => {
      diceToy.classList.remove("rolling");
      SoundFX.sparkle();
      if (diceResult && diceResultNum && diceResultText) {
        diceResultNum.textContent = `${DIE_SYMBOLS[next]} ROLL #${next}`;
        diceResultText.textContent = DICE_FORTUNES[language][next];
        diceResult.classList.add("visible");
        clearTimeout(resultTimer);
        resultTimer = setTimeout(() => diceResult.classList.remove("visible"), 5200);
      }
    }, 1020);
  }

  diceToy.addEventListener("pointerdown", e => {
    dragging = true;
    moved = false;
    diceToy.classList.remove("returning", "rolling");
    diceToy.classList.add("dragging");
    diceToy.setPointerCapture(e.pointerId);
    startX = e.clientX;
    startY = e.clientY;
    baseTx = tx;
    baseTy = ty;
  });

  diceToy.addEventListener("pointermove", e => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.hypot(dx, dy) > 4) {
      moved = true;
      diceResult?.classList.remove("visible");
    }
    tx = baseTx + dx;
    ty = baseTy + dy;
    ry = 28 + dx * 0.45;
    rx = -22 - dy * 0.45;
    applyDice();
  });

  function stopDrag() {
    if (!dragging) return;
    dragging = false;
    diceToy.classList.remove("dragging");
  }
  diceToy.addEventListener("pointerup", stopDrag);
  diceToy.addEventListener("pointercancel", stopDrag);

  diceToy.addEventListener("dblclick", e => {
    e.preventDefault();
    if (!moved) rollDice();
  });

  diceGhost?.addEventListener("click", () => {
    tx = 0; ty = 0; rx = -22; ry = 28; rz = 0;
    diceToy.classList.add("returning");
    applyDice();
    SoundFX.snap();
  });

  diceToy.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      rollDice();
      return;
    }
    const step = 20;
    if (e.key === "ArrowRight") ry += step;
    else if (e.key === "ArrowLeft") ry -= step;
    else if (e.key === "ArrowUp") rx += step;
    else if (e.key === "ArrowDown") rx -= step;
    else return;
    e.preventDefault();
    applyDice();
    SoundFX.tick();
  });
}

/* ============================================================================
   5. PLUCKABLE AMBIENT BACKGROUND GRID CANVAS
   ============================================================================ */
const gridCanvas = document.getElementById("pluck-canvas");
if (gridCanvas && !motionReduced.matches) {
  const ctx = gridCanvas.getContext("2d");
  const spacing = 46;
  let vStrings = [], hStrings = [];
  let prevMouse = null;
  let lastPluckTime = 0;

  function buildStrings() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    gridCanvas.width = window.innerWidth * dpr;
    gridCanvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    vStrings = [];
    hStrings = [];
    for (let x = spacing; x < window.innerWidth; x += spacing) {
      vStrings.push({ pos: x, disp: 0, vel: 0, hit: window.innerHeight * 0.7 });
    }
    for (let y = spacing; y < window.innerHeight; y += spacing) {
      hStrings.push({ pos: y, disp: 0, vel: 0, hit: window.innerWidth * 0.8 });
    }
  }
  window.addEventListener("resize", buildStrings, { passive: true });
  buildStrings();

  window.addEventListener("pointermove", e => {
    const mx = e.clientX, my = e.clientY;
    if (prevMouse && mx > window.innerWidth * 0.42 && my > window.innerHeight * 0.35) {
      const dx = mx - prevMouse.x, dy = my - prevMouse.y;
      const now = performance.now();
      vStrings.forEach((s, i) => {
        if ((prevMouse.x < s.pos && mx >= s.pos) || (prevMouse.x > s.pos && mx <= s.pos)) {
          s.vel += Math.max(-18, Math.min(18, dx * 0.65));
          s.hit = my;
          if (now - lastPluckTime > 65) { SoundFX.pluck(i); lastPluckTime = now; }
        }
      });
      hStrings.forEach((s, i) => {
        if ((prevMouse.y < s.pos && my >= s.pos) || (prevMouse.y > s.pos && my <= s.pos)) {
          s.vel += Math.max(-18, Math.min(18, dy * 0.65));
          s.hit = mx;
          if (now - lastPluckTime > 65) { SoundFX.pluck(i + 2); lastPluckTime = now; }
        }
      });
    }
    prevMouse = { x: mx, y: my };
  }, { passive: true });

  function drawGrid() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (const s of vStrings) {
      s.vel += -0.16 * s.disp; s.vel *= 0.86; s.disp += s.vel;
      if (Math.abs(s.disp) < 0.05 && Math.abs(s.vel) < 0.05) { s.disp = 0; s.vel = 0; }
      const energy = Math.min(1, Math.abs(s.disp) / 14);
      ctx.beginPath();
      ctx.moveTo(s.pos, 0);
      ctx.quadraticCurveTo(s.pos + s.disp * 2.2, s.hit, s.pos, window.innerHeight);
      ctx.strokeStyle = energy > 0.04 ? `rgba(59, 91, 240, ${0.14 + energy * 0.44})` : "rgba(63, 136, 248, 0.12)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    for (const s of hStrings) {
      s.vel += -0.16 * s.disp; s.vel *= 0.86; s.disp += s.vel;
      if (Math.abs(s.disp) < 0.05 && Math.abs(s.vel) < 0.05) { s.disp = 0; s.vel = 0; }
      const energy = Math.min(1, Math.abs(s.disp) / 14);
      ctx.beginPath();
      ctx.moveTo(0, s.pos);
      ctx.quadraticCurveTo(s.hit, s.pos + s.disp * 2.2, window.innerWidth, s.pos);
      ctx.strokeStyle = energy > 0.04 ? `rgba(52, 120, 184, ${0.12 + energy * 0.36})` : "rgba(23, 21, 19, 0.06)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    requestAnimationFrame(drawGrid);
  }
  requestAnimationFrame(drawGrid);
}

/* ============================================================================
   6. CURATED VIDEOS (ZH = Bilibili Only, EN = YouTube Only) + HOVER PREVIEW
   ============================================================================ */
const copyTargets = [...document.querySelectorAll("[data-copy]")];
const labelTargets = [...document.querySelectorAll("[data-label]")];
const altTargets = [...document.querySelectorAll("[data-alt]")];
const linkTargets = [...document.querySelectorAll("[data-href-en]")].map(link => [link, link.getAttribute("href")]);
const langButtons = [...document.querySelectorAll("[data-lang]")];

const chinese = Object.fromEntries([
  ...copyTargets.map(el => [el.dataset.copy, el.textContent]),
  ...labelTargets.map(el => [el.dataset.label, el.getAttribute("aria-label")]),
  ...altTargets.map(el => [el.dataset.alt, el.getAttribute("alt")]),
]);

const description = document.querySelector('meta[name="description"]');
const originalDescription = description ? description.content : "";
let language = "zh";
let activeCategory = "all";

const filterRoot = document.getElementById("video-filters");
const videoListRoot = document.getElementById("video-list");
const hoverPreview = document.getElementById("hover-preview");
const hoverImg = document.getElementById("hover-preview-img");
const hoverCap = document.getElementById("hover-preview-cap");

function movePreview(e) {
  if (!hoverPreview || !finePointer.matches) return;
  const x = Math.min(window.innerWidth - 292, e.clientX + 24);
  const y = Math.max(16, Math.min(window.innerHeight - 200, e.clientY - 88));
  hoverPreview.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1)`;
}

function renderVideos() {
  if (!filterRoot || !videoListRoot) return;
  const pool = language === "en" ? VIDEOS_EN : VIDEOS_ZH;

  filterRoot.innerHTML = "";
  for (const cat of VIDEO_CATEGORIES) {
    const count = cat.key === "all" ? pool.length : pool.filter(v => v.category === cat.key).length;
    if (cat.key !== "all" && count === 0) continue;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cat-btn";
    btn.textContent = cat[language];
    btn.setAttribute("aria-pressed", String(activeCategory === cat.key));
    btn.addEventListener("click", () => {
      activeCategory = cat.key;
      SoundFX.tick();
      renderVideos();
      filterRoot.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
    });
    filterRoot.appendChild(btn);
  }

  const items = activeCategory === "all" ? pool : pool.filter(v => v.category === activeCategory);
  videoListRoot.innerHTML = "";

  items.forEach(item => {
    const extAttrs = item.external ? ' target="_blank" rel="noopener noreferrer"' : "";
    const row = document.createElement("a");
    row.className = "index-row";
    row.href = item.url;
    if (item.external) {
      row.target = "_blank";
      row.rel = "noopener noreferrer";
    }

    row.innerHTML = `
      <div class="row-main">
        <div class="row-title-line">
          <span class="row-title">${item.title}</span>
          <span class="row-tag">${item.tag}</span>
        </div>
        <span class="row-desc">${item.desc}</span>
      </div>
      <span class="row-arrow" aria-hidden="true">↗</span>
    `;

    row.addEventListener("mouseenter", e => {
      SoundFX.tick();
      if (hoverPreview && hoverImg && finePointer.matches) {
        hoverImg.src = item.image;
        hoverImg.alt = item.title;
        if (hoverCap) hoverCap.textContent = item.previewCap;
        hoverPreview.classList.add("visible");
        movePreview(e);
      }
    });
    row.addEventListener("mousemove", movePreview);
    row.addEventListener("mouseleave", () => hoverPreview?.classList.remove("visible"));

    videoListRoot.appendChild(row);
  });
}

/* ============================================================================
   7. LANGUAGE SWITCH, VIDEO LIGHTBOX, PASSCODE COPY & TELEMETRY
   ============================================================================ */
function setLanguage(next) {
  language = next;
  activeCategory = "all";
  const dict = next === "en" ? english : chinese;
  document.documentElement.lang = next === "en" ? "en" : "zh-CN";
  if (description) {
    description.content = next === "en" && description.dataset.descriptionEn
      ? description.dataset.descriptionEn
      : originalDescription;
  }
  for (const el of copyTargets) {
    if (dict[el.dataset.copy] !== undefined) el.textContent = dict[el.dataset.copy];
  }
  for (const el of labelTargets) {
    if (dict[el.dataset.label] !== undefined) el.setAttribute("aria-label", dict[el.dataset.label]);
  }
  for (const el of altTargets) {
    if (dict[el.dataset.alt] !== undefined) el.setAttribute("alt", dict[el.dataset.alt]);
  }
  for (const [link, original] of linkTargets) {
    link.setAttribute("href", next === "en" ? link.dataset.hrefEn : original);
  }
  for (const btn of langButtons) {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === next));
  }
  renderVideos();
}

for (const btn of langButtons) {
  btn.addEventListener("click", () => {
    SoundFX.tick();
    setLanguage(btn.dataset.lang);
    try { localStorage.setItem("sweetvalberry-language", language); } catch {}
  });
}

const dialog = document.querySelector(".video-dialog");
const videoTitle = document.querySelector("#video-title");
const embedSlot = document.querySelector(".video-embed");
const videoExternal = document.querySelector(".video-external");
const videoLinkCopy = document.querySelector(".video-link-copy");

function videoLinks(project) {
  const { platform, id } = project[language];
  const start = project.time ?? 0;
  if (platform === "bilibili") {
    return {
      platform: "Bilibili",
      watch: `https://www.bilibili.com/video/${id}/${start ? `?t=${start}` : ""}`,
      embed: `https://player.bilibili.com/player.html?bvid=${id}&autoplay=1&t=${start}`,
    };
  }
  return {
    platform: "YouTube",
    watch: `https://www.youtube.com/watch?v=${id}${start ? `&t=${start}s` : ""}`,
    embed: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&start=${start}`,
  };
}

function createEmbed(link, title) {
  const frame = document.createElement("iframe");
  frame.src = link;
  frame.title = title;
  frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  frame.allowFullscreen = true;
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  return frame;
}

function playProject(project) {
  if (!dialog || !project) return;
  const links = videoLinks(project);
  const copy = language === "en" ? english : chinese;
  const title = copy[project.title] || "MiniMax H3";
  videoTitle.textContent = title;
  videoExternal.href = links.watch;
  videoLinkCopy.textContent = language === "en"
    ? `Full tutorial on ${links.platform}`
    : `在 ${links.platform} 看完整教程`;

  if (project.sample) {
    const video = document.createElement("video");
    video.src = project.sample;
    video.poster = "assets/feature.jpg";
    video.autoplay = true;
    video.controls = true;
    video.playsInline = true;
    video.addEventListener("error", () => {
      if (video.isConnected) embedSlot.replaceChildren(createEmbed(links.embed, title));
    }, { once: true });
    embedSlot.replaceChildren(video);
  } else {
    embedSlot.replaceChildren(createEmbed(links.embed, title));
  }
  dialog.showModal();
  videoTitle.focus();
}

for (const trigger of document.querySelectorAll("[data-video]")) {
  trigger.addEventListener("click", e => {
    e.preventDefault();
    SoundFX.tick();
    playProject(projects[trigger.dataset.video]);
  });
}

dialog?.querySelector(".video-close")?.addEventListener("click", () => dialog.close());
dialog?.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
dialog?.addEventListener("close", () => embedSlot.replaceChildren());

async function tryCopyText(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {}
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    ta.style.pointerEvents = "none";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return Boolean(ok);
  } catch {
    return false;
  }
}

for (const chip of document.querySelectorAll(".pwd-chip")) {
  let resetTimer = 0;
  chip.addEventListener("click", async e => {
    e.preventDefault();
    e.stopPropagation();
    const code = chip.dataset.code || chip.textContent.trim();
    chip.textContent = code; // Always keep the actual code intact and selectable

    let statusEl = chip.parentElement?.querySelector(".pwd-status");
    if (!statusEl && chip.parentElement) {
      statusEl = document.createElement("span");
      statusEl.className = "pwd-status";
      statusEl.setAttribute("role", "status");
      statusEl.setAttribute("aria-live", "polite");
      chip.insertAdjacentElement("afterend", statusEl);
    }

    const copied = await tryCopyText(code);
    clearTimeout(resetTimer);

    if (copied) {
      SoundFX.sparkle();
      chip.classList.add("copied");
      if (statusEl) {
        statusEl.classList.remove("failed");
        statusEl.textContent = language === "en" ? "Copied ✓" : "已复制 ✓";
      }
    } else {
      chip.classList.remove("copied");
      if (statusEl) {
        statusEl.classList.add("failed");
        statusEl.textContent = language === "en" ? "Select to copy" : "请手动复制";
      }
    }

    resetTimer = setTimeout(() => {
      chip.classList.remove("copied");
      if (statusEl) statusEl.textContent = "";
    }, 1800);
  });
}

const teleTime = document.getElementById("tele-time");
const teleViewport = document.getElementById("tele-viewport");
function updateTelemetry() {
  if (teleTime) {
    const now = new Date();
    const pad = n => String(n).padStart(2, "0");
    teleTime.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  }
  if (teleViewport) {
    teleViewport.textContent = `VIEWPORT ${window.innerWidth}×${window.innerHeight}`;
  }
}
updateTelemetry();
if (teleTime) setInterval(updateTelemetry, 1000);
window.addEventListener("resize", updateTelemetry, { passive: true });

if (document.body.classList.contains("portfolio-home")) {
  const librarySections = ["#downloads", "#platform-mirrors", "#prompts", "#open-source"];
  const openLibrarySection = () => {
    const { hash, search } = window.location;
    if (librarySections.includes(hash)) window.location.replace(`resources.html${search}${hash}`);
  };
  window.addEventListener("hashchange", openLibrarySection);
  openLibrarySection();
}

let savedLang = "zh";
try {
  if (localStorage.getItem("sweetvalberry-language") === "en") savedLang = "en";
} catch {}
setLanguage(savedLang);
