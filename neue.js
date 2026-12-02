/* ============================================================================
   1. 首屏日常碎碎念（无标签、一次只展示一条，支持短句或一段话，随时增删修改）
   ============================================================================ */
const PERSONAL_NOTES = {
  zh: [
    "最近在折腾一个闹钟 APP，把每天起床的小仪式感一点点做出来，写着写着觉得挺有意思的。",
    "今天有太阳，不过空气不好。",
    "在尝试用 Agent 做视频，看看能不能把重复调参数的活儿交给它。",
    "边喝冰美式边跑本地工作流，今天显存稳稳的。",
  ],
  en: [
    "Tinkering with a little alarm clock app lately — turning morning routines into something playful has been surprisingly fun.",
    "Sunny outside today, though the air isn't great.",
    "Experimenting with AI agents to help make videos and automate repetitive workflow tweaks.",
    "Iced coffee and local ComfyUI workflows — zero OOMs so far today.",
  ],
};

/* ============================================================================
   2. 我的作品（来自最近半年真实工程文件：视频直达对应教程，图片展示真实完整提示词）
      中英文严格指向同一作品的对应平台教程
   ============================================================================ */
const SHOWCASE_ITEMS = [
  {
    type: "video",
    previewVideo: "assets/works/h3-cats-zh.mp4",
    image: "assets/works/h3-cats.webp",
    model: "MiniMax H3 · Multi-Shot",
    pos: "50% 45%",
    zh: {
      title: "职场双猫 · 多镜头有声短片",
      sub: "MiniMax H3",
      video: "assets/works/h3-cats-zh.mp4",
      note: "本地 ComfyUI 多镜头循环工作流成片（中文配音）",
      tutorialUrl: "https://www.bilibili.com/video/BV1YKhb6SEqt/",
    },
    en: {
      title: "Office Cats · Multi-Shot Short",
      sub: "MiniMax H3",
      video: "assets/works/h3-cats-en.mp4",
      note: "Local ComfyUI multi-shot context-loop clip (English audio)",
      tutorialUrl: "https://www.youtube.com/watch?v=jBM7JPZhyqQ",
    },
  },
  {
    type: "image",
    image: "assets/works/h3-rooftop.webp",
    pos: "50% 50%",
    model: "MiniMax H3 Image · 4K",
    zh: {
      title: "天台落日与白床单",
      sub: "MiniMax H3 Image",
      prompt: "An old city rooftop at dusk in late summer. Several clotheslines cross the foreground, with white sheets lifted by the wind into soft waves. Through the gaps, show dense distant rooftops, antennas, and a low pale-gold moon. On the right, a backlit person in a white shirt takes down laundry, visible as a clear profile silhouette. The concrete rooftop has warm-gray textures and shallow puddles. The sky transitions from rose pink to smoky purple, and sunset rim light passes through the fabric. Combine the authenticity of an everyday-life documentary with the poetic composition of a cinematic still. Use a 35 mm lens, natural wind, and slight film grain, without an excessive romantic filter.\nReal photographic and cinematic-still texture. Prioritize natural light and physically credible reflections, with a clear visual focal point and breathing room. Keep colors restrained with one or two narrative accents, finely realistic materials, and natural human gestures. Retain moderate 35 mm film grain, gentle highlight bloom, and realistic depth of field. The image should be refined, rewarding to look at, and capture a narrative moment. Avoid cheap-looking CG, plastic skin, excessive sharpening, HDR halos, randomly added objects, watermarks, borders, logos, or unnecessary text.",
      note: "MiniMax H3 Image 本地直出原图提示词",
      tutorialUrl: "https://www.bilibili.com/video/BV1xty6zHEtA",
    },
    en: {
      title: "Late-Summer Rooftop at Dusk",
      sub: "MiniMax H3 Image",
      prompt: "An old city rooftop at dusk in late summer. Several clotheslines cross the foreground, with white sheets lifted by the wind into soft waves. Through the gaps, show dense distant rooftops, antennas, and a low pale-gold moon. On the right, a backlit person in a white shirt takes down laundry, visible as a clear profile silhouette. The concrete rooftop has warm-gray textures and shallow puddles. The sky transitions from rose pink to smoky purple, and sunset rim light passes through the fabric. Combine the authenticity of an everyday-life documentary with the poetic composition of a cinematic still. Use a 35 mm lens, natural wind, and slight film grain, without an excessive romantic filter.\nReal photographic and cinematic-still texture. Prioritize natural light and physically credible reflections, with a clear visual focal point and breathing room. Keep colors restrained with one or two narrative accents, finely realistic materials, and natural human gestures. Retain moderate 35 mm film grain, gentle highlight bloom, and realistic depth of field. The image should be refined, rewarding to look at, and capture a narrative moment. Avoid cheap-looking CG, plastic skin, excessive sharpening, HDR halos, randomly added objects, watermarks, borders, logos, or unnecessary text.",
      note: "Original ComfyUI prompt · MiniMax H3 Image 4K",
      tutorialUrl: "https://www.youtube.com/watch?v=61b_Es9ToqQ",
    },
  },
  {
    type: "video",
    previewVideo: "assets/works/h3-speed-pika.mp4",
    image: "assets/works/h3-speed-pika.webp",
    model: "MiniMax H3 · Pika 6-Step",
    pos: "50% 42%",
    zh: {
      title: "教室动画 · Pika 6 步加速",
      sub: "MiniMax H3 加速实测",
      note: "Pika 6 步加速 LoRA 实测效果片段",
      tutorialUrl: "https://www.bilibili.com/video/BV1AsxD6JEJJ",
    },
    en: {
      title: "Classroom Anime · Pika 6-Step",
      sub: "MiniMax H3 Speed-Up",
      note: "Sample output from Pika 6-step LoRA speed-up benchmark",
      tutorialUrl: "https://www.youtube.com/watch?v=NgwWu4gIXeo",
    },
  },
  {
    type: "image",
    image: "assets/works/h3-flamingos.webp",
    pos: "50% 50%",
    model: "MiniMax H3 Image · 4K",
    zh: {
      title: "盐湖晨曦与火烈鸟",
      sub: "MiniMax H3 Image",
      prompt: "In the shallows of a salt lake at dawn, five flamingos are spread across a broad, mirror-like water surface. The nearest bends its head to feed, the second stands on one leg, and three distant birds create a gentle rhythm of pink. The lake reflects a pale-pink sky and distant white salt crusts. Use an eye-level telephoto composition with water filling almost the entire frame and ample breathing room between the birds. Feather colors should have delicate gradations from grayish pink to coral pink. Water ripples, reflections, salt crusts, and bird legs must be realistic. Elegant nature photography, without crowded flocks or highly saturated cartoon colors.\nReal photographic and cinematic-still texture. Prioritize natural light and physically credible reflections, with a clear visual focal point and breathing room. Keep colors restrained with one or two narrative accents, finely realistic materials, and natural human gestures. Retain moderate 35 mm film grain, gentle highlight bloom, and realistic depth of field. The image should be refined, rewarding to look at, and capture a narrative moment. Avoid cheap-looking CG, plastic skin, excessive sharpening, HDR halos, randomly added objects, watermarks, borders, logos, or unnecessary text.",
      note: "MiniMax H3 Image 本地直出原图提示词",
      tutorialUrl: "https://www.bilibili.com/video/BV1xty6zHEtA",
    },
    en: {
      title: "Flamingos on a Dawn Salt Lake",
      sub: "MiniMax H3 Image",
      prompt: "In the shallows of a salt lake at dawn, five flamingos are spread across a broad, mirror-like water surface. The nearest bends its head to feed, the second stands on one leg, and three distant birds create a gentle rhythm of pink. The lake reflects a pale-pink sky and distant white salt crusts. Use an eye-level telephoto composition with water filling almost the entire frame and ample breathing room between the birds. Feather colors should have delicate gradations from grayish pink to coral pink. Water ripples, reflections, salt crusts, and bird legs must be realistic. Elegant nature photography, without crowded flocks or highly saturated cartoon colors.\nReal photographic and cinematic-still texture. Prioritize natural light and physically credible reflections, with a clear visual focal point and breathing room. Keep colors restrained with one or two narrative accents, finely realistic materials, and natural human gestures. Retain moderate 35 mm film grain, gentle highlight bloom, and realistic depth of field. The image should be refined, rewarding to look at, and capture a narrative moment. Avoid cheap-looking CG, plastic skin, excessive sharpening, HDR halos, randomly added objects, watermarks, borders, logos, or unnecessary text.",
      note: "Original ComfyUI prompt · MiniMax H3 Image 4K",
      tutorialUrl: "https://www.youtube.com/watch?v=61b_Es9ToqQ",
    },
  },
  {
    type: "video",
    previewVideo: "assets/works/relayvsr-2x.mp4",
    image: "assets/works/relayvsr-2x.webp",
    model: "RelayVSR · 2× Upscale",
    pos: "50% 22%",
    zh: {
      title: "RelayVSR 视频 2× 超清放大",
      sub: "视频放大横评实测",
      note: "RelayVSR 2 倍超清视频放大实测片段",
      tutorialUrl: "https://www.bilibili.com/video/BV1sDWu6YEY3",
    },
    en: {
      title: "RelayVSR 2× Video Upscaling",
      sub: "Upscaling Showdown",
      note: "Sample output from the RelayVSR 2× video upscaling test",
      tutorialUrl: "https://www.youtube.com/watch?v=jglJJOo88kc",
    },
  },
  {
    type: "image",
    image: "assets/works/h3-noodle-poster.webp",
    pos: "50% 30%",
    model: "MiniMax H3 Image · Poster",
    zh: {
      title: "深海面馆 · 电影海报直出",
      sub: "MiniMax H3 Image",
      prompt: "A vertical 2:3 cinematic Chinese movie poster for the invented film \"深海面馆\", painted in a rich deep-teal-and-amber palette: the room sinks into deep teal-blue sea night, the lamp and the title glow warm amber, the steam and the whale phantom glow pale blue-white, cream and walnut brown fill the wood and paper props, with warm lamplight pooling over the counter and cool underwater light slanting from the window behind, crisp soft shadows under every object. Across the upper third the title \"深海面馆\" is written in large warm-amber brush calligraphy, each stroke carrying a soft glass-like glow as if neon shone behind wet paper, the stroke edges gently wavy as if seen through water, with a faint bloom, filling nearly the full width of the poster; directly beneath it, smaller and centered, one clean cream sans-serif line reads \"一碗热汤，藏着整片海洋\"; near the bottom, one medium amber line reads \"12月12日 全国上映\"; at the very bottom edge one thin pale-gray credits line reads \"出品 海光影业 · 导演 陈屿 · 领衔主演 林澜 周砚\". All lettering is Chinese only, and no other text appears anywhere on the poster. The center of the poster shows a late-night noodle counter: a large white ceramic bowl of noodles with a cracked egg and scattered scallion rings, bamboo chopsticks lifted mid-air above it, thick steam rising and curving into the translucent silhouette of a humpback whale that swims across the upper wall of the shop, its eye faintly catching the lamplight; a warm brass lamp hangs low over the bowl and casts a pool of amber light onto the counter; behind, a frosted window shows deep-blue underwater god rays falling into the room. The counter is populated rather than empty: a small ginger cat curled asleep on a round wooden stool at the lower right, three carved wooden fish ornaments hanging from strings at the upper right, a small chalkboard leaning at the left edge covered only in white line doodles of fish and waves with no writing on it, a stack of clean ceramic bowls, a kraft-paper bag of dried noodles, a small copper kettle at the back, and a few faint air bubbles drifting upward near the window. Every prop casts a soft shadow; the whale steam stays translucent so the wall and hanging fish behind it remain visible.",
      note: "中文海报与字体排布实测原图提示词",
      tutorialUrl: "https://www.bilibili.com/video/BV1xty6zHEtA",
    },
    en: {
      title: "Deep Sea Noodle Shop · Poster",
      sub: "MiniMax H3 Image",
      prompt: "A vertical 2:3 cinematic Chinese movie poster for the invented film \"深海面馆\", painted in a rich deep-teal-and-amber palette: the room sinks into deep teal-blue sea night, the lamp and the title glow warm amber, the steam and the whale phantom glow pale blue-white, cream and walnut brown fill the wood and paper props, with warm lamplight pooling over the counter and cool underwater light slanting from the window behind, crisp soft shadows under every object. Across the upper third the title \"深海面馆\" is written in large warm-amber brush calligraphy, each stroke carrying a soft glass-like glow as if neon shone behind wet paper, the stroke edges gently wavy as if seen through water, with a faint bloom, filling nearly the full width of the poster; directly beneath it, smaller and centered, one clean cream sans-serif line reads \"一碗热汤，藏着整片海洋\"; near the bottom, one medium amber line reads \"12月12日 全国上映\"; at the very bottom edge one thin pale-gray credits line reads \"出品 海光影业 · 导演 陈屿 · 领衔主演 林澜 周砚\". All lettering is Chinese only, and no other text appears anywhere on the poster. The center of the poster shows a late-night noodle counter: a large white ceramic bowl of noodles with a cracked egg and scattered scallion rings, bamboo chopsticks lifted mid-air above it, thick steam rising and curving into the translucent silhouette of a humpback whale that swims across the upper wall of the shop, its eye faintly catching the lamplight; a warm brass lamp hangs low over the bowl and casts a pool of amber light onto the counter; behind, a frosted window shows deep-blue underwater god rays falling into the room. The counter is populated rather than empty: a small ginger cat curled asleep on a round wooden stool at the lower right, three carved wooden fish ornaments hanging from strings at the upper right, a small chalkboard leaning at the left edge covered only in white line doodles of fish and waves with no writing on it, a stack of clean ceramic bowls, a kraft-paper bag of dried noodles, a small copper kettle at the back, and a few faint air bubbles drifting upward near the window. Every prop casts a soft shadow; the whale steam stays translucent so the wall and hanging fish behind it remain visible.",
      note: "Original ComfyUI prompt · Chinese typography poster test",
      tutorialUrl: "https://www.youtube.com/watch?v=61b_Es9ToqQ",
    },
  },
  {
    type: "image",
    image: "assets/works/qwen-window.webp",
    pos: "50% 24%",
    model: "Qwen Image 2.1",
    zh: {
      title: "冬窗午后 · 人像质感",
      sub: "Qwen Image 2.1",
      prompt: "Create an editorial portrait of a beautiful young Asian lady in her early twenties, seated at a dark walnut table beside a large multi-pane winter window. Natural skin texture, long dark brown hair, pensive expression with reflective dark eyes. Wearing an oversized, fuzzy dusty-pink mohair sweater with delicate wool fibers catching soft rim light. One hand gently cups small purple blossoms over an open, ruffled paperback book. Foregound features a matte ceramic vessel with dried botanicals and an off-white teacup with soft condensation. Diffused overcast daylight streaming in from the window, soft feathered shadows, muted blush pink and walnut palette, shallow depth of field, subtle film grain, medium-format photography, calm atmosphere, no text or watermark.",
      note: "Qwen Image 2.1 · Euler 25 步原图提示词",
      tutorialUrl: "https://www.bilibili.com/video/BV1shaz6TEQh",
    },
    en: {
      title: "Winter Window Editorial Portrait",
      sub: "Qwen Image 2.1",
      prompt: "Create an editorial portrait of a beautiful young Asian lady in her early twenties, seated at a dark walnut table beside a large multi-pane winter window. Natural skin texture, long dark brown hair, pensive expression with reflective dark eyes. Wearing an oversized, fuzzy dusty-pink mohair sweater with delicate wool fibers catching soft rim light. One hand gently cups small purple blossoms over an open, ruffled paperback book. Foregound features a matte ceramic vessel with dried botanicals and an off-white teacup with soft condensation. Diffused overcast daylight streaming in from the window, soft feathered shadows, muted blush pink and walnut palette, shallow depth of field, subtle film grain, medium-format photography, calm atmosphere, no text or watermark.",
      note: "Original ComfyUI prompt · Qwen Image 2.1 (Euler 25 steps)",
      tutorialUrl: "",
    },
  },
  {
    type: "image",
    image: "assets/works/h3-gongbi.webp",
    pos: "50% 42%",
    model: "MiniMax H3 Image · 工笔",
    zh: {
      title: "临流照影 · 古绢工笔画",
      sub: "MiniMax H3 Image",
      prompt: "A Chinese gongbi meticulous-brush painting on aged silk, vertical composition. A white pelican stands at the edge of a quiet pond, its neck curved gracefully down toward the water, where its reflection mirrors the curve. Fine precise ink lines define each feather; delicate layers of white pigment and pale umber washes model the body; a touch of pale vermilion tints the beak pouch and the lotus buds at the lower right. A few slender reeds cross the upper left. In the upper right corner, four Chinese characters \"临流照影\" are written in elegant regular-script calligraphy in ink. Silk texture visible throughout, traditional museum mounting borders in pale blue-gray. No other text, seals or signatures appear in the painting.",
      note: "古绢工笔与楷书落款直出原图提示词",
      tutorialUrl: "https://www.bilibili.com/video/BV1xty6zHEtA",
    },
    en: {
      title: "Reflection by the Pond · Gongbi Silk",
      sub: "MiniMax H3 Image",
      prompt: "A Chinese gongbi meticulous-brush painting on aged silk, vertical composition. A white pelican stands at the edge of a quiet pond, its neck curved gracefully down toward the water, where its reflection mirrors the curve. Fine precise ink lines define each feather; delicate layers of white pigment and pale umber washes model the body; a touch of pale vermilion tints the beak pouch and the lotus buds at the lower right. A few slender reeds cross the upper left. In the upper right corner, four Chinese characters \"临流照影\" are written in elegant regular-script calligraphy in ink. Silk texture visible throughout, traditional museum mounting borders in pale blue-gray. No other text, seals or signatures appear in the painting.",
      note: "Original ComfyUI prompt · Chinese Gongbi silk painting",
      tutorialUrl: "https://www.youtube.com/watch?v=61b_Es9ToqQ",
    },
  },
  {
    type: "image",
    image: "assets/works/flux3-bookstore.webp",
    pos: "50% 22%",
    model: "Flux3 Klein",
    zh: {
      title: "午后书店 · 胶片感人像",
      sub: "Flux3 Klein",
      prompt: "moodyrealism Photorealistic, ultra-detailed portrait of a woman with medium-length wavy hair and warm skin, smiling gently at the camera and slightly turned to her left, standing in a cozy, sunlit bookstore filled with tall wooden bookshelves packed with books and illuminated by large windows. She wears a chunky textured off-white knit sweater that falls neatly across clean shoulder lines, natural makeup with defined eyes and rosy lips, and smooth skin showing subtle texture. Around her neck is a thin red strap connecting to a small structured handbag of supple textured leather, grippy finish, and red color, with a metallic lion-bag ring silhouette clasp and a plush penguin charm attached. Her left hand holds a book open, displaying tightly-printed interior text, while others browse in the distance creating soft ambient shadows and highlights that emphasize the warm atmosphere of the cobblestone or tiled floor and surrounding mixed-materials. Natural bright sunlight streams throughout, enhancing the inviting mood and detailed environment.",
      note: "Flux3 Klein 本地生图原图提示词",
      tutorialUrl: "https://www.bilibili.com/video/BV1ncnZ6nEvZ",
    },
    en: {
      title: "Sunlit Bookstore Portrait",
      sub: "Flux3 Klein",
      prompt: "moodyrealism Photorealistic, ultra-detailed portrait of a woman with medium-length wavy hair and warm skin, smiling gently at the camera and slightly turned to her left, standing in a cozy, sunlit bookstore filled with tall wooden bookshelves packed with books and illuminated by large windows. She wears a chunky textured off-white knit sweater that falls neatly across clean shoulder lines, natural makeup with defined eyes and rosy lips, and smooth skin showing subtle texture. Around her neck is a thin red strap connecting to a small structured handbag of supple textured leather, grippy finish, and red color, with a metallic lion-bag ring silhouette clasp and a plush penguin charm attached. Her left hand holds a book open, displaying tightly-printed interior text, while others browse in the distance creating soft ambient shadows and highlights that emphasize the warm atmosphere of the cobblestone or tiled floor and surrounding mixed-materials. Natural bright sunlight streams throughout, enhancing the inviting mood and detailed environment.",
      note: "Original ComfyUI prompt · Flux3 Klein",
      tutorialUrl: "https://www.youtube.com/watch?v=mmKyhpA_3kA",
    },
  },
];

/* ============================================================================
   3. 我的教程（精炼单行标题：1 条最新 + 近期高播放代表作，不写日期与时长）
      中文版仅放 B 站，英文版仅放 YouTube
   ============================================================================ */
const TUTORIAL_CATEGORIES = [
  { key: "all", zh: "全部", en: "All" },
  { key: "encyclopedia", zh: "模型实测", en: "Model tests" },
  { key: "workflow", zh: "工作流与分享", en: "Workflows" },
];

const TUTORIALS_ZH = [
  {
    category: "workflow",
    title: "盘点我的 AI 订阅",
    desc: "从夯到拉，结合日常创作聊聊哪些值得续费、哪些踩过坑。",
    tag: "最新",
    url: "https://www.bilibili.com/video/BV1qu1jzgEzw",
    external: true,
  },
  {
    category: "workflow",
    title: "MiniMax H3 视频流程 v2.0",
    desc: "创建数字资产库实现一键换角，锁定角色声线跨场景不出戏。",
    tag: "精选 · 工作流",
    url: "https://www.bilibili.com/video/BV1s2nu6sEpD",
    external: true,
  },
  {
    category: "encyclopedia",
    title: "Qwen Image 2.1 百科全书",
    desc: "同时支持生图与图像编辑，显存需求低、速度快的本地实用模型。",
    tag: "精选 · 模型实测",
    url: "https://www.bilibili.com/video/BV1shaz6TEQh",
    external: true,
  },
  {
    category: "encyclopedia",
    title: "MiniMax H3 加速方案大横评",
    desc: "推荐 Pika 6 步或 FastH3 Omni 做一采，TaoMate 3 步做二采放大。",
    tag: "精选 · 模型实测",
    url: "https://www.bilibili.com/video/BV1AsxD6JEJJ",
    external: true,
  },
];

const TUTORIALS_EN = [
  {
    category: "encyclopedia",
    title: "MiniMax H3 Image 4K Encyclopedia",
    desc: "Generate ultra-clear 4K portraits with lifelike skin without stepping on landmines.",
    tag: "LATEST",
    url: "https://www.youtube.com/watch?v=61b_Es9ToqQ",
    external: true,
  },
  {
    category: "encyclopedia",
    title: "Video Upscaling Showdown: RelayVSR",
    desc: "Comparing RelayVSR, RTX VSR, SeedVR2, and H3 / LTX second-pass sampling.",
    tag: "POPULAR",
    url: "https://www.youtube.com/watch?v=jglJJOo88kc",
    external: true,
  },
  {
    category: "encyclopedia",
    title: "FLUX3 Image Klein Encyclopedia",
    desc: "Cost-effective text-to-image and editing model compared with Qwen Image 2.1.",
    tag: "POPULAR",
    url: "https://www.youtube.com/watch?v=mmKyhpA_3kA",
    external: true,
  },
  {
    category: "workflow",
    title: "MiniMax H3: From One Line to a Full Video",
    desc: "Turn a single premise into a multi-shot short with local ComfyUI loops.",
    tag: "WORKFLOW",
    url: "https://www.youtube.com/watch?v=jBM7JPZhyqQ",
    external: true,
  },
];

const english = {
  docTitle: "SweetValberry · AI Video & Image Tutorials, ComfyUI Tools",
  eyebrow: "AI CREATION · TUTORIALS · OPEN SOURCE",
  displayName: "SweetValberry",
  heroSubPrefix: "Hi there~ Want to make AI images and videos? Let's start from your very first frame together. Here you'll find my video tutorials, prepacked ",
  heroSubSuffix: " bundles, and little tools I built along the way. Look around — you might just find something handy~",
  heroPrimaryCta: "Watch tutorials",
  heroSecondaryCta: "Resources",
  heroThirdCta: "Open-source tools",
  pillBilibili: "Bilibili",
  secShowcase: "My Works",
  galleryHint: "Click to watch clips & view prompts",
  secTutorials: "My Tutorials",
  moreTutorials: "Browse all videos on YouTube ↗",
  secResources: "My Resources",
  folderTab: "COMFYUI · V9 ARCHIVE",
  bundleTitle: "ComfyUI V9 Bundle",
  bundleDesc: "Performance, compatibility & preloaded editions with custom launcher.",
  bundleBtn: "Download V9 bundle ↗",
  resModels: "Model Library",
  resModelsDesc: "Checkpoints, CLIP, VAEs & LoRAs",
  resWorkflows: "Workflow JSONs",
  resWorkflowsDesc: "Import-ready video workflows",
  resMirrors: "Cloud GPU Mirrors",
  resMirrorsDesc: "Qingjiao · Featurize · Cephalon",
  resPrompts: "Prompt Handbooks",
  resPromptsDesc: "H3 · Flux Kontext · LTX 2.5",
  secOss: "Open Source",
  allRepos: "All GitHub repos ↗",
  launcherTitle: "ComfyUI Package Launcher",
  launcherDesc: "Launch ComfyUI, switch presets & manage custom plugins.",
  nodesDesc: "Everyday ComfyUI utility nodes for loops & batch workflows.",
  agentDesc: "Let AI agents execute local ComfyUI workflows through a CLI.",
  heroPoem: "Before the dream of spring grass fades, autumn whispers in the leaves by the steps.",
  resetBits: "Reset stickers",
  copyPrompt: "Copy prompt",
  promptSeeTutorial: "Watch full tutorial ↗",
  labelSheep: "Replay lamb signature or pet the lamb",
  labelNotes: "Personal notes, click for next",
  labelPrev: "Scroll left",
  labelNext: "Scroll right",
  labelGallery: "Horizontal works gallery",
  labelFilters: "Tutorial categories",
  labelClose: "Close",
};

const motionReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

/* ============================================================================
   TINY WEB AUDIO SYNTH (Bilingual Button Label)
   ============================================================================ */
let language = "zh";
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
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(720, ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.025);
    g.gain.setValueAtTime(0.032, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.03);
    o.connect(g).connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + 0.032);
  },
  sparkle() {
    const ctx = ensureAudio();
    if (!ctx) return;
    [659.25, 880, 1174.66].forEach((freq, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      const t = ctx.currentTime + i * 0.042;
      o.type = "sine";
      o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.038, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      o.connect(g).connect(ctx.destination);
      o.start(t); o.stop(t + 0.18);
    });
  },
  bounce(speed = 8) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine";
    const vol = Math.min(0.045, Math.max(0.012, speed * 0.0022));
    o.frequency.setValueAtTime(240 + Math.min(220, speed * 12), ctx.currentTime);
    o.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.055);
    g.gain.setValueAtTime(vol, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.06);
    o.connect(g).connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + 0.065);
  },
};

const soundBtn = document.getElementById("sound-toggle");
function updateSoundLabel() {
  if (!soundBtn) return;
  soundBtn.setAttribute("aria-pressed", String(soundOn));
  soundBtn.textContent = language === "en"
    ? (soundOn ? "SOUND: ON" : "SOUND: OFF")
    : (soundOn ? "音效：开" : "音效：关");
}
soundBtn?.addEventListener("click", () => {
  soundOn = !soundOn;
  updateSoundLabel();
  if (soundOn) SoundFX.sparkle();
});

/* ============================================================================
   ANIMATED BLUEPRINT GRID
   ============================================================================ */
const gridCanvas = document.getElementById("blueprint-canvas");
if (gridCanvas) {
  const ctx = gridCanvas.getContext("2d");
  let w = 0, h = 0;
  const start = performance.now();
  const dur = motionReduced.matches ? 1 : 1150;

  function resizeGrid() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    gridCanvas.width = w * dpr;
    gridCanvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawGrid(1);
  }

  function drawGrid(progress) {
    ctx.clearRect(0, 0, w, h);
    const cell = Math.max(48, Math.round(w * 0.05));
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx.strokeStyle = "rgba(86, 204, 255, 0.7)";
    ctx.lineWidth = 1.6;

    const cols = Math.ceil(w / cell) + 2;
    const rows = Math.ceil(h / cell) + 2;
    const offsetX = cx % cell;
    const offsetY = cy % cell;

    for (let i = -1; i <= cols; i++) {
      const x = Math.round(offsetX + (i - Math.floor(cols / 2)) * cell + cx - offsetX) + 0.5;
      const dist = Math.abs(x - cx) / (w * 0.5 + 1);
      const p = Math.max(0, Math.min(1, (progress - dist * 0.35) / 0.65));
      if (p <= 0) continue;
      const ease = 1 - Math.pow(1 - p, 3);
      const fromTop = i % 2 === 0;
      ctx.beginPath();
      if (fromTop) { ctx.moveTo(x, 0); ctx.lineTo(x, h * ease); }
      else { ctx.moveTo(x, h); ctx.lineTo(x, h * (1 - ease)); }
      ctx.stroke();
    }

    for (let j = -1; j <= rows; j++) {
      const y = Math.round(offsetY + (j - Math.floor(rows / 2)) * cell + cy - offsetY) + 0.5;
      const dist = Math.abs(y - cy) / (h * 0.5 + 1);
      const p = Math.max(0, Math.min(1, (progress - dist * 0.35) / 0.65));
      if (p <= 0) continue;
      const ease = 1 - Math.pow(1 - p, 3);
      const fromLeft = j % 2 === 0;
      ctx.beginPath();
      if (fromLeft) { ctx.moveTo(0, y); ctx.lineTo(w * ease, y); }
      else { ctx.moveTo(w, y); ctx.lineTo(w * (1 - ease), y); }
      ctx.stroke();
    }
  }

  resizeGrid();
  window.addEventListener("resize", resizeGrid, { passive: true });

  if (!motionReduced.matches) {
    (function animGrid(now) {
      const p = Math.min(1, (now - start) / dur);
      drawGrid(p);
      if (p < 1) requestAnimationFrame(animGrid);
    })(start);
  }
}

/* ============================================================================
   PROCEDURAL ORGANIC TORN-PAPER SHEET CURTAIN REVEAL
   ============================================================================ */
const sheetCanvas = document.getElementById("sheet-canvas");
if (sheetCanvas) {
  const ctx = sheetCanvas.getContext("2d");
  let w = 0, h = 0;
  let reveal = motionReduced.matches ? 1 : 0;
  const startTime = performance.now() + 180;
  const revealDur = 1280;

  function hash1(n) {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }
  function vnoise(t) {
    const i = Math.floor(t);
    const f = t - i;
    const u = f * f * (3 - 2 * f);
    return hash1(i) * (1 - u) + hash1(i + 1) * u;
  }
  function fbm(y, seed) {
    let val = 0;
    val += (vnoise(y * 0.0055 + seed) - 0.5) * 42;
    val += (vnoise(y * 0.022 + seed * 2.3) - 0.5) * 16;
    val += (vnoise(y * 0.085 + seed * 4.7) - 0.5) * 5.5;
    return val;
  }

  function resizeSheet() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    sheetCanvas.width = w * dpr;
    sheetCanvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawSheet();
  }

  function drawSheet() {
    ctx.clearRect(0, 0, w, h);
    if (reveal <= 0.005) return;

    const ease = 1 - Math.pow(1 - reveal, 3.2);
    const scrollShift = window.scrollY * 0.85;
    const fullW = w <= 760 ? w * 0.96 : Math.min(920, Math.max(740, w * 0.66));
    const currentHalfW = (fullW * 0.5) * ease;
    const centerX = w * 0.5 + (w > 960 ? w * 0.012 : 0);
    const edgeAmp = w <= 760 ? 0.55 : 1;
    const step = 6;

    ctx.save();
    ctx.beginPath();
    for (let y = -12; y <= h + 12; y += step) {
      const lx = centerX - currentHalfW + fbm(y + scrollShift, 11.4) * ease * edgeAmp;
      if (y === -12) ctx.moveTo(lx, y);
      else ctx.lineTo(lx, y);
    }
    for (let y = h + 12; y >= -12; y -= step) {
      const rx = centerX + currentHalfW + fbm(y + scrollShift, 47.9) * ease * edgeAmp;
      ctx.lineTo(rx, y);
    }
    ctx.closePath();

    ctx.shadowColor = "rgba(14, 34, 86, 0.28)";
    ctx.shadowBlur = 28;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = "#fdfbf5";
    ctx.fill();

    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();
  }

  resizeSheet();
  window.addEventListener("resize", resizeSheet, { passive: true });
  window.addEventListener("scroll", drawSheet, { passive: true });

  if (!motionReduced.matches) {
    (function animSheet(now) {
      if (now >= startTime) {
        reveal = Math.min(1, (now - startTime) / revealDur);
        drawSheet();
      }
      if (reveal < 1) requestAnimationFrame(animSheet);
    })(performance.now());
  } else {
    drawSheet();
  }
}

setTimeout(() => document.documentElement.classList.add("ready"), motionReduced.matches ? 0 : 480);

/* ============================================================================
   DRAGGABLE & THROWABLE COLLAGE CUTOUTS (Always visible beneath foreground text,
   demand-driven physics loop so CPU stays idle when stickers rest)
   ============================================================================ */
const collageBits = [...document.querySelectorAll(".collage-bit")];
const bitStates = [];
let physicsRaf = 0;

function homePositions() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const contentHalf = Math.min(690, w - 72) * 0.5;
  const safeLeft = Math.max(12, w * 0.5 - contentHalf - 16);
  const safeRight = Math.min(w - 12, w * 0.5 + contentHalf + 16);

  return {
    "bit-01": { x: Math.max(12, safeLeft - 174), y: Math.max(68, h * 0.12) },
    "bit-02": { x: Math.max(10, safeLeft - 168), y: Math.min(h - 160, h * 0.56) },
    "bit-03": { x: Math.min(w - 210, safeRight), y: Math.min(h - 180, h * 0.56) },
    "bit-04": { x: Math.min(w - 132, safeRight + 12), y: Math.max(82, h * 0.16) },
  };
}

function startPhysicsLoop() {
  if (physicsRaf) return;
  function step() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let moving = false;

    for (const s of bitStates) {
      if (s.dragging) continue;
      if (Math.abs(s.vx) > 0.08 || Math.abs(s.vy) > 0.08) {
        moving = true;
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.94;
        s.vy *= 0.94;

        const rect = s.el.getBoundingClientRect();
        const maxX = Math.max(12, vw - rect.width - 8);
        const maxY = Math.max(12, vh - rect.height - 8);
        if (s.x < 8) { s.x = 8; s.vx = Math.abs(s.vx) * 0.62; SoundFX.bounce(Math.abs(s.vx)); }
        else if (s.x > maxX) { s.x = maxX; s.vx = -Math.abs(s.vx) * 0.62; SoundFX.bounce(Math.abs(s.vx)); }
        if (s.y < 8) { s.y = 8; s.vy = Math.abs(s.vy) * 0.62; SoundFX.bounce(Math.abs(s.vy)); }
        else if (s.y > maxY) { s.y = maxY; s.vy = -Math.abs(s.vy) * 0.62; SoundFX.bounce(Math.abs(s.vy)); }

        s.el.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0)`;
      } else {
        s.vx = 0; s.vy = 0;
      }
    }

    if (moving) {
      physicsRaf = requestAnimationFrame(step);
    } else {
      physicsRaf = 0;
    }
  }
  physicsRaf = requestAnimationFrame(step);
}

if (collageBits.length) {
  const homes = homePositions();

  collageBits.forEach((el, idx) => {
    const id = el.dataset.bit;
    const pos = homes[id] || { x: 40, y: 100 };
    const state = {
      el, id,
      x: pos.x, y: pos.y,
      vx: 0, vy: 0,
      dragging: false, moved: false,
      startX: 0, startY: 0, baseX: 0, baseY: 0,
      lastX: 0, lastY: 0, lastT: 0,
    };
    bitStates.push(state);
    el.style.transform = `translate3d(${state.x}px, ${state.y}px, 0)`;

    setTimeout(() => el.classList.add("revealed"), motionReduced.matches ? 0 : 760 + idx * 140);

    el.addEventListener("pointerdown", e => {
      state.dragging = true;
      state.moved = false;
      state.vx = 0; state.vy = 0;
      state.startX = e.clientX; state.startY = e.clientY;
      state.baseX = state.x; state.baseY = state.y;
      state.lastX = e.clientX; state.lastY = e.clientY; state.lastT = performance.now();
      el.classList.add("grabbing");
      el.setPointerCapture(e.pointerId);
      SoundFX.tick();
    });

    el.addEventListener("pointermove", e => {
      if (!state.dragging) return;
      const now = performance.now();
      const dt = Math.max(8, now - state.lastT);
      const dx = e.clientX - state.startX;
      const dy = e.clientY - state.startY;
      if (Math.hypot(dx, dy) > 4) state.moved = true;
      state.vx = ((e.clientX - state.lastX) / dt) * 16;
      state.vy = ((e.clientY - state.lastY) / dt) * 16;
      state.lastX = e.clientX; state.lastY = e.clientY; state.lastT = now;
      state.x = state.baseX + dx;
      state.y = state.baseY + dy;
      el.style.transform = `translate3d(${state.x.toFixed(1)}px, ${state.y.toFixed(1)}px, 0)`;
    });

    function release() {
      if (!state.dragging) return;
      state.dragging = false;
      el.classList.remove("grabbing");
      state.vx = Math.max(-28, Math.min(28, state.vx));
      state.vy = Math.max(-28, Math.min(28, state.vy));
      if (Math.abs(state.vx) > 0.08 || Math.abs(state.vy) > 0.08) {
        startPhysicsLoop();
      }
      if (!state.moved && id === "bit-04") {
        const lambWrap = el.querySelector(".bit-lamb");
        const baaEl = el.querySelector(".bit-lamb-baa");
        if (baaEl) baaEl.textContent = language === "en" ? "baa~ ✦" : "咩~ ✦";
        lambWrap?.classList.add("baa");
        SoundFX.sparkle();
        setTimeout(() => lambWrap?.classList.remove("baa"), 1200);
      }
    }
    el.addEventListener("pointerup", release);
    el.addEventListener("pointercancel", release);
  });

  document.getElementById("reset-bits")?.addEventListener("click", () => {
    const nextHomes = homePositions();
    SoundFX.sparkle();
    for (const s of bitStates) {
      const target = nextHomes[s.id];
      if (!target) continue;
      s.vx = 0; s.vy = 0;
      s.x = target.x; s.y = target.y;
      s.el.style.transition = "transform 540ms cubic-bezier(0.34, 1.56, 0.64, 1), filter 200ms ease, opacity 700ms ease";
      s.el.style.transform = `translate3d(${s.x}px, ${s.y}px, 0)`;
      setTimeout(() => { s.el.style.transition = ""; }, 560);
    }
  });
}

/* ============================================================================
   INLINE EXCALIDRAW LAMB WRITES "mie" & BOOPS THE COBALT DOT
   ============================================================================ */
const sheepCanvas = document.getElementById("sheep-sig-canvas");
const miePath = document.getElementById("mie-path");
const mieDot = document.getElementById("mie-dot");
const sheepActor = document.getElementById("sheep-actor");
const sheepBaa = document.getElementById("sheep-baa");

if (sheepCanvas && miePath && mieDot && sheepActor) {
  const totalLen = miePath.getTotalLength();
  const restPos = { x: 204, y: 56 };
  let animId = 0, isPlaying = false;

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
    if (motionReduced.matches) { finishStatic(); return; }
    isPlaying = true;
    sheepActor.classList.remove("idle", "hop");
    mieDot.classList.remove("placed");
    miePath.style.strokeDasharray = `${totalLen}`;
    miePath.style.strokeDashoffset = `${totalLen}`;
    const startTime = performance.now();
    const writeDur = 1300, hopDotDur = 450, settleDur = 420;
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
        placeSheep(pt.x + 12, pt.y - Math.abs(Math.sin(p * Math.PI * 9)) * 4 + 2, 1);
      } else if (elapsed <= writeDur + hopDotDur) {
        miePath.style.strokeDashoffset = "0";
        const p = (elapsed - writeDur) / hopDotDur;
        const x = endPt.x + 12 + (dotTarget.x - (endPt.x + 12)) * p;
        const y = endPt.y + (dotTarget.y - endPt.y) * p - Math.sin(p * Math.PI) * 20;
        placeSheep(x, y, -1);
      } else if (elapsed <= writeDur + hopDotDur + settleDur) {
        if (!dotPlaced) { dotPlaced = true; mieDot.classList.add("placed"); SoundFX.sparkle(); }
        const p = (elapsed - writeDur - hopDotDur) / settleDur;
        const easeP = 1 - Math.pow(1 - p, 3);
        const x = dotTarget.x + (restPos.x - dotTarget.x) * easeP;
        const y = dotTarget.y + (restPos.y - dotTarget.y) * easeP - Math.sin(p * Math.PI) * 22;
        placeSheep(x, y, 1);
      } else {
        finishStatic();
        return;
      }
      animId = requestAnimationFrame(tick);
    }
    animId = requestAnimationFrame(tick);
  }

  let baaTimer = 0;
  sheepActor.addEventListener("click", e => {
    e.stopPropagation();
    if (isPlaying) return;
    SoundFX.sparkle();
    sheepActor.classList.remove("hop");
    void sheepActor.getBoundingClientRect();
    sheepActor.classList.add("hop");
    if (sheepBaa) sheepBaa.textContent = language === "en" ? "baa~ ✦" : "咩~ ✦";
    sheepCanvas.classList.add("baa");
    clearTimeout(baaTimer);
    baaTimer = setTimeout(() => { sheepCanvas.classList.remove("baa"); sheepActor.classList.remove("hop"); }, 1100);
  });
  sheepCanvas.addEventListener("click", () => { SoundFX.tick(); runSheepShow(); });
  sheepCanvas.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      SoundFX.tick();
      runSheepShow();
    }
  });
  setTimeout(runSheepShow, motionReduced.matches ? 0 : 1080);
}

/* ============================================================================
   DEPTH-OF-FIELD ROLLING PERSONAL NOTES (Sharp Center + Softly Blurred Prev/Next)
   ============================================================================ */
const notesDrum = document.getElementById("notes-drum");
const notesTrack = document.getElementById("notes-track");
let noteTimer = 0;
let noteIdx = 0;
let notesPaused = false;
let noteSnapTimer = 0;

notesDrum?.addEventListener("mouseenter", () => { notesPaused = true; });
notesDrum?.addEventListener("mouseleave", () => { notesPaused = false; });

function positionNotesDrum(animate = true) {
  if (!notesDrum || !notesTrack) return;
  const children = [...notesTrack.children];
  const activeEl = children[noteIdx];
  if (!activeEl) return;

  children.forEach((el, i) => el.classList.toggle("is-active", i === noteIdx));
  const drumCenter = notesDrum.clientHeight * 0.5;
  const itemCenter = activeEl.offsetTop + activeEl.offsetHeight * 0.5;
  const y = drumCenter - itemCenter;

  notesTrack.style.transition = animate
    ? "transform 1150ms cubic-bezier(0.22, 1, 0.36, 1)"
    : "none";
  notesTrack.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
}

function advanceNotes() {
  if (!notesTrack) return;
  const count = PERSONAL_NOTES[language].length;
  noteIdx++;
  positionNotesDrum(true);
  clearTimeout(noteSnapTimer);
  if (noteIdx >= count * 2) {
    noteSnapTimer = setTimeout(() => {
      noteIdx -= count;
      positionNotesDrum(false);
    }, 1180);
  }
}

notesDrum?.addEventListener("click", () => {
  SoundFX.tick();
  advanceNotes();
});
notesDrum?.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    SoundFX.tick();
    advanceNotes();
  }
});
window.addEventListener("resize", () => positionNotesDrum(false), { passive: true });

function startPersonalNotes() {
  if (!notesDrum || !notesTrack) return;
  clearInterval(noteTimer);
  clearTimeout(noteSnapTimer);
  const list = PERSONAL_NOTES[language];
  const tripled = [...list, ...list, ...list];
  notesTrack.innerHTML = tripled.map((text, idx) => {
    const isMiddle = idx >= list.length && idx < list.length * 2;
    const hiddenAttr = isMiddle ? "" : ' aria-hidden="true"';
    return `<div class="notes-item"${hiddenAttr}>${text}</div>`;
  }).join("");
  notesDrum.title = language === "en" ? "Click for next note" : "点击切下一条";

  noteIdx = list.length;
  requestAnimationFrame(() => positionNotesDrum(false));

  if (motionReduced.matches) return;
  noteTimer = setInterval(() => {
    if (!notesPaused) advanceNotes();
  }, 6500);
}

/* ============================================================================
   MY WORKS: SEAMLESS AUTO-SCROLL + DRAG + ARROWS + UNIFIED VIDEO/IMAGE LIGHTBOX
   ============================================================================ */
const galleryTrack = document.getElementById("gallery-track");
const promptDialog = document.getElementById("prompt-dialog");
const promptStage = document.getElementById("prompt-stage");
const promptSection = document.getElementById("prompt-section");
const promptModel = document.getElementById("prompt-model");
const promptTitle = document.getElementById("prompt-title");
const promptText = document.getElementById("prompt-text");
const promptNote = document.getElementById("prompt-note");
const promptTutorialLink = document.getElementById("prompt-tutorial-link");
const copyPromptBtn = document.getElementById("copy-prompt-btn");

let currentPromptString = "";
let galleryDragged = false;
let galleryHover = false;
let galleryFocus = false;
let galleryDown = false;
let galleryPauseUntil = performance.now() + 3400;
let galleryLoopHalf = 0;
let galleryCarry = 0;

function pauseGalleryBriefly(ms = 1800) {
  galleryPauseUntil = Math.max(galleryPauseUntil, performance.now() + ms);
}

function openWorkModal(item) {
  if (!promptDialog || !promptStage) return;
  const info = item[language];
  const isVideo = item.type === "video";
  SoundFX.tick();

  const videoSrc = info.video || item.previewVideo;
  if (isVideo && videoSrc) {
    const vid = document.createElement("video");
    vid.src = videoSrc;
    vid.poster = item.image;
    vid.controls = true;
    vid.autoplay = true;
    vid.loop = true;
    vid.muted = false;
    vid.playsInline = true;
    promptStage.replaceChildren(vid);
  } else {
    const img = document.createElement("img");
    img.src = item.image;
    img.alt = info.title;
    promptStage.replaceChildren(img);
  }

  if (promptModel) promptModel.textContent = item.model || (isVideo ? "AI VIDEO" : "AI IMAGE");
  if (promptTitle) promptTitle.textContent = info.title;

  currentPromptString = info.prompt || "";
  if (promptSection) promptSection.hidden = !currentPromptString;
  if (promptText) promptText.textContent = currentPromptString;
  if (promptNote) promptNote.textContent = info.note || "";

  if (promptTutorialLink) {
    if (info.tutorialUrl) {
      promptTutorialLink.href = info.tutorialUrl;
      promptTutorialLink.hidden = false;
      if (info.tutorialUrl.startsWith("http")) {
        promptTutorialLink.target = "_blank";
        promptTutorialLink.rel = "noopener noreferrer";
      } else {
        promptTutorialLink.removeAttribute("target");
        promptTutorialLink.removeAttribute("rel");
      }
    } else {
      promptTutorialLink.hidden = true;
    }
  }
  if (copyPromptBtn) {
    copyPromptBtn.classList.remove("copied");
    copyPromptBtn.textContent = language === "en" ? "Copy prompt" : "复制提示词";
  }
  promptDialog.showModal();
}

document.getElementById("prompt-close")?.addEventListener("click", () => promptDialog?.close());
promptDialog?.addEventListener("click", e => { if (e.target === promptDialog) promptDialog.close(); });
promptDialog?.addEventListener("close", () => {
  // Stop video playback cleanly when closing
  const vid = promptStage?.querySelector("video");
  if (vid) { vid.pause(); vid.removeAttribute("src"); vid.load(); }
});

let copyPromptTimer = 0;
copyPromptBtn?.addEventListener("click", async () => {
  if (!currentPromptString) return;
  let copied = false;
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(currentPromptString);
      copied = true;
    } catch {}
  }
  if (!copied) {
    try {
      const ta = document.createElement("textarea");
      ta.value = currentPromptString;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      copied = Boolean(document.execCommand("copy"));
      ta.remove();
    } catch {}
  }
  clearTimeout(copyPromptTimer);
  if (copied) {
    SoundFX.sparkle();
    copyPromptBtn.classList.add("copied");
    copyPromptBtn.textContent = language === "en" ? "Copied ✓" : "已复制 ✓";
  } else {
    copyPromptBtn.classList.remove("copied");
    copyPromptBtn.textContent = language === "en" ? "Copy failed" : "复制失败";
  }
  copyPromptTimer = setTimeout(() => {
    copyPromptBtn.classList.remove("copied");
    copyPromptBtn.textContent = language === "en" ? "Copy prompt" : "复制提示词";
  }, 1600);
});

function buildWorkCard(item, isClone) {
  const info = item[language];
  const isVideo = item.type === "video";
  const card = document.createElement("button");
  card.type = "button";
  card.className = `work-card ${isVideo ? "work-video" : "work-image"}`;

  if (isClone) {
    card.setAttribute("aria-hidden", "true");
    card.tabIndex = -1;
  }

  const badgeText = isVideo
    ? (language === "en" ? "▶ VIDEO" : "▶ 视频")
    : (language === "en" ? "✦ IMAGE" : "✦ 图片");

  const objPos = item.pos ? ` style="object-position:${item.pos}"` : "";
  const previewSrc = info.video || item.previewVideo;
  const mediaMarkup = previewSrc
    ? `<video src="${previewSrc}" poster="${item.image}"${objPos} muted loop playsinline preload="metadata"></video>`
    : `<img src="${item.image}" alt="${info.title}"${objPos} loading="lazy" draggable="false">`;

  card.innerHTML = `
    <div class="work-media">
      ${mediaMarkup}
      <span class="work-badge">${badgeText}</span>
    </div>
    <div class="work-meta">
      <span class="work-title">${info.title}</span>
      <div class="work-sub">
        <span>${info.sub}</span>
      </div>
    </div>
  `;

  if (item.previewVideo && !motionReduced.matches) {
    const vid = card.querySelector("video");
    card.addEventListener("mouseenter", () => vid?.play().catch(() => {}));
    card.addEventListener("mouseleave", () => {
      if (vid) { vid.pause(); vid.currentTime = 0; }
    });
  }

  card.addEventListener("click", e => {
    if (galleryDragged) { e.preventDefault(); return; }
    openWorkModal(item);
  });

  return card;
}

function measureGalleryHalf() {
  if (!galleryTrack) return;
  const firstClone = galleryTrack.children[SHOWCASE_ITEMS.length];
  if (firstClone) {
    galleryLoopHalf = firstClone.offsetLeft - galleryTrack.children[0].offsetLeft;
  }
}

function renderGallery() {
  if (!galleryTrack) return;
  galleryTrack.innerHTML = "";
  SHOWCASE_ITEMS.forEach(item => galleryTrack.appendChild(buildWorkCard(item, false)));
  if (!motionReduced.matches) {
    SHOWCASE_ITEMS.forEach(item => galleryTrack.appendChild(buildWorkCard(item, true)));
  }
  galleryTrack.scrollLeft = 0;
  galleryCarry = 0;
  pauseGalleryBriefly(3400);
  requestAnimationFrame(measureGalleryHalf);
}

if (galleryTrack) {
  let startX = 0, scrollStart = 0;

  galleryTrack.addEventListener("mouseenter", () => { galleryHover = true; });
  galleryTrack.addEventListener("mouseleave", () => { galleryHover = false; });
  galleryTrack.addEventListener("focusin", () => { galleryFocus = true; });
  galleryTrack.addEventListener("focusout", () => { galleryFocus = false; });
  galleryTrack.addEventListener("wheel", () => pauseGalleryBriefly(1600), { passive: true });
  galleryTrack.addEventListener("touchstart", () => pauseGalleryBriefly(2200), { passive: true });

  galleryTrack.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse") return;
    galleryDown = true;
    galleryDragged = false;
    startX = e.clientX;
    scrollStart = galleryTrack.scrollLeft;
    galleryTrack.classList.add("dragging");
  });
  window.addEventListener("pointermove", e => {
    if (!galleryDown) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6) galleryDragged = true;
    galleryTrack.scrollLeft = scrollStart - dx;
  });
  window.addEventListener("pointerup", () => {
    if (!galleryDown) return;
    galleryDown = false;
    galleryTrack.classList.remove("dragging");
    pauseGalleryBriefly(1400);
    setTimeout(() => { galleryDragged = false; }, 40);
  });

  document.getElementById("gallery-prev")?.addEventListener("click", () => {
    SoundFX.tick();
    pauseGalleryBriefly(2200);
    if (galleryLoopHalf > 0 && galleryTrack.scrollLeft < 280) {
      galleryTrack.scrollLeft += galleryLoopHalf;
    }
    galleryTrack.scrollBy({ left: -278, behavior: "smooth" });
  });
  document.getElementById("gallery-next")?.addEventListener("click", () => {
    SoundFX.tick();
    pauseGalleryBriefly(2200);
    galleryTrack.scrollBy({ left: 278, behavior: "smooth" });
  });

  window.addEventListener("resize", measureGalleryHalf, { passive: true });

  let lastFrame = performance.now();
  (function autoScrollGallery(now) {
    const dt = Math.min(48, now - lastFrame);
    lastFrame = now;
    const modalOpen = Boolean(promptDialog?.open);
    if (
      !motionReduced.matches &&
      galleryLoopHalf > 0 &&
      !galleryHover &&
      !galleryFocus &&
      !galleryDown &&
      !modalOpen &&
      now >= galleryPauseUntil
    ) {
      galleryCarry += dt * 0.034;
      const step = Math.floor(galleryCarry);
      if (step >= 1) {
        galleryCarry -= step;
        galleryTrack.scrollLeft += step;
        if (galleryTrack.scrollLeft >= galleryLoopHalf) {
          galleryTrack.scrollLeft -= galleryLoopHalf;
        }
      }
    }
    requestAnimationFrame(autoScrollGallery);
  })(performance.now());
}

/* ============================================================================
   BILINGUAL TUTORIAL LIST (Curated Short Titles, Stable Keyboard Focus)
   ============================================================================ */
const copyTargets = [...document.querySelectorAll("[data-copy]")];
const labelTargets = [...document.querySelectorAll("[data-label]")];
const chinese = {
  ...Object.fromEntries(copyTargets.map(el => [el.dataset.copy, el.textContent])),
  ...Object.fromEntries(labelTargets.map(el => [el.dataset.label, el.getAttribute("aria-label") || ""])),
};
const langButtons = [...document.querySelectorAll("[data-lang]")];
const filterRoot = document.getElementById("tutorial-filters");
const tutorialListRoot = document.getElementById("tutorial-list");
const moreTutorialsLink = document.getElementById("more-tutorials-link");

let activeCategory = "all";

function renderTutorials() {
  if (!filterRoot || !tutorialListRoot) return;
  const pool = language === "en" ? TUTORIALS_EN : TUTORIALS_ZH;

  if (filterRoot.children.length !== TUTORIAL_CATEGORIES.length) {
    filterRoot.innerHTML = "";
    for (const cat of TUTORIAL_CATEGORIES) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-btn";
      btn.dataset.catKey = cat.key;
      btn.addEventListener("click", () => {
        activeCategory = cat.key;
        SoundFX.tick();
        renderTutorials();
      });
      filterRoot.appendChild(btn);
    }
  }
  [...filterRoot.children].forEach((btn, idx) => {
    const cat = TUTORIAL_CATEGORIES[idx];
    btn.textContent = cat[language];
    btn.setAttribute("aria-pressed", String(activeCategory === cat.key));
  });

  const items = activeCategory === "all" ? pool : pool.filter(v => v.category === activeCategory);
  tutorialListRoot.innerHTML = "";

  items.forEach(item => {
    const a = document.createElement("a");
    a.className = "video-row";
    a.href = item.url;
    if (item.external) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    a.innerHTML = `
      <div>
        <div class="v-title-line">
          <span class="v-title">${item.title}</span>
          <span class="v-tag">${item.tag}</span>
        </div>
        <span class="v-desc">${item.desc}</span>
      </div>
      <span class="v-arrow" aria-hidden="true">↗</span>
    `;
    a.addEventListener("mouseenter", () => SoundFX.tick());
    tutorialListRoot.appendChild(a);
  });
}

function setLanguage(next) {
  language = next;
  activeCategory = "all";
  const dict = next === "en" ? english : chinese;
  document.documentElement.lang = next === "en" ? "en" : "zh-CN";
  for (const el of copyTargets) {
    if (dict[el.dataset.copy] !== undefined) el.textContent = dict[el.dataset.copy];
  }
  for (const el of labelTargets) {
    if (dict[el.dataset.label] !== undefined) el.setAttribute("aria-label", dict[el.dataset.label]);
  }
  for (const btn of langButtons) btn.setAttribute("aria-pressed", String(btn.dataset.lang === next));
  if (moreTutorialsLink) {
    moreTutorialsLink.href = next === "en"
      ? "https://www.youtube.com/@SweetValberry/videos"
      : "https://space.bilibili.com/449342345/upload/video";
  }
  updateSoundLabel();
  startPersonalNotes();
  renderGallery();
  renderTutorials();
}

langButtons.forEach(b => b.addEventListener("click", () => {
  SoundFX.tick();
  setLanguage(b.dataset.lang);
  try { localStorage.setItem("sweetvalberry-language", language); } catch {}
}));

/* Init */
let saved = "zh";
try { if (localStorage.getItem("sweetvalberry-language") === "en") saved = "en"; } catch {}
setLanguage(saved);
