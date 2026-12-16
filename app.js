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
  libraryDocumentTitle: "My ComfyUI · SweetValberry",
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
  bundleTitle: "ComfyUI Bundle",
  bundleVariants: "Check the build guide below before downloading. For learning purposes only.",
  downloadModels: "Model Library",
  downloadModelsDesc: "Choose the base models, CLIP, VAEs and LoRAs you need",
  downloadWorkflows: "Workflow Collection",
  downloadWorkflowsDesc: "Download JSON workflows to import into ComfyUI",
  mirrorTitle: "Cloud GPU Images",
  mirrorPreviewList: "Qingjiao Cloud · Featurize · Cephalon Cloud",
  promptTitle: "Prompt Guides",
  promptPreviewList: "MiniMax H3 · Flux Kontext · LTX 2.5",

  indexTools: "Tools I Make",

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
  libraryTitle: "My ComfyUI",
  libraryIntro: "Get the V9 bundle or download models and workflows for your existing ComfyUI setup.",
  mirrorsIntro: "Run ComfyUI in the cloud. Check each provider’s pricing before starting an instance.",
  promptsIntro: "Browse my prompt notes by model and task. Feishu may ask you to sign in.",
  resourceNav: "Resource sections",
  navBundle: "ComfyUI Bundle",
  navDownloads: "Downloads",
  navMirrors: "Cloud images",
  navPrompts: "Prompts",
  bundleDesc: "V9 includes a launcher, the WebUI workbench, common custom nodes and sample workflows.",
  bundleRelease: "Watch setup video",
  bundleSelection: "Bundle build guide",
  bundleGuide: "For older GPUs, start with CU126. Choose Base if you have models, or CU130 Large to try all 51 workflows.",
  modelsDownloadHeading: "Model drive links",
  modelsDownloadNote: "Passcodes are included in the links — pick only the models you need.",
  workflowsDownloadHeading: "Workflow drive links",
  workflowsDownloadNote: "Ready-to-import ComfyUI JSON workflows from my tutorials and daily stack.",
  bundleDownload: "Download the bundle",
  quarkDrive: "Quark Drive",
  baiduDrive: "Baidu Drive",
  copyPasscode: "Copy code",
  bundleCompatibility: "Compatibility",
  bundlePerformance: "Performance",
  bundleWithModels: "Large · With models",
  bundleWithoutModels: "Base · No models",
  bundleSeeReady: "51 ready-to-use workflows",
  bundleModels: "Model list on Feishu",
  bundleReadyIntro: "Look up the names below in the 开箱即用 folder in the ComfyUI sidebar.",
  bundleReadyImage: "Image generation",
  bundleReadyEdit: "Image editing",
  bundleReadyVideo: "Video generation and motion transfer",
  bundleReadyAudio: "Voice and music",
  bundleReadyUtility: "Utilities and post-processing",
  bundleHelp: "Startup troubleshooting",
  bundleHelpTag: "Feishu",
  bundleHelpDesc: "Check GPU drivers, missing dependencies and crashes at startup.",
  mirrorDocs: "Image guide",
  qingjiao: "Qingjiao Cloud",
  qingjiaoDesc: "Use ComfyUI to generate videos, swap outfits and edit images.",
  featurizeDesc: "Generate videos with MiniMax H3 and LTX 2.5.",
  cephalon: "Cephalon Cloud",
  cephalonDesc: "This cloud image corresponds to the ComfyUI V6 bundle.",
  mirrorInvite: "Sign up via invite",
  mirrorOpen: "View image",
  promptCatalog: "Full catalog on Feishu",
  promptImage: "Image generation and editing",
  promptVideo: "Video generation and restyling",
  promptMoreImage: "More image guides (7)",
  promptMoreVideo: "More video guides (2)",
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
  promptShotList: "Office Cats storyboard and prompt guide",
  promptScail: "SCAIL-2 prompt handbook",
  promptLtx2: "LTX-2 system prompting",
  promptBernini: "Bernini node system prompts",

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
  soundBtn.textContent = document.documentElement.lang === "en"
    ? (soundOn ? "Sound on" : "Sound off")
    : (soundOn ? "音效：开" : "音效：关");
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
      ctx.strokeStyle = energy > 0.04 ? `rgba(33, 100, 171, ${0.15 + energy * 0.42})` : "rgba(33, 100, 171, 0.13)";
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
      ctx.strokeStyle = energy > 0.04 ? `rgba(43, 97, 166, ${0.13 + energy * 0.36})` : "rgba(58, 46, 34, 0.07)";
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
function renderLibrary() {
  const library = document.querySelector(".library");
  if (!library) return;
  const copy = language === "en" ? english : chinese;
  const tabs = [...library.querySelectorAll(".jump-pills a")];
  // Show all resource sections vertically so Cloud Mirrors and Prompt Handbooks are immediately discoverable.
  for (const part of library.querySelectorAll(":scope > .sub-section")) part.hidden = false;
  const active = tabs.find(tab => tab.hash === location.hash) || tabs[0];
  for (const tab of tabs) {
    if (tab === active) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  }
  document.title = copy.libraryDocumentTitle || (copy.libraryTitle + " · SweetValberry");
}

// Keep jump-pills synced as the user scrolls through the resource sections.
const libraryEl = document.querySelector(".library");
if (libraryEl) {
  const navTabs = [...libraryEl.querySelectorAll(".jump-pills a")];
  const navSections = navTabs
    .map(tab => ({ tab, el: document.getElementById(tab.hash.slice(1)) }))
    .filter(item => item.el);
  const syncActiveTab = () => {
    const threshold = 180;
    let current = navSections[0];
    for (const item of navSections) {
      if (item.el.getBoundingClientRect().top <= threshold) current = item;
    }
    if (!current) return;
    for (const { tab } of navSections) {
      if (tab === current.tab) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    }
  };
  window.addEventListener("scroll", syncActiveTab, { passive: true });
}

// Varied & randomized die-cut sticker lamb flock on resources.html
if (document.querySelector(".library")) {
  const WOOL_PATH = "M16 28 Q16 20 25 21 Q29 13 36 18 Q43 12 49 19 Q58 17 62 25 Q66 29 61 35 Q67 41 61 47 Q59 54 50 53 Q45 58 38 54 Q32 59 25 53 Q16 55 13 47 Q6 44 10 36 Q8 31 16 28Z";
  const TAIL_PATH = "M14 36 Q7 36 5 29 Q4 25 7 26 Q10 31 16 30";
  const LEGS_PATH = "M22 47 L21 61 Q17 62 18 65 L25 65 Q27 60 30 51 M44 51 L44 64 L50 65 Q52 64 49 61 L51 49 M55 48 Q57 52 64 54 L68 50 Q66 47 63 50 L61 46";
  const BACK_EAR = "M71 25 Q76 17 84 17 Q83 26 76 30Z";
  const HEAD_PATH = "M58 29 Q60 22 68 22 Q76 22 77 32 Q84 35 81 40 Q78 46 70 46 Q62 45 59 40 Q56 35 58 29Z";
  const FRONT_EAR = "M64 25 Q55 22 51 28 Q54 37 60 35 Q65 32 66 28";
  const HATCH_LINES = "M8 49 28 61 M9 43 36 60 M14 41 45 60 M20 39 55 60 M28 39 63 58 M35 37 68 55 M43 36 69 51 M53 37 69 47";

  const BREEDS = [
    {
      id: "classic",
      baa: { zh: "咩~ ✦", en: "baa~ ✦" },
      wool: "#fffdfa", hatch: "#8a7965", head: "#fffdfa", legs: "#fffdfa",
      earBack: "#fffdfa", earFront: "#f7d5d2", earMarks: "#c93b55",
      extraOutline: "", extraArt: "",
      eye: `<path d="M71 31.5q1.9-.2 1.8 1.7-.2 1.6-1.55 1.3-1.3-.2-1.15-1.7.1-.8.9-1.3Z" fill="#1d1b17" stroke="none"/>`
    },
    {
      id: "blackface",
      baa: { zh: "咩呜~ ✦", en: "baa! ✦" },
      wool: "#fffdfa", hatch: "#7d746d", head: "#382f2a", legs: "#382f2a",
      earBack: "#382f2a", earFront: "#4b403a", earMarks: "#7b655c", mouthStroke: "#f6efe4",
      extraOutline: "",
      extraArt: `<path d="M62 24 Q63 17 69 17 Q74 17 75 22 Q79 21 78 26 Q72 25 65 26Z" fill="#fffdfa"/>`,
      eye: `<circle cx="72" cy="33" r="2.2" fill="#fffdf8" stroke="none"/><circle cx="72.6" cy="32.6" r="0.9" fill="#1d1b17" stroke="none"/>`
    },
    {
      id: "berry",
      baa: { zh: "莓咩~ ✦", en: "berry~ ✦" },
      wool: "#fffdfa", hatch: "#9a7a78", head: "#fffdfa", legs: "#fffdfa",
      earBack: "#fffdfa", earFront: "#f7d5d2", earMarks: "#c93b55",
      extraOutline: `<path d="M55 22 Q56 9 69 10 Q82 11 82 22 Q72 24 55 22Z"/><path d="M68 10 Q71 4 75 5"/>`,
      extraArt: `
        <path d="M55 22 Q56 10 69 10.5 Q81 11 81.5 22 Q70 24.5 55 22Z" fill="#cf4f63"/>
        <path d="M67.5 10.5 Q69.5 5.5 73 5.5" fill="none" stroke="#5b3a2e" stroke-width="2"/>
        <path d="M67 10.5 Q61 6 59 10.5 Q63 13 67 10.5Z" fill="#82bd9e" stroke="#1d1b17" stroke-width="1.6"/>
        <circle cx="63" cy="16.5" r="1.05" fill="#fae29e" stroke="none"/>
        <circle cx="70" cy="15.5" r="1.05" fill="#fae29e" stroke="none"/>
        <circle cx="75.5" cy="18" r="1.05" fill="#fae29e" stroke="none"/>`,
      eye: `<path d="M69.8 33.5 Q72.2 30.8 74.6 33.5" fill="none" stroke="#1d1b17" stroke-width="2"/>`
    },
    {
      id: "sleepy",
      baa: { zh: "zzZ~ ☁", en: "zzZ~ ☁" },
      wool: "#fbf5e9", hatch: "#8c8172", head: "#fffdfa", legs: "#fffdfa",
      earBack: "#fffdfa", earFront: "#f5d7d5", earMarks: "#c96a7a",
      extraOutline: `<path d="M57 22 Q60 6 77 11 Q85 14 88 23 L84 25 Q76 19 60 24Z"/><circle cx="88" cy="24" r="4"/>`,
      extraArt: `
        <path d="M57 22 Q61 7 77 11.5 Q85 14 87.5 23 L83.5 24.5 Q75 18.5 59.5 23.5Z" fill="#6f97ca"/>
        <path d="M62 15.5 Q69 13 76 16" fill="none" stroke="#eef4fc" stroke-width="2.1"/>
        <path d="M60 20 Q68 17.5 78 21" fill="none" stroke="#eef4fc" stroke-width="1.9"/>
        <circle cx="87.5" cy="24" r="3.8" fill="#fffdf8"/>
        <path d="M84 8 H90 L84 14 H90" fill="none" stroke="#5376a6" stroke-width="1.6"/>`,
      eye: `<path d="M69.6 32.8 Q72.1 35.3 74.6 32.8" fill="none" stroke="#1d1b17" stroke-width="1.95"/>`
    },
    {
      id: "scarf",
      baa: { zh: "暖呼呼~", en: "cozy~ ✦" },
      wool: "#f1e1c6", hatch: "#a6855c", head: "#fbf3e6", legs: "#c79e72",
      earBack: "#e9d2b0", earFront: "#eab8b0", earMarks: "#b95c54",
      extraOutline: `<path d="M53 41 Q62 46 72 44 L73 50 Q63 53 53 48Z"/><path d="M52 46 L46 57 L53 59 L58 49Z"/>`,
      extraArt: `
        <path d="M52 46 L46.5 57.5 L53.5 59.5 L58.5 48.5Z" fill="#85bfae"/>
        <path d="M53.5 41.5 Q63 46.5 72.5 44 L73.5 49.8 Q63 52.5 53 47.5Z" fill="#85bfae"/>
        <path d="M59 44.5 L58.5 49.2 M66.5 45.2 L66.5 49.8 M49 54 L54.2 55.8" fill="none" stroke="#faf5e8" stroke-width="1.6"/>`,
      eye: `<path d="M70 32.5 L74.2 33.4 L70.2 34.8" fill="none" stroke="#1d1b17" stroke-width="1.85"/>`
    },
    {
      id: "glasses",
      baa: { zh: "灵感+1 ✦", en: "idea! ✦" },
      wool: "#fffdfa", hatch: "#7e7872", head: "#fffdfa", legs: "#fffdfa",
      earBack: "#fffdfa", earFront: "#f7d5d2", earMarks: "#c93b55",
      extraOutline: `<path d="M35 12 L37 16 L41 16.5 L38 19.5 L39 23.5 L35 21.5 L31 23.5 L32 19.5 L29 16.5 L33 16Z"/>`,
      extraArt: `
        <path d="M35 12.5 L36.8 16.2 L40.8 16.8 L37.9 19.6 L38.6 23.5 L35 21.6 L31.4 23.5 L32.1 19.6 L29.2 16.8 L33.2 16.2Z" fill="#f0bf54" stroke="#1d1b17" stroke-width="1.65"/>
        <circle cx="72" cy="33" r="4.8" fill="rgba(182, 214, 245, 0.34)" stroke="#b37f38" stroke-width="1.8"/>
        <path d="M67.2 32.5 L61 31.2" fill="none" stroke="#b37f38" stroke-width="1.65"/>`,
      eye: `<circle cx="72.2" cy="33" r="1.55" fill="#1d1b17" stroke="none"/>`
    }
  ];

  function resLambSvg(breed, uid) {
    const mouthColor = breed.mouthStroke || "#1d1b17";
    return `<svg viewBox="0 0 116 102" fill="none" aria-hidden="true">
      <defs>
        <path id="rw-${uid}" d="${WOOL_PATH}"/>
        <clipPath id="rc-${uid}"><use href="#rw-${uid}"/></clipPath>
      </defs>
      <g transform="translate(12, 18)" stroke="#fffdf8" stroke-width="11" stroke-linejoin="round" stroke-linecap="round" fill="#fffdf8">
        <path d="${TAIL_PATH}"/><path d="${LEGS_PATH}"/><use href="#rw-${uid}"/>
        <path d="${BACK_EAR}"/><path d="${HEAD_PATH}"/><path d="${FRONT_EAR}"/>${breed.extraOutline}
      </g>
      <g transform="translate(12, 18)" stroke="#1d1b17" stroke-width="2.25" stroke-linejoin="round" stroke-linecap="round">
        <path d="${TAIL_PATH}" fill="${breed.wool}"/>
        <path d="${LEGS_PATH}" fill="${breed.legs}"/>
        <use href="#rw-${uid}" fill="${breed.wool}" stroke="none"/>
        <path d="${HATCH_LINES}" clip-path="url(#rc-${uid})" fill="none" stroke="${breed.hatch}" stroke-width="1" opacity=".36"/>
        <use href="#rw-${uid}" fill="none"/>
        <path d="M16 25 Q20 18 26 20 Q31 13 37 17 M11 38 Q7 46 15 48 M27 55 Q32 60 39 56 Q45 58 51 54" fill="none" stroke-width="1" opacity=".45"/>
        <path d="${BACK_EAR}" fill="${breed.earBack}"/>
        <path d="${HEAD_PATH}" fill="${breed.head}"/>
        <path d="${FRONT_EAR}" fill="${breed.earFront}"/>
        <path d="M56 29 59 32 M59 27 62 30" stroke="${breed.earMarks}" stroke-width="1.05"/>
        <path d="M64 23 Q63 18 67 18 Q71 18 72 21 Q75 20 75 23" fill="${breed.wool}"/>
        <path d="M22 32 Q25 28 28 31 M36 25 Q40 21 43 24 M34 42 Q38 39 40 42" fill="none" stroke-width="1.55"/>
        <path d="m74 39 3 1.8 3-2" fill="none" stroke="${mouthColor}" stroke-width="1.45"/>
        <path d="m69 36 2 1.2m-3.2 .3 1.7 1.2" stroke="#c93b55" stroke-width="1.1"/>
        ${breed.eye}${breed.extraArt}
      </g>
    </svg>`;
  }

  const rand = (min, max) => min + Math.random() * (max - min);
  const randInt = (min, max) => Math.floor(rand(min, max + 1));
  const shuffled = arr => {
    const c = arr.slice();
    for (let i = c.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [c[i], c[j]] = [c[j], c[i]];
    }
    return c;
  };

  const flock = document.createElement("div");
  flock.className = "inner-lamb-flock";
  flock.setAttribute("aria-hidden", "true");
  document.body.appendChild(flock);

  const lambStates = [];
  let lambRaf = 0;

  function placeLamb(s) {
    s.el.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0)`;
  }

  function layoutFlock() {
    const shell = document.querySelector(".page-shell");
    const vw = document.documentElement.clientWidth;
    const docH = Math.max(document.documentElement.scrollHeight, window.innerHeight);
    const rect = shell ? shell.getBoundingClientRect() : { left: vw * 0.18, right: vw * 0.82 };
    const narrow = vw < 1120;
    const placedY = { left: [], right: [] };

    lambStates.forEach(s => {
      if (narrow && !s.spec.compact) { s.el.style.display = "none"; return; }
      s.el.style.display = "";
      if (s.moved || s.dragging) {
        s.x = Math.max(8, Math.min(vw - s.w - 8, s.x));
        s.y = Math.max(12, Math.min(docH - s.h - 12, s.y));
        placeLamb(s);
        return;
      }
      if (narrow) {
        s.x = s.spec.side === "right" ? vw - s.w - 14 : 14;
        s.y = s.spec.side === "right"
          ? Math.round(74 + s.spec.yFrac * 40)
          : Math.max(240, docH - s.h - Math.round(24 + s.spec.yFrac * 40));
      } else {
        const minX = s.spec.side === "left" ? 14 : Math.min(vw - s.w - 14, rect.right + 18);
        const maxX = s.spec.side === "left" ? Math.max(14, rect.left - s.w - 18) : Math.max(minX, vw - s.w - 14);
        s.x = minX + (maxX - minX) * s.spec.xRatio;
        const minY = 82;
        const maxY = Math.max(minY + 24, docH - s.h - 28);
        let y = minY + (maxY - minY) * s.spec.yFrac;
        const siblings = placedY[s.spec.side];
        const minGap = Math.min(110, (maxY - minY) / Math.max(1, siblings.length + 1));
        for (const prevY of siblings) if (Math.abs(y - prevY) < minGap) y = prevY + minGap;
        s.y = Math.min(maxY, Math.max(minY, y));
        siblings.push(s.y);
      }
      placeLamb(s);
    });
  }

  function runLambPhysics() {
    if (lambRaf) return;
    function tick() {
      let moving = false;
      const vw = document.documentElement.clientWidth;
      const docH = Math.max(document.documentElement.scrollHeight, window.innerHeight);
      for (const s of lambStates) {
        if (s.dragging) continue;
        if (Math.abs(s.vx) > 0.1 || Math.abs(s.vy) > 0.1) {
          moving = true;
          s.x += s.vx; s.y += s.vy; s.vx *= 0.93; s.vy *= 0.93;
          if (s.x < 8 || s.x > vw - s.w - 8) {
            s.x = Math.max(8, Math.min(vw - s.w - 8, s.x));
            s.vx *= -0.5;
          }
          if (s.y < 12 || s.y > docH - s.h - 12) {
            s.y = Math.max(12, Math.min(docH - s.h - 12, s.y));
            s.vy *= -0.5;
          }
          placeLamb(s);
        } else { s.vx = 0; s.vy = 0; }
      }
      lambRaf = moving ? requestAnimationFrame(tick) : 0;
    }
    lambRaf = requestAnimationFrame(tick);
  }

  const flockCount = randInt(4, 7);
  const pool = shuffled(BREEDS);
  const sides = ["left", "right"];
  for (let i = 2; i < flockCount; i++) sides.push(Math.random() < 0.5 ? "left" : "right");
  const shuffledSides = shuffled(sides);
  const sideIndices = { left: [], right: [] };
  shuffledSides.forEach((side, i) => sideIndices[side].push(i));

  for (let idx = 0; idx < flockCount; idx++) {
    const breed = pool[idx % pool.length];
    const side = shuffledSides[idx];
    const group = sideIndices[side];
    const bandSize = 1 / Math.max(1, group.length);
    const yFrac = Math.min(0.95, Math.max(0.04, group.indexOf(idx) * bandSize + bandSize * rand(0.14, 0.86)));
    const size = Math.round(rand(70, 96));
    const rot = Number(rand(-13, 13).toFixed(1));
    const inwardFlip = side === "left" ? 1 : -1;
    const flip = Math.random() < 0.65 ? inwardFlip : -inwardFlip;
    const spec = {
      breed, side, size, rot, flip, yFrac, xRatio: rand(0.12, 0.84),
      dur: Number(rand(8.8, 13.2).toFixed(1)),
      delay: Number(rand(-5.5, 0).toFixed(1)),
      compact: idx < 2
    };

    const el = document.createElement("div");
    el.className = `inner-lamb lamb-breed-${breed.id}`;
    el.style.width = spec.size + "px";
    el.style.setProperty("--lamb-rot", spec.rot + "deg");
    el.style.setProperty("--lamb-flip", String(spec.flip));
    el.style.setProperty("--lamb-dur", spec.dur + "s");
    el.style.setProperty("--lamb-delay", spec.delay + "s");
    el.innerHTML = `<span class="inner-lamb-baa" aria-hidden="true">${breed.baa.zh}</span><span class="inner-lamb-drift"><span class="inner-lamb-body">${resLambSvg(breed, "r" + idx)}</span></span>`;
    flock.appendChild(el);

    const state = {
      el, spec, w: spec.size, h: Math.round(spec.size * 0.88),
      x: 0, y: 0, vx: 0, vy: 0, dragging: false, moved: false, didDrag: false,
      startX: 0, startY: 0, baseX: 0, baseY: 0, lastX: 0, lastY: 0, lastT: 0, baaTimer: 0
    };
    lambStates.push(state);

    el.addEventListener("pointerdown", e => {
      state.dragging = true; state.didDrag = false; state.vx = 0; state.vy = 0;
      state.startX = e.pageX; state.startY = e.pageY;
      state.baseX = state.x; state.baseY = state.y;
      state.lastX = e.pageX; state.lastY = e.pageY; state.lastT = performance.now();
      el.classList.add("grabbing");
      el.setPointerCapture(e.pointerId);
      SoundFX.tick();
    });
    el.addEventListener("pointermove", e => {
      if (!state.dragging) return;
      const now = performance.now();
      const dt = Math.max(8, now - state.lastT);
      const dx = e.pageX - state.startX, dy = e.pageY - state.startY;
      if (Math.hypot(dx, dy) > 4) state.didDrag = state.moved = true;
      state.vx = ((e.pageX - state.lastX) / dt) * 16;
      state.vy = ((e.pageY - state.lastY) / dt) * 16;
      state.lastX = e.pageX; state.lastY = e.pageY; state.lastT = now;
      if (!state.didDrag) return;
      state.x = state.baseX + dx; state.y = state.baseY + dy;
      placeLamb(state);
    });
    const endDrag = () => {
      if (!state.dragging) return;
      state.dragging = false;
      el.classList.remove("grabbing");
      if (!state.didDrag) {
        state.vx = state.vy = 0;
        SoundFX.sparkle();
        const baa = el.querySelector(".inner-lamb-baa");
        if (baa) baa.textContent = language === "en" ? breed.baa.en : breed.baa.zh;
        el.classList.remove("hop");
        void el.offsetWidth;
        el.classList.add("hop", "baa");
        clearTimeout(state.baaTimer);
        state.baaTimer = setTimeout(() => el.classList.remove("baa", "hop"), 1250);
        return;
      }
      state.vx = Math.max(-26, Math.min(26, state.vx));
      state.vy = Math.max(-26, Math.min(26, state.vy));
      if (Math.abs(state.vx) > 0.1 || Math.abs(state.vy) > 0.1) runLambPhysics();
    };
    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);
  }

  layoutFlock();
  window.addEventListener("resize", layoutFlock, { passive: true });
  window.addEventListener("load", layoutFlock, { passive: true });
  const shellEl = document.querySelector(".page-shell");
  if (typeof ResizeObserver === "function" && shellEl) {
    new ResizeObserver(layoutFlock).observe(shellEl);
  }
}

function setLanguage(next) {
  language = next;
  activeCategory = "all";
  const dict = next === "en" ? english : chinese;
  document.documentElement.lang = next === "en" ? "en" : "zh-CN";
  syncSoundBtn();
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
  renderLibrary();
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
  const previousFocus = document.activeElement;
  const ta = document.createElement("textarea");
  try {
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    ta.style.pointerEvents = "none";
    document.body.appendChild(ta);
    ta.select();
    return Boolean(document.execCommand("copy"));
  } catch {
    return false;
  } finally {
    ta.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

for (const chip of document.querySelectorAll(".pwd-chip")) {
  let resetTimer = 0;
  const statusEl = chip.parentElement.querySelector(".pwd-status");
  chip.addEventListener("click", async () => {
    const copied = await tryCopyText(chip.dataset.code);
    clearTimeout(resetTimer);

    chip.classList.toggle("copied", copied);
    statusEl.classList.toggle("failed", !copied);
    if (copied) {
      SoundFX.sparkle();
      statusEl.textContent = language === "en" ? "Copied" : "已复制";
    } else {
      statusEl.textContent = language === "en" ? "Copy manually" : "请手动复制";
      window.getSelection()?.selectAllChildren(chip.querySelector("code"));
    }

    resetTimer = setTimeout(() => {
      chip.classList.remove("copied");
      statusEl.textContent = "";
    }, copied ? 1800 : 5000);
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
  const librarySections = ["#downloads", "#platform-mirrors", "#prompts"];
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
window.addEventListener("hashchange", renderLibrary);
