// Gallery assets and bilingual prompts. Clip previews load on demand.
const officeCatsTutorial = {"zh":"https://www.bilibili.com/video/BV1YKhb6SEqt/","en":"https://www.youtube.com/watch?v=jBM7JPZhyqQ"};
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
      tutorialUrl: officeCatsTutorial.zh,
    },
    en: {
      title: "Office Cats · Multi-Shot Short",
      sub: "MiniMax H3",
      video: "assets/works/h3-cats-en.mp4",
      note: "Local ComfyUI multi-shot context-loop clip (English audio)",
      tutorialUrl: officeCatsTutorial.en,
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
      tutorialUrl: "https://www.youtube.com/watch?v=ZJp6h5nKSy0",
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

const scailTutorial = {
  zh: "https://www.bilibili.com/video/BV1eGM36VEKd/",
  en: "https://www.youtube.com/watch?v=Ir4pcDIuXWQ"
};
const h3Tutorial = {
  zh: "https://www.bilibili.com/video/BV19K8F6PEzN/",
  en: "https://www.youtube.com/watch?v=67XyWWkt0Bs"
};

function addClip(index, filename, ratio, zh, en, noteZh, noteEn, shortPreview = true) {
  const base = "assets/works/" + filename;
  const dance = filename.startsWith("scail-");
  const model = dance ? "SCAIL-2" : "MiniMax H3";
  const tutorial = dance ? scailTutorial : h3Tutorial;
  SHOWCASE_ITEMS.splice(index, 0, {
    type: "video", model, ratio, video: base + ".mp4", image: base + ".webp",
    previewVideo: base + (shortPreview ? "-preview.mp4" : ".mp4"),
    zh: {title: zh, note: noteZh, tutorialUrl: tutorial.zh, sub: model},
    en: {title: en, note: noteEn, tutorialUrl: tutorial.en, sub: model}
  });
}

addClip(0, "scail-dances", "16 / 9", "2026 上半年舞蹈合集", "Dance Mix · Jan–Jun 2026",
  "一口气跳完 2026 上半年热门舞蹈，看看同一支舞换成不同角色会怎样。", "A medley of popular dances from the first half of 2026, performed by different characters.");
addClip(2, "h3-koi", "960 / 544", "雨夜游鱼", "Koi on a Rainy Night",
  "窗上的一笔，变成了游向咖啡杯的锦鲤。", "A stroke on a rainy window becomes a koi swimming toward a coffee cup.");
addClip(4, "scail-yellow", "512 / 896", "黄外套街舞", "Street Dance in Yellow",
  "巷子里的全身舞，留意脚步和肩膀的节奏。", "Watch the footwork and shoulder movements in this alleyway dance.");
addClip(6, "scail-attic", "512 / 896", "阁楼玩偶舞", "Dancing in the Attic",
  "两个穿着连体衣的小舞伴，在阁楼里跳起了双人舞。", "Two little dancers in animal onesies perform a duet in a sunlit attic.");
addClip(8, "h3-candy", "960 / 544", "棉花糖乐园", "Cotton Candy Carnival",
  "穿过彩色绒球，逛一圈毛绒游乐园。", "A trip through a fairground made of soft, pastel pompoms.");
addClip(10, "scail-jade", "512 / 896", "绿旗袍街头舞", "Dance in Jade Green",
  "旗袍、转身和街景，一段街头舞蹈的动作迁移。", "A street dance transferred to a dancer in a green qipao.");
addClip(11, "h3-egg", "544 / 960", "破壳之城", "City in an Egg",
  "一枚鸡蛋破壳，长出一座微缩城市。", "An eggshell cracks open to reveal a miniature skyline.");
addClip(13, "scail-trio", "512 / 896", "公园里的三人舞", "Park Trio",
  "三个毛绒舞伴在公园里交换位置，一起踩点。", "Three fluffy dancers trade places to the beat in a park.");
addClip(14, "h3-desk", "1248 / 672", "书桌小剧场", "Desktop Theatre",
  "纸上的小人走进了真实的书桌。", "A tiny paper character comes to life on a desk.");
addClip(16, "scail-gesture", "512 / 896", "树影下的手势舞", "Gestures in the Shade",
  "用 SCAIL-2 迁移手势和表情。", "A hand gesture and facial expression transferred with SCAIL-2.", false);
addClip(18, "watermelon", "960 / 534", "小羊的西瓜", "The Lamb’s Watermelon",
  "MiniMax H3 文生视频实验片段。", "A MiniMax H3 text-to-video experiment.", false);

const english = {
  docTitle: "SweetValberry · AI Video Tutorials, iOS Apps & Open-Source Tools",
  projectIntro: "I love tinkering with AI and bringing ideas to life.",
  projectApp: "I make shorts, record tutorials, build tools and occasionally make an app.",
  eyebrow: "AI CREATION · TUTORIALS · OPEN SOURCE",
  displayName: "SweetValberry",
  heroSubPrefix: "Hi there~ Want to make AI images and videos? Let's start from your very first frame together. Here you'll find my video tutorials, prepacked ",
  heroSubSuffix: " bundles, and little tools I built along the way. Look around — you might just find something handy~",
  heroPrimaryCta: "Watch tutorials",
  heroSecondaryCta: "Resources",
  heroThirdCta: "Open-source tools",
  pillBilibili: "Bilibili",
  secShowcase: "My Works",
  galleryHint: "View all",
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
  promptLabel: "Prompt",
  copyPrompt: "Copy prompt",
  promptSeeTutorial: "Watch on YouTube",
  promptSeeH3Topic: "Explore the MiniMax H3 guide",
  labelSheep: "Replay lamb signature or pet the lamb",
  labelPrev: "Scroll left",
  labelNext: "Scroll right",
  labelGallery: "Horizontal works gallery",
  labelFilters: "Tutorial categories",
  labelClose: "Close",
};

let motionPaused = false;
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
  pluck(idx = 0) {
    const ctx = ensureAudio();
    if (!ctx) return;
    const notes = [392.0, 440.0, 493.88, 587.33, 659.25, 783.99, 880.0];
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(notes[Math.abs(idx) % notes.length], ctx.currentTime);
    g.gain.setValueAtTime(0.028, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
    o.connect(g).connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + 0.27);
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
const homeColumn = document.querySelector(".sheet-column");
const showPaper = !document.documentElement.classList.contains("detail-view");
if (gridCanvas && showPaper) {
  const ctx = gridCanvas.getContext("2d");
  let w = 0, h = 0;
  const start = performance.now();
  const dur = motionReduced.matches ? 1 : 1150;

  function resizeGrid() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = document.documentElement.clientWidth;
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
    ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
    ctx.lineWidth = 1;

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
   INTERACTIVE PLUCKABLE GRID FOR ALL INNER DETAIL VIEWS (Matching resources.html)
   ============================================================================ */
const pluckCanvas = document.getElementById("pluck-canvas");
if (pluckCanvas && !showPaper && !motionReduced.matches) {
  const ctx = pluckCanvas.getContext("2d");
  const spacing = 46;
  let vStrings = [], hStrings = [];
  let prevMouse = null;
  let lastPluckTime = 0;

  function buildPluckStrings() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    pluckCanvas.width = window.innerWidth * dpr;
    pluckCanvas.height = window.innerHeight * dpr;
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
  window.addEventListener("resize", buildPluckStrings, { passive: true });
  buildPluckStrings();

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

  (function drawPluckGrid() {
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
    requestAnimationFrame(drawPluckGrid);
  })();
}

/* ============================================================================
   PROCEDURAL ORGANIC TORN-PAPER SHEET + TOP-TO-BOTTOM STICKER LAMB OPENER
   ============================================================================ */
const navType = performance.getEntriesByType?.("navigation")?.[0]?.type;
const hasSectionHash = Boolean(location.hash && location.hash !== "#top") && navType !== "reload";
const skipOpener = !showPaper || motionReduced.matches || hasSectionHash || new URLSearchParams(location.search).has("focus");
const sheetCanvas = document.getElementById("sheet-canvas");
let revealStickersAfterOpener = () => {};

if (sheetCanvas && showPaper) {
  let paperWidth = 0;
  const overscan = 180;
  const ctx = sheetCanvas.getContext("2d");
  let w = 0, h = 0;
  let reveal = skipOpener ? 1 : 0;
  const startTime = performance.now() + 180;
  const revealDur = 1280;
  let contentRevealed = skipOpener;

  // Clone the die-cut sticker lamb for the top-to-bottom curtain reveal
  let openerLamb = null;
  if (!skipOpener) {
    const srcSvg = document.querySelector(".bit-lamb svg");
    if (srcSvg) {
      openerLamb = document.createElement("div");
      openerLamb.className = "opener-lamb";
      openerLamb.setAttribute("aria-hidden", "true");
      openerLamb.style.opacity = "0";
      const tag = document.createElement("span");
      tag.className = "opener-lamb-tag";
      let openerEn = false;
      try { openerEn = localStorage.getItem("sweetvalberry-language") === "en"; } catch {}
      tag.textContent = openerEn ? "baa~ ✦" : "咩~ ✦";
      openerLamb.appendChild(tag);
      openerLamb.appendChild(srcSvg.cloneNode(true));
      document.body.appendChild(openerLamb);
    }
  }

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
  function lnoise(t) {
    const i = Math.floor(t);
    const f = t - i;
    return hash1(i) * (1 - f) + hash1(i + 1) * f;
  }
  function fbm(y, seed) {
    let val = 0;
    // Sculptural hand-torn paper silhouette matching design mockup
    val += (vnoise(y * 0.0075 + seed) - 0.5) * 34;
    val += (lnoise(y * 0.026 + seed * 2.1) - 0.5) * 14;
    val += (lnoise(y * 0.085 + seed * 4.3) - 0.5) * 5.2;
    val += (lnoise(y * 0.24 + seed * 7.9) - 0.5) * 2.2;
    return val;
  }
  function deckleDepth(y, seed) {
    // Variable delaminated cotton-pulp strip width (3px..17px) for thick handmade torn paper
    const wave = Math.pow(vnoise(y * 0.011 + seed), 1.25);
    const fine = (lnoise(y * 0.065 + seed * 3.7) - 0.5) * 4.2 + (lnoise(y * 0.19 + seed * 6.3) - 0.5) * 1.8;
    return Math.max(2.5, 3.5 + wave * 13.5 + fine);
  }

  function computeSheetMetrics() {
    const nextW = document.documentElement.clientWidth;
    const nextH = window.innerHeight + overscan;
    const column = homeColumn.getBoundingClientRect().width;
    const nextPaperW = nextW <= 760 ? nextW * 0.96 : Math.min(nextW * 0.97, column + Math.min(160, nextW * 0.12));
    return { nextW, nextH, nextPaperW };
  }

  function resizeSheet(force = true) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { nextW, nextH, nextPaperW } = computeSheetMetrics();
    if (!force && nextW === w && nextH === h && Math.abs(nextPaperW - paperWidth) < 0.5) return;
    w = nextW;
    h = nextH;
    paperWidth = nextPaperW;
    sheetCanvas.style.height = h + "px";
    sheetCanvas.width = w * dpr;
    sheetCanvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawSheet();
  }

  function drawSheet() {
    ctx.clearRect(0, 0, w, h);
    if (reveal <= 0.002) return;

    const centerX = w / 2;
    const baseAmp = w <= 760 ? 0.55 : 1;
    const step = 2.5;
    const viewH = window.innerHeight;
    const slitSplit = 0.44;
    const isSlitPhase = reveal < slitSplit;

    let currentHalfW, edgeAmp, maxY, slitY;
    if (isSlitPhase) {
      const p1 = reveal / slitSplit;
      const ease1 = p1 < 0.5 ? 2 * p1 * p1 : 1 - Math.pow(-2 * p1 + 2, 2) / 2;
      slitY = -12 + (viewH + 76) * ease1;
      currentHalfW = 8;
      edgeAmp = baseAmp * 0.32;
      maxY = Math.min(h + 12, Math.ceil(slitY));
    } else {
      const p2 = (reveal - slitSplit) / (1 - slitSplit);
      const ease2 = 1 - Math.pow(1 - p2, 3.2);
      slitY = viewH + 64;
      currentHalfW = 8 + (paperWidth * 0.5 - 8) * ease2;
      edgeAmp = baseAmp * (0.32 + 0.68 * ease2);
      maxY = h + 12;
    }

    ctx.save();
    // Layer 1: Outer torn cotton-pulp silhouette + ambient/contact drop shadows on blueprint mat
    ctx.beginPath();
    for (let y = -12; y <= maxY; y += step) {
      let lx = centerX - currentHalfW + fbm(y, 11.4) * edgeAmp;
      if (isSlitPhase) lx = Math.min(centerX - 3, lx);
      if (y === -12) ctx.moveTo(lx, y);
      else ctx.lineTo(lx, y);
    }
    if (isSlitPhase) {
      // Taper the bottom tip of the vertical slit to a neat torn point right under the lamb
      ctx.lineTo(centerX, maxY + 8);
    }
    for (let y = maxY; y >= -12; y -= step) {
      let rx = centerX + currentHalfW + fbm(y, 47.9) * edgeAmp;
      if (isSlitPhase) rx = Math.max(centerX + 3, rx);
      ctx.lineTo(rx, y);
    }
    ctx.closePath();

    ctx.shadowColor = "rgba(10, 28, 66, 0.28)";
    ctx.shadowBlur = 22;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = "#f4ede0";
    ctx.fill();

    ctx.shadowColor = "rgba(10, 24, 58, 0.22)";
    ctx.shadowBlur = 4;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 1.5;
    ctx.fill();

    // Subtle warm-ivory deckle pulp rim tint across the outer exposed fiber zone
    ctx.shadowColor = "transparent";
    const pulpGrad = ctx.createLinearGradient(centerX - currentHalfW - 24, 0, centerX + currentHalfW + 24, 0);
    pulpGrad.addColorStop(0, "#faf6ec");
    pulpGrad.addColorStop(0.03, "#efe6d4");
    pulpGrad.addColorStop(0.97, "#efe6d4");
    pulpGrad.addColorStop(1, "#faf6ec");
    ctx.fillStyle = pulpGrad;
    ctx.fill();

    // Layer 2: Inner delaminated top-ply cream paper sheet (once wide enough beyond the narrow slit)
    if (currentHalfW > 22) {
      const plyBlend = Math.min(1, (currentHalfW - 22) / 36);
      ctx.beginPath();
      for (let y = -12; y <= maxY; y += step) {
        const outerLx = centerX - currentHalfW + fbm(y, 11.4) * edgeAmp;
        const innerLx = outerLx + deckleDepth(y, 23.8) * edgeAmp * plyBlend;
        if (y === -12) ctx.moveTo(innerLx, y);
        else ctx.lineTo(innerLx, y);
      }
      for (let y = maxY; y >= -12; y -= step) {
        const outerRx = centerX + currentHalfW + fbm(y, 47.9) * edgeAmp;
        const innerRx = outerRx - deckleDepth(y, 61.3) * edgeAmp * plyBlend;
        ctx.lineTo(innerRx, y);
      }
      ctx.closePath();

      const paperGrad = ctx.createLinearGradient(centerX - currentHalfW, 0, centerX + currentHalfW, 0);
      paperGrad.addColorStop(0, "#f3ead9");
      paperGrad.addColorStop(0.05, "#f6eedf");
      paperGrad.addColorStop(0.5, "#f7efe1");
      paperGrad.addColorStop(0.95, "#f6eedf");
      paperGrad.addColorStop(1, "#f2e8d6");

      ctx.shadowColor = "rgba(136, 112, 80, 0.28)";
      ctx.shadowBlur = 3.5;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0.6;
      ctx.fillStyle = paperGrad;
      ctx.fill();

      ctx.shadowColor = "transparent";
      ctx.strokeStyle = "rgba(255, 253, 247, 0.55)";
      ctx.lineWidth = 0.85;
      ctx.stroke();
    }
    ctx.restore();

    // Animate the die-cut sticker lamb unzipping the vertical seam from top to bottom
    if (openerLamb) {
      if (reveal >= slitSplit + 0.16) {
        openerLamb.remove();
        openerLamb = null;
      } else {
        const pLamb = Math.min(1, reveal / slitSplit);
        const hops = Math.PI * 4.5;
        const swayX = Math.sin(pLamb * hops) * 14;
        const hopY = -Math.abs(Math.sin(pLamb * hops)) * 16;
        const tilt = Math.sin(pLamb * hops) * 10;
        const lx = centerX - 66 + swayX;
        const ly = slitY - 62 + hopY;
        const fade = reveal > slitSplit ? Math.max(0, 1 - (reveal - slitSplit) / 0.16) : 1;
        openerLamb.style.opacity = String(fade);
        openerLamb.style.transform = `translate3d(${lx.toFixed(1)}px, ${ly.toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg)`;
      }
    }
  }

  resizeSheet(true);
  window.addEventListener("resize", () => resizeSheet(true), { passive: true });
  if (typeof ResizeObserver === "function" && homeColumn) {
    new ResizeObserver(() => resizeSheet(false)).observe(homeColumn);
  }
  // The torn outline and shadow are already painted. Scroll only moves the cached canvas.
  function moveSheet() {
    if (motionReduced.matches || motionPaused) return;
    const distance = Math.min(overscan, Math.max(0, scrollY * 0.18));
    sheetCanvas.style.transform = "translate3d(0," + -distance + "px,0)";
  }
  moveSheet();
  window.addEventListener("scroll", moveSheet, { passive: true });

  if (!skipOpener) {
    (function animSheet(now) {
      if (now >= startTime) {
        resizeSheet(false);
        reveal = Math.min(1, (now - startTime) / revealDur);
        drawSheet();
        if (!contentRevealed && reveal >= 0.94) {
          contentRevealed = true;
          document.documentElement.classList.add("ready");
          revealStickersAfterOpener();
        }
      }
      if (reveal < 1) {
        requestAnimationFrame(animSheet);
      } else if (!contentRevealed) {
        contentRevealed = true;
        document.documentElement.classList.add("ready");
        revealStickersAfterOpener();
      }
    })(performance.now());
  } else {
    drawSheet();
    document.documentElement.classList.add("ready");
  }
} else {
  document.documentElement.classList.add("ready");
}

// Varied & randomized die-cut sticker lamb flock on all inner detail views (?view=*)
if (!showPaper) {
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

  function lambSvgMarkup(breed, uid) {
    const mouthColor = breed.mouthStroke || "#1d1b17";
    return `<svg viewBox="0 0 116 102" fill="none" aria-hidden="true">
      <defs>
        <path id="lw-${uid}" d="${WOOL_PATH}"/>
        <clipPath id="lc-${uid}"><use href="#lw-${uid}"/></clipPath>
      </defs>
      <g transform="translate(12, 18)" stroke="#fffdf8" stroke-width="11" stroke-linejoin="round" stroke-linecap="round" fill="#fffdf8">
        <path d="${TAIL_PATH}"/><path d="${LEGS_PATH}"/><use href="#lw-${uid}"/>
        <path d="${BACK_EAR}"/><path d="${HEAD_PATH}"/><path d="${FRONT_EAR}"/>${breed.extraOutline}
      </g>
      <g transform="translate(12, 18)" stroke="#1d1b17" stroke-width="2.25" stroke-linejoin="round" stroke-linecap="round">
        <path d="${TAIL_PATH}" fill="${breed.wool}"/>
        <path d="${LEGS_PATH}" fill="${breed.legs}"/>
        <use href="#lw-${uid}" fill="${breed.wool}" stroke="none"/>
        <path d="${HATCH_LINES}" clip-path="url(#lc-${uid})" fill="none" stroke="${breed.hatch}" stroke-width="1" opacity=".36"/>
        <use href="#lw-${uid}" fill="none"/>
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
            SoundFX.bounce(Math.abs(s.vx));
          }
          if (s.y < 12 || s.y > docH - s.h - 12) {
            s.y = Math.max(12, Math.min(docH - s.h - 12, s.y));
            s.vy *= -0.5;
            SoundFX.bounce(Math.abs(s.vy));
          }
          placeLamb(s);
        } else { s.vx = 0; s.vy = 0; }
      }
      lambRaf = moving ? requestAnimationFrame(tick) : 0;
    }
    lambRaf = requestAnimationFrame(tick);
  }

  function mountInnerFlock() {
    const docH = Math.max(document.documentElement.scrollHeight, window.innerHeight);
    const flockCount = randInt(docH > 1400 ? 4 : 3, docH > 1400 ? 7 : 5);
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
      el.innerHTML = `<span class="inner-lamb-baa" aria-hidden="true">${breed.baa.zh}</span><span class="inner-lamb-drift"><span class="inner-lamb-body">${lambSvgMarkup(breed, "d" + idx)}</span></span>`;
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

  // Wait one microtask/frame so content-feed.js finishes populating detail height before picking flock size
  requestAnimationFrame(mountInnerFlock);
}

/* ============================================================================
   DRAGGABLE & THROWABLE COLLAGE CUTOUTS (Always visible beneath foreground text,
   demand-driven physics loop so CPU stays idle when stickers rest)
   ============================================================================ */
const collageBits = [...document.querySelectorAll(".collage-bit")];
const bitStates = [];
let physicsRaf = 0;

// Anchor margin stickers in document coordinates along the torn paper edges.
function getDocHeight() {
  return Math.max(document.documentElement.scrollHeight, window.innerHeight);
}

function getPaperEdges() {
  const vw = document.documentElement.clientWidth;
  const colRect = homeColumn.getBoundingClientRect();
  const paperW = vw <= 760 ? vw * 0.96 : Math.min(vw * 0.97, colRect.width + Math.min(160, vw * 0.12));
  return {
    vw,
    colLeft: colRect.left,
    colRight: colRect.right,
    paperLeft: (vw - paperW) * 0.5,
    paperRight: (vw + paperW) * 0.5,
  };
}

function stickerBounds(s) {
  const { vw, colLeft, colRight } = getPaperEdges();
  // Smoothly scale stickers down on 1060-1360px laptop widths so margins stay airy.
  const marginRatio = Math.max(0, Math.min(1, (vw - 1060) / 300));
  const responsiveCap = 0.68 + marginRatio * 0.24; // 0.68 at 1060px -> 0.92 at >=1360px
  s.scale = Math.min(responsiveCap, Math.max(0.55, (colLeft - 22) / 184));
  const width = s.el.offsetWidth * s.scale;
  const clearance = vw < 1360 ? 12 : 8;
  const left = s.right ? colRight + clearance : 10;
  const right = s.right ? vw - width - 10 : colLeft - clearance - width;
  return {
    left,
    right: Math.max(left, right),
    bottom: Math.max(18, getDocHeight() - s.el.offsetHeight * s.scale - 22),
  };
}

function homeAnchorY(id) {
  const docTop = el => (el ? el.getBoundingClientRect().top + window.scrollY : null);
  const contentTop = docTop(document.getElementById("content"));
  const showcaseTop = docTop(document.getElementById("showcase"));
  if (id === "bit-01") return contentTop !== null ? contentTop - 58 : 158;
  if (id === "bit-04") return contentTop !== null ? contentTop - 16 : 200;
  if (id === "bit-02") return showcaseTop !== null ? showcaseTop + 68 : 760;
  if (id === "bit-03") return showcaseTop !== null ? showcaseTop + 56 : 748;
  return 200;
}

function paintBit(s) {
  s.el.style.transform = 'translate3d(' + s.x + 'px,' + s.y + 'px,0) scale(' + s.scale + ')';
}

function positionBit(s, reset = false) {
  if (reset) {
    s.right = s.id === "bit-03" || s.id === "bit-04";
    s.moved = false;
  }
  const bounds = stickerBounds(s);
  const { paperLeft, paperRight } = getPaperEdges();
  const width = s.el.offsetWidth * s.scale;
  let x;
  if (s.moved) {
    x = s.right ? bounds.left + s.offsetX : bounds.right - s.offsetX;
  } else {
    // Straddle the torn paper rim naturally, easing overlap slightly on narrower laptop screens.
    const { vw } = getPaperEdges();
    const tightFactor = vw < 1360 ? 0.72 : 1;
    const overlap = (s.id === "bit-04" ? 0.44 : 0.36) * tightFactor;
    x = s.right ? paperRight - width * overlap : paperLeft - width * (1 - overlap);
  }
  s.x = Math.min(bounds.right, Math.max(bounds.left, x));
  const docH = getDocHeight();
  const targetY = s.moved ? docH * s.relativeY : homeAnchorY(s.id);
  s.y = Math.min(bounds.bottom, Math.max(18, targetY));
  s.vx = s.vy = 0;
  paintBit(s);
}

function rememberBit(s, bounds) {
  s.offsetX = Math.max(0, s.right ? s.x - bounds.left : bounds.right - s.x);
  s.relativeY = s.y / getDocHeight();
}

function startPhysicsLoop() {
  if (physicsRaf) return;
  function step() {
    let moving = false;

    for (const s of bitStates) {
      if (s.dragging) continue;
      if (Math.abs(s.vx) > 0.08 || Math.abs(s.vy) > 0.08) {
        moving = true;
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.94;
        s.vy *= 0.94;

        const bounds = stickerBounds(s);
        if (s.x < bounds.left || s.x > bounds.right) {
          s.x = Math.max(bounds.left, Math.min(s.x, bounds.right));
          s.vx *= -0.52;
          SoundFX.bounce(Math.abs(s.vx));
        }
        if (s.y < 18 || s.y > bounds.bottom) {
          s.y = Math.max(18, Math.min(s.y, bounds.bottom));
          s.vy *= -0.52;
          SoundFX.bounce(Math.abs(s.vy));
        }
        rememberBit(s, bounds);
        paintBit(s);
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

if (showPaper && collageBits.length) {
  const repositionAll = () => {
    for (const s of bitStates) if (!s.dragging) positionBit(s);
  };
  window.addEventListener("resize", repositionAll, {passive: true});
  window.addEventListener("load", repositionAll, {passive: true});
  if (typeof ResizeObserver === "function" && homeColumn) {
    new ResizeObserver(repositionAll).observe(homeColumn);
  }

  collageBits.forEach((el, idx) => {
    const id = el.dataset.bit;
    const state = {
      el, id,
      x: 0, y: 0, offsetX: 0, relativeY: 0,
      vx: 0, vy: 0,
      dragging: false, moved: false,
      startX: 0, startY: 0, baseX: 0, baseY: 0,
      lastX: 0, lastY: 0, lastT: 0,
    };
    bitStates.push(state);
    positionBit(state, true);
    if (skipOpener) el.classList.add("revealed");

    el.addEventListener("pointerdown", e => {
      state.dragging = true;
      state.didDrag = false;
      state.vx = 0; state.vy = 0;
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
      const dx = e.pageX - state.startX;
      const dy = e.pageY - state.startY;
      if (Math.hypot(dx, dy) > 4) state.didDrag = state.moved = true;
      state.vx = ((e.pageX - state.lastX) / dt) * 16;
      state.vy = ((e.pageY - state.lastY) / dt) * 16;
      state.lastX = e.pageX; state.lastY = e.pageY; state.lastT = now;
      if (!state.didDrag) return;
      state.x = state.baseX + dx;
      state.y = state.baseY + dy;
      paintBit(state);
    });

    function release() {
      if (!state.dragging) return;
      state.dragging = false;
      el.classList.remove("grabbing");
      if (!state.didDrag) state.vx = state.vy = 0;
      if (state.didDrag) {
        state.right = state.x + el.offsetWidth * state.scale / 2 >= innerWidth / 2;
        const bounds = stickerBounds(state);
        state.x = Math.max(bounds.left, Math.min(state.x, bounds.right));
        state.y = Math.max(18, Math.min(state.y, bounds.bottom));
        rememberBit(state, bounds);
        paintBit(state);
      }
      state.vx = Math.max(-28, Math.min(28, state.vx));
      state.vy = Math.max(-28, Math.min(28, state.vy));
      if (Math.abs(state.vx) > 0.08 || Math.abs(state.vy) > 0.08) {
        startPhysicsLoop();
      }
      if (!state.didDrag && id === "bit-04") {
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

  revealStickersAfterOpener = () => {
    collageBits.forEach((el, idx) => {
      setTimeout(() => el.classList.add("revealed"), 140 + idx * 70);
    });
  };

  document.getElementById("reset-bits")?.addEventListener("click", () => {
    SoundFX.sparkle();
    for (const s of bitStates) {
      s.el.style.transition = "transform 540ms cubic-bezier(0.34, 1.56, 0.64, 1), filter 200ms ease, opacity 700ms ease";
      positionBit(s, true);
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
  if (showPaper) setTimeout(runSheepShow, skipOpener ? 0 : 1320);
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
function pauseGalleryBriefly(ms = 1800) {
  galleryPauseUntil = Math.max(galleryPauseUntil, performance.now() + ms);
}

function openWorkModal(item) {
  if (!promptDialog || !promptStage) return;
  const info = item[language];
  const isVideo = item.type === "video";
  SoundFX.tick();

  const videoSrc = info.video || item.video || item.previewVideo;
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
    const full = document.createElement("a");
    full.href = item.image;
    full.target = "_blank";
    full.rel = "noopener";
    full.className = "full-image";
    const hint = document.createElement("span");
    hint.textContent = language === "zh" ? "查看大图" : "Full size";
    full.append(img, hint);
    promptStage.replaceChildren(full);
  }

  if (promptModel) promptModel.textContent = item.model || (isVideo ? "AI VIDEO" : "AI IMAGE");
  if (promptTitle) promptTitle.textContent = info.title;

  currentPromptString = info.prompt || "";
  if (promptSection) promptSection.hidden = !currentPromptString;
  if (promptText) promptText.textContent = currentPromptString;
  if (promptNote) promptNote.textContent = info.note || "";

  if (promptTutorialLink) {
    const tutorialUrl = item.topicId ? "index.html?view=" + encodeURIComponent(item.topicId) : info.tutorialUrl;
    if (tutorialUrl) {
      const copy = language === "en" ? english : chinese;
      promptTutorialLink.href = tutorialUrl;
      promptTutorialLink.textContent = item.topicId
        ? (language === "en" ? "View project and tutorial" : "查看项目与教程")
        : copy.promptSeeTutorial;
      promptTutorialLink.hidden = false;
      if (tutorialUrl.startsWith("http")) {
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
  promptDialog.scrollTop = 0;
  if (promptText) promptText.scrollTop = 0;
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
  const requestedPrompt = currentPromptString;
  let copied = false;
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(requestedPrompt);
      copied = true;
    } catch {}
  }
  if (!promptDialog.open || requestedPrompt !== currentPromptString) return;
  if (!copied) {
    try {
      const selection = window.getSelection();
      selection.selectAllChildren(promptText);
      copied = Boolean(document.execCommand("copy"));
      if (copied) selection.removeAllRanges();
    } catch {}
  }
  clearTimeout(copyPromptTimer);
  if (copied) {
    SoundFX.sparkle();
    copyPromptBtn.classList.add("copied");
    copyPromptBtn.textContent = language === "en" ? "Copied ✓" : "已复制 ✓";
  } else {
    copyPromptBtn.classList.remove("copied");
    copyPromptBtn.textContent = language === "en" ? "Copy manually" : "请手动复制";
  }
  copyPromptTimer = setTimeout(() => {
    copyPromptBtn.classList.remove("copied");
    copyPromptBtn.textContent = language === "en" ? "Copy prompt" : "复制提示词";
  }, 1600);
});

const workRatios = {
  "assets/works/flux3-bookstore.webp": "796 / 1024",
  "assets/works/h3-cats.webp": "720 / 400",
  "assets/works/h3-flamingos.webp": "1280 / 856",
  "assets/works/h3-gongbi.webp": "825 / 1100",
  "assets/works/h3-noodle-poster.webp": "736 / 1100",
  "assets/works/h3-rooftop.webp": "1280 / 719",
  "assets/works/h3-speed-pika.webp": "720 / 400",
  "assets/works/qwen-window.webp": "1024 / 1024",
  "assets/works/relayvsr-2x.webp": "720 / 720"
};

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

  const ratio = item.ratio || workRatios[item.image];
  if (ratio) card.style.setProperty("--work-ratio", ratio);
  const badgeText = isVideo
    ? (language === "en" ? "▶ VIDEO" : "▶ 视频")
    : (language === "en" ? "✦ IMAGE" : "✦ 图片");

  const objPos = item.pos ? ` style="object-position:${item.pos}"` : "";
  const previewSrc = info.video || item.previewVideo;
  const mediaMarkup = previewSrc
    ? `<video src="${previewSrc}" poster="${item.image}"${objPos} muted loop playsinline preload="none"></video>`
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

function advanceGallery(direction) {
  const [first, second] = galleryTrack.children;
  if (!second) return;
  const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
  if (step <= 0) return;
  const size = galleryTrack.querySelectorAll(".work-card:not([aria-hidden])").length;
  let index = Math.round(galleryTrack.scrollLeft / step);
  const loop = galleryTrack.children.length > size;
  const last = Math.round((galleryTrack.scrollWidth - galleryTrack.clientWidth) / step);
  if (loop && (index + direction > size || index + direction < 0)) {
    index = index >= size ? index - size : size;
    galleryTrack.scrollTo({left: index * step, behavior: "instant"});
  }
  const target = (index + direction + last + 1) % (last + 1);
  galleryTrack.scrollTo({left: target * step, behavior: motionReduced.matches ? "instant" : "smooth"});
}

function renderGallery() {
  if (!galleryTrack) return;
  const picks = ["watermelon", "scail-dances", "h3-rooftop", "h3-koi", "h3-flamingos", "h3-candy", "h3-desk"];
  const items = picks.map(name => SHOWCASE_ITEMS.find(item => item.image === "assets/works/" + name + ".webp")).filter(Boolean);
  const all = document.querySelector("#showcase .all-works");
  all.textContent = language === "zh" ? "查看全部" : "View all";
  galleryTrack.innerHTML = "";
  items.forEach(item => galleryTrack.appendChild(buildWorkCard(item, false)));
  if (!motionReduced.matches) {
    items.forEach(item => galleryTrack.appendChild(buildWorkCard(item, true)));
  }
  galleryTrack.scrollLeft = 0;
  pauseGalleryBriefly(9000);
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

  for (const [id, direction] of [["gallery-prev", -1], ["gallery-next", 1]]) {
    document.getElementById(id)?.addEventListener("click", () => {
      SoundFX.tick();
      pauseGalleryBriefly(6000);
      advanceGallery(direction);
    });
  }

  // Hold a full row still between advances, including while a visitor is reading.
  window.setInterval(() => {
    if (document.hidden || motionPaused || motionReduced.matches || galleryHover || galleryFocus ||
        galleryDown || promptDialog?.open || performance.now() < galleryPauseUntil) return;
    const box = galleryTrack.getBoundingClientRect();
    if (box.height && box.top < innerHeight && box.bottom > 0) advanceGallery(1);
  }, 6000);
}

/* ============================================================================
   SITE LANGUAGE
   ============================================================================ */
const copyTargets = [...document.querySelectorAll("[data-copy]")];
const labelTargets = [...document.querySelectorAll("[data-label]")];
const chinese = {
  ...Object.fromEntries(copyTargets.map(el => [el.dataset.copy, el.textContent])),
  ...Object.fromEntries(labelTargets.map(el => [el.dataset.label, el.getAttribute("aria-label") || ""])),
  promptSeeH3Topic: "看《职场双猫》制作流程",
};
const langButtons = [...document.querySelectorAll("[data-lang]")];
function setLanguage(next) {
  language = next;
  const dict = next === "en" ? english : chinese;
  document.documentElement.lang = next === "en" ? "en" : "zh-CN";
  for (const el of copyTargets) {
    if (dict[el.dataset.copy] !== undefined) el.textContent = dict[el.dataset.copy];
  }
  for (const el of labelTargets) {
    if (dict[el.dataset.label] !== undefined) el.setAttribute("aria-label", dict[el.dataset.label]);
  }
  for (const btn of langButtons) btn.setAttribute("aria-pressed", String(btn.dataset.lang === next));
  updateSoundLabel();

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
