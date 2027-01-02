// Works share the recipe renderer. Each profile defines only the resources and steps it uses.
(() => {
  const t = (zh, en) => ({zh, en});
  const base = portfolio.scailRecipe;
  const hf = (repo, path, file, role, bytes) => ({
    name: file + ".safetensors", role, path: path.split("/").pop(), bytes,
    url: "https://huggingface.co/Comfy-Org/" + repo + "/resolve/main/" + path + "/" + file + ".safetensors"
  });
  const main = t("主模型 · INT8", "Model · INT8");
  const encoder = t("文本编码器", "Text encoder");
  const h3 = (path, file, role, bytes) => hf("MiniMax-H3", path, file, role, bytes);
  const text = h3("text_encoders", "qwen3vl_32b_minimax_h3_int8_convrot", encoder, 27141342152);
  const danceModels = [
    {...hf("SCAIL-2", "diffusion_models", "wan2.1_14B_SCAIL_2_fp8_scaled", t("主模型 · FP8", "Model · FP8"), 17694586857),
      id: "main", folderId: base.models[0].folderId},
    ...base.models.slice(1)
  ];
  const h3Video = ref => [
    h3("diffusion_models", "minimax_h3_" + (ref ? "ref2va" : "fl2va") + "_pruned_int8_convrot", main, 20970379616),
    text, h3("vae", "minimax_h3_audio_vae_fp32", t("音频 VAE", "Audio VAE"), 605254808),
    h3("vae", "minimax_h3_video_vae_fp16", t("视频 VAE", "Video VAE"), 5207808496)
  ];
  const kleinModel = (role, path, stem) => {
    const name = stem + ".safetensors";
    return {role, path, name, url: "https://huggingface.co/black-forest-labs/flux-3-image-klein-comfy/resolve/main/" + path + "/" + name};
  };
  const imageModels = {
    klein: [
      kleinModel(main, "diffusion_models", "flux3-image-klein-int8-convrot"),
      kleinModel(encoder, "text_encoders", "qwen3vl_4b_int8_convrot"),
      kleinModel("VAE", "vae", "flux2-vae"),
      kleinModel(t("提示词增强", "Prompt expansion"), "text_encoders", "qwen3.5_9b_flux3_prompt_upsampler_w4a8")
    ],
    h3: [
      hf("MiniMax-H3-Image", "diffusion_models", "minimax_h3_image_pruned_int8_convrot", main, 20979314802),
      text, hf("MiniMax-H3-Image", "vae", "minimax_h3_image_vae_fp16", "VAE", 1168505312)
    ],
    qwen: [
      hf("Qwen-Image-2.1", "diffusion_models", "qwen_image_2.1_int8_convrot", main, 7256783064),
      hf("Qwen-Image-2.1", "text_encoders", "qwen3vl_8b_int8_convrot", encoder, 9350798360),
      hf("Qwen-Image-2.1", "vae", "qwen_image_2.1_vae_bf16", "VAE", 675509688)
    ],
    turbo: [
      hf("Krea-2", "diffusion_models", "krea2_turbo_bf16", t("主模型 · BF16", "Model · BF16")),
      hf("Krea-2", "text_encoders", "qwen3vl_4b_fp8_scaled", encoder, 5242467968),
      hf("Krea-2", "vae", "qwen_image_vae", "VAE")
    ],
    krea: [
      {name: "moodyKrea2MixV9IsHere_v80_int8.safetensors", path: "diffusion_models", role: main,
        search: true, url: "https://huggingface.co/models?search=moodyKrea2Mix"},
      hf("Krea-2", "text_encoders", "qwen3vl_4b_fp8_scaled", encoder, 5242467968),
      hf("Qwen-Image_ComfyUI", "split_files/vae", "qwen_image_vae", "VAE")
    ]
  };
  const relayModels = [
    hf("RelayVSR", "diffusion_models", "relayvsr_x2_lightx2v_int8_convrot", main, 5163295248),
    hf("RelayVSR", "vae", "relayvsr_flash_vae_x2_fp32", "VAE", 127759464)
  ];

  const getFiles = (id, inputs = [], lang) => [
    {label: t("工作流", "Workflow"), path: "recipe/" + id + ".json", filename: id + ".json", lang,
      locationLabel: t("建议保存至", "Suggested folder"), location: "ComfyUI\\user\\default\\workflows"},
    ...inputs.map(([label, path, preview]) => ({
      label, path, filename: path.split("/").pop(), lang, preview: preview || path.replace(/\.mp4$/, ".webp"),
      location: "ComfyUI\\input"
    }))
  ];
  const canvas = id => "recipe/guide/" + id + "-canvas.png";
  // Covers are the original platform thumbnails, stored by video ID.
  const coverFor = url => {
    const video = new URL(url);
    const id = video.searchParams.get("v") || video.pathname.split("/").filter(Boolean).pop();
    return "tutorials/" + id + (["BV1ncnZ6nEvZ", "mmKyhpA_3kA", "BV1w4tJ6eEW9", "f4cBpgGfWd0", "BV1Y8g161E2D", "kLy15YYnunk"].includes(id) ? ".webp" : ".jpg");
  };
  const lesson = (item, zh, en) => ({
    title: base.tutorial.title, heading: t(zh, en),
    cover: t(coverFor(item.zh.tutorialUrl), coverFor(item.en.tutorialUrl)),
    url: t(item.zh.tutorialUrl, item.en.tutorialUrl)
  });
  const environment = (status, native) => {
    const [existing, local, cloud] = base.environment;
    const note = native ? t("使用内置节点即可，模型需另行下载。", "Only built-in nodes are needed. Download the models separately.")
      : t("模型和插件见下方清单。", "See below for the models and plugins.");
    return [existing, {...local, summary: t("请使用支持 " + status.zh + " 的新版 ComfyUI。", "Use a recent version of ComfyUI with " + status.en + " support."),
      bundle: {...local.bundle, note}}, cloud];
  };
  const inputIssue = {code: "Missing Inputs", title: t("缺少素材", "Missing input"),
    label: t("下载素材", "Inputs"), target: "downloads",
    body: t("在加载节点中重新选择已下载的素材。", "Select the downloaded files again in the input nodes.")};
  function warnings(hasInput, plugins) {
    const items = [{code: "Missing Models", title: t("缺少模型", "Missing model"), target: "models", label: t("查看模型", "Models"),
      body: t("刷新后，在报红的节点里重新选择同名模型。", "Refresh and reselect the listed file in the highlighted node.")}];
    if (hasInput) items.unshift(inputIssue);
    if (plugins.length) items.push({code: "Missing Nodes", title: t("缺少节点", "Missing nodes"), target: "plugins",
      label: t("安装插件", "Plugins"), body: t("核对插件，重启后仍报红请更新 ComfyUI。", "Check the plugins, restart, then update ComfyUI if needed.")});
    else items.push({code: "Missing Nodes", title: t("缺少节点", "Missing nodes"),
      body: t("本工作流使用内置节点，请更新 ComfyUI 后重新加载。", "Update ComfyUI to get the built-in nodes for this workflow.")});
    return {title: t("出现红框或右上角警告怎么办？", "Red nodes or a warning?"), items};
  }
  function steps(spec, hasInput) {
    return [
      {title: t("拖入工作流", "Load the workflow"), shot: "workflow", caption: t("完整工作流", "Workflow overview"),
        body: t("将下载的 JSON 拖入 ComfyUI 画布。第一次保留默认设置即可。", "Drag the JSON onto the ComfyUI canvas. Keep the defaults for your first run."),
        warnings: warnings(hasInput, spec.plugins)},
      {title: t("点击运行", "Click Run"), kind: "settings", anchor: "run-start", shot: "run", body: spec.run, settings: spec.settings,
        caption: t("点击右上角的运行按钮", "Run in the top right")},
      {title: spec.image ? t("找到图片", "Find the image") : t("找到成片", "Find the video"), kind: "output", body: spec.find}
    ];
  }
  const question = (zh, en, body) => ({title: t(zh, en), body});
  const change = (zh, en, body) => ({name: t(zh, en), body});

  const images = {
    "krea-opera": ["turbo", "1024 × 1280", 77, t("一张红衣凤冠的京剧定妆照", "a studio portrait of a Peking opera performer in a phoenix coronet")],
    "krea-jelly": ["turbo", "1024 × 1024", 77, t("一张透着微光的水母特写", "an underwater close-up of a glowing jellyfish")],
    "krea-airship": ["turbo", "1344 × 768", 77, t("一幅蒸汽飞艇穿过雷云的概念图", "a concept illustration of a steam-powered airship crossing a thunderstorm")],
    "klein-lantern": ["klein", "896 × 1152", 20261019, t("一张纸灯笼照亮孩子脸庞的夜景人像", "a night portrait of a child lit by a paper lantern")],
    "klein-bird": ["klein", "1024 × 1024", 20261019, t("一只停在树枝上的黏土小鸟", "a clay bird perched on a branch")],
    "klein-pavilion": ["klein", "1280 × 720", 20261019, t("一幅山崖上有座凉亭的水墨画", "an ink wash landscape with a pavilion on a cliff")],
    "klein-bakery": ["klein", "1280 × 720", 20261019, t("一张挂着「FRESH BREAD」手绘招牌的面包店橱窗照片", "a bakery window with a hand-painted “FRESH BREAD” sign")],
    "h3-farm": ["h3", "3360 × 5024", 42, t("一张雾天的牧场纪实照", "a documentary-style farm portrait on a misty day")],
    "h3-sunhat": ["h3", "3552 × 4736", 42, t("一张黄纱帽随风飘起的闪光灯人像", "a flash portrait with a yellow scarf caught in the wind")],
    "h3-nodegraph": ["h3", "3072 × 3072", 9201, t("一张以橙色大字为主体的蓝底杂志封面", "a blue magazine cover with oversized orange lettering")],
    "qwen-leopard": ["qwen", "2176 × 1440", 1015035286, t("一张雪豹立在山岩上的野生动物照片", "a wildlife photograph of a snow leopard on a rocky ridge")],
    "qwen-twilight": ["qwen", "1440 × 2560", 973386886, t("一幅暮色中白裙女子站在海崖上的画", "a painting of a woman in white on a coastal cliff at dusk")],
    "h3-beacon": ["h3", "3360 × 5024", 9123, t("一座在海边亮起的蒲公英灯塔", "a lighthouse crowned with a glowing dandelion"), "LCM"],
    "h3-ribbon": ["h3", "3552 × 4736", 7712, t("一张窗边暖光人像", "a warm portrait in window light"), "LCM"],
    "h3-paddy": ["h3", "5472 × 3072", 9121, t("一幅巨型锦鲤游进稻田的超现实画面", "a giant koi swimming through a flooded rice field"), "LCM"],
    "h3-moon": ["h3", "6272 × 2688", 9133, t("一幅月下青绿山水长卷", "a panoramic moonlit landscape in blue and green ink"), "LCM"],
    "h3-rooftop": ["h3", "5472 × 3072", 42, t("一张落日逆光下的天台照片", "a rooftop photograph backlit by the setting sun")],
    "h3-flamingos": ["h3", "5024 × 3360", 42, t("一张火烈鸟倒映在盐湖中的风光照片", "a photograph of flamingos reflected in a salt lake")],
    "h3-gongbi": ["h3", "3552 × 4736", 832, t("带有中文落款的古绢工笔画", "a gongbi painting on aged silk with a Chinese inscription")],
    "qwen-window": ["qwen", "1024 × 1024", 77, t("一张保留自然皮肤纹理的写实人像", "a realistic portrait with natural skin texture")],
    "flux3-bookstore": ["krea", "896 × 1152", 953451150218, t("一张具有胶片质感的书店人像", "a film-style portrait in a bookstore")]
  };
  function textIntro(item, result) {
    const output = result || (item.type === "image" ? t("图片", "an image") : t("视频", "a video"));
    return recipeIntro(item.zh.sub, "通过文字提示词生成" + output.zh, "generate " + output.en + " from a text prompt");
  }
  function still(id, item) {
    const [family, size, seed, result, sampler] = images[id];
    const h3 = family === "h3", qwen = family === "qwen", klein = family === "klein";
    const turbo = family === "turbo";
    const node = turbo ? "Text String (User Prompt)" : klein ? "TextGenerate" : h3 ? "MiniMaxH3ImageConditioning" : qwen ? "TextEncodeQwenImage21" : "CLIP Text Encode";
    const dimensions = klein ? "EmptyFlux2LatentImage" : h3 ? node : "Empty Latent Image";
    const seedNode = sampler ? "RandomNoise" : "KSampler";
    const sampling = sampler ? "LCM · 6 steps" : "Euler · " + (h3 ? 6 : qwen ? 25 : turbo ? 8 : 16) + " steps · CFG " + (id === "qwen-window" ? 2 : 1);
    return {
      intro: textIntro(item, result), image: true,
      example: h3 || qwen || klein || turbo ? {group: family + "-image", size} : undefined,
      workflow: klein || turbo ? false : undefined,
      environment: sampler ? environment(t("MiniMax H3 Image", "MiniMax H3 Image"), true).slice(0, 2) : undefined, models: imageModels[family], plugins: [],
      tutorial: h3 ? lesson(item, "MiniMax H3 Image 百科全书：如何不踩坑的生成一张 4K 超清、人像皮肤真实的高质感大图？",
        "MiniMax H3 Image: Generate a 4K Ultra-Clear, Lifelike-Skin Image Without Stepping on Any Landmines")
        : qwen ? lesson(item, "Qwen Image 2.1 百科全书：同时支持生图和编辑，效果不错，显存需求低，运行速度快，值得一用！",
          "Qwen Image 2.1: Handles Both Generation and Editing, Solid Results, Low VRAM, Fast Sampling")
        : klein ? lesson(item, "Flux3 Klein 百科全书：与 Qwen Image 2.1 同赛道的性价比生图和编辑模型，到底应该选谁？",
          "FLUX3 Image Klein: A Cost-Effective Text-to-Image & Editing Model in the Same Lane as Qwen Image 2.1")
        : lesson(item, 'Krea-2 百科全书：三十分钟了解这个速度快、"AI味"淡、生态繁荣的生图模型',
          "Krea-2 Encyclopedia: 30 Min to Understand This Fast, Subtle, Ecosystem-Rich Image Generation Model"),
      run: klein ? t("点击「运行」。TextGenerate 会先扩写上方的短提示词，再生成图片。无需上传参考图。",
        "Click Run. TextGenerate expands the short prompt before the image is generated. No reference image is needed.")
        : t("点击右上角「运行」。工作流已设好原图的尺寸和种子。", "Click Run in the top right. The original size and seed are set for you."),
      settings: size + " · " + sampling + " · Seed " + seed,
      find: h3 || qwen ? undefined : t("查看文件名以 " + id + " 开头的 PNG。", "Look for the PNG starting with " + id + "."),
      tweakTitle: t("跑通后，修改画面", "Customize the image"),
      tweaks: [
        change("修改提示词", "Edit the prompt",
          t("在 " + node + " 节点中修改画面描述。", "Edit the description in " + node + ".")),
        change("修改图片尺寸", "Change image size", t("在 " + dimensions + " 里调整宽度和高度。原图为 " + size + "。",
          "Set width and height in " + dimensions + ". Original size: " + size + "."))
      ],
      faq: [
        question("为什么图片和示例有差别？", "Why does my image look different?",
          t("请核对模型版本、尺寸和 " + seedNode + " 里的种子 " + seed + "。更改分辨率也会改变构图。",
            "Check model versions, dimensions and the " + seedNode + " seed (" + seed + "). A different resolution can change the composition.")),
        question("生成时显存不足怎么办？", "Running out of VRAM?",
          t("保持原图比例，同时调低宽度和高度，再运行一次。", "Reduce both dimensions while keeping the same aspect ratio."))
      ]
    };
  }
  const ltxModel = (path, stem, role) => {
    const name = stem + ".safetensors";
    return {name, path, role, url: "https://huggingface.co/Lightricks/LTX-2.5/resolve/main/" + path + "/" + name};
  };
  const ltxModels = [
    ltxModel("diffusion_models", "ltx-2.5-22b-distilled-transformer-comfy-int8-convrot", t("蒸馏模型", "Distilled model")),
    ltxModel("text_encoders", "gemma4-12b-with-proj-ltx-2.5-comfy-int8-convrot", encoder),
    ltxModel("vae", "ltx-2.5-video-vae-bf16", t("视频 VAE", "Video VAE")),
    ltxModel("vae", "ltx-2.5-audio-vae-bf16", t("音频 VAE", "Audio VAE")),
    ltxModel("latent_upscale_models", "ltx-2.5-latent-spatial-upscaler-x2-bf16-1.0", t("空间放大", "Spatial upscaler"))
  ];
  const ltxVideos = {
    "ltx-dragon": [10, 13275519, 428242, t("一段小龙把饼干洒在桌上的 3D 动画", "a 3D animation of a baby dragon spilling cookies on the counter")],
    "ltx-moon": [5, 62031017, 2001000, t("一段小羊在月球上蹦跳、呼气让头盔起雾的动画", "an animation of a lamb bouncing on the Moon and fogging up its visor")],
    "ltx-manta": [20, 62186017, 2006000, t("一段潜水员与蝠鲼在水下相遇的长镜头", "a continuous underwater shot of a diver meeting a manta ray")]
  };
  function ltxVideo(id, item) {
    const [seconds, first, second, result] = ltxVideos[id];
    const [width, height] = item.ratio.split("/").map(Number);
    const size = width + " × " + height;
    const initial = width / 2 + " × " + height / 2;
    return {
      intro: textIntro(item, result), workflow: false, example: {group: "ltx-text", size, seconds},
      models: ltxModels, plugins: [base.plugins[2], {name: "ComfyMath", url: "https://github.com/evanspearman/ComfyMath"}],
      tutorial: lesson(item, "LTX 2.5 百科全书：四十分钟全面了解模型的优缺点，对比 MiniMax H3 理解视频生成真正需求",
        "LTX 2.5: deep dive into the model, its strengths and weaknesses, and what video generation needs"),
      run: t("直接点击「运行」。先以 " + initial + " 采样 8 步，再放大两倍采样 3 步。两个 RandomNoise 节点的种子已固定。",
        "Click Run. The workflow samples for 8 steps at " + initial + ", then doubles the resolution for 3 more steps. Both RandomNoise seeds are fixed."),
      settings: size + " · " + seconds + " s · 24 fps · Seed 1 " + first + " · Seed 2 " + second,
      output: "ltx-2.5", find: t("打开文件名以 " + id + " 开头、带 audio 的 MP4。", "Open the MP4 starting with " + id + " and ending in audio.mp4."),
      tweaks: [
        change("修改画面和声音", "Change the scene and audio", t("在正向 CLIP Text Encode 节点中修改动作、镜头和声音描述。", "Edit the action, camera movement and audio cues in the positive CLIP Text Encode node.")),
        change("修改时长", "Change the duration", t("在 Duration 节点填写秒数。工作流会自动计算帧数。", "Enter seconds in Duration. The frame count adjusts automatically."))
      ],
      faq: [question("为什么只有画面没有声音？", "Why is there no sound?",
        t("先打开带 audio 的文件。若没有这个文件，检查音频 VAE 和 Video Combine 的 audio 连线。", "Open the file marked audio. If it is missing, check the audio VAE and the audio connection on Video Combine."))],
      tweakTitle: t("跑通后，修改视频", "Customize the video"),
    };
  }
  const movies = {
    "h3-catfish": ["544 × 960", 15, 77, t("一段从浅滩捧起水墨小猫鱼的动画", "an ink-wash animation of a tiny catfish scooped out of the shallows")],
    "h3-miki": ["960 × 544", 15, 77, t("一段用剪贴画和翻页效果介绍 MIKI 的短片", "a character trailer for MIKI with collage and page turns")],
    "h3-kungfu": ["960 × 544", 10, 77, t("一段红披风小猫在月下屋顶练武的水墨动画", "an ink-wash animation of a cat practicing kung fu under the moon")],
    "h3-dinner": ["480 × 864", 15, 108, t("用两张餐桌正反打参考图，生成小猫和爸爸吃饭时的对话", "use two views of the dinner table to animate a conversation between a kitten and its dad")],
    "h3-durian": ["736 × 1152", 10, 77, t("用一张黑裙人像作首帧，让女孩从栏杆上跃起接住榴莲", "animate a portrait so the woman leaps from the railing to catch a durian")],
    "h3-book": ["960 × 544", 5, 77, t("一段让插画侦探走出书页的动画", "an animation of a tiny detective walking off a book page")],
    "h3-ink": ["960 × 544", 5, 77, t("一段红披风小猫在屋脊上腾跃的水墨动画", "an ink-wash animation of a caped cat leaping across a rooftop")],
    "h3-koi": ["960 × 544", 5, 77, t("一段锦鲤从玻璃窗游向咖啡杯的特效视频", "a video of a koi swimming from a windowpane to a coffee cup")],
    "h3-candy": ["960 × 544", 15, 350, t("一段一镜到底的 3D 乐园动画", "a continuous 3D fly-through of a candy-themed amusement park")],
    "h3-egg": ["544 × 960", 8, 1057393507776434, t("一段蛋壳里长出微缩城市的特效视频", "a video of a miniature city emerging from an eggshell")]
  };
  const inputFiles = (id, labels, ext = ".jpg") => getFiles(id, labels.map((label, i) => {
    const path = "recipe/inputs/" + id + "-" + (i + 1);
    return [label, path + ext, path + ".webp"];
  }));
  const movieNotes = {
    "h3-kungfu": t("原片使用了在线扩写。这里保留原始短提示词，可直接运行，动作和笔触会有差别。", "The original used online prompt expansion. Run the included short prompt directly. Motion and brushwork will vary."),
    "h3-durian": t("在 Load Image 里确认首帧人像，保留提示词并点击「运行」。", "Check the starting portrait in Load Image, keep the prompt and click Run."),
    "h3-dinner": t("确认第 1 张图是小猫正面，第 2 张是爸爸正面，点击「运行」。", "Check that the first image faces the kitten and the second faces Dad. Click Run.")
  };
  function movie(id, item) {
    const [size, seconds, seed, result] = movies[id];
    const pair = id === "h3-dinner", first = id === "h3-durian";
    const inputs = pair ? [t("小猫正面", "Kitten view"), t("爸爸正面", "Dad view")]
      : first ? [t("首帧图片", "First frame")] : [];
    const group = first ? "h3-first" : pair || id === "h3-ink" ? null : "h3-text";
    return {
      intro: inputs.length ? recipeIntro(item.zh.sub, result.zh, result.en) : textIntro(item, result),
      example: group ? {group, size, seconds} : undefined,
      firstFrame: first, thumbPosition: id === "h3-catfish" ? "50% 60%" : id === "h3-durian" ? "50% 15%" : undefined,
      files: inputFiles(id, inputs, first ? ".png" : ".jpg"),
      models: h3Video(pair), plugins: [base.plugins[2]],
      tutorial: lesson(item, "MiniMax H3 百科全书：强大的模型往往只需要最朴素的标题",
        "Minimax H3 Encyclopedia: Powerful Models Often Need Only the Plainest Titles"),
      run: movieNotes[id] || (id === "h3-ink"
        ? t("工作流内置了水墨猫的扩写提示词，跳过在线扩写，直接点击「运行」。动作和笔触可能与示例不同。", "The expanded prompt is included, so no online prompt generator is needed. Click Run. The motion and brushwork may vary.")
        : t("提示词已写入工作流。点击「运行」，等待画面和声音合成为视频。", "The prompt is ready. Click Run and wait for the video and sound to be combined.")),
      settings: size + " · " + seconds + " s · 24 fps · 20 steps · Seed " + seed,
      output: "MiniMax_H3",
      find: t("打开文件名带 audio 的 MP4。", "Open the MP4 marked audio."),
      tweakTitle: t("跑通后，调整视频", "Customize the video"),
      tweaks: [
        change("修改画面和声音", "Change the picture and sound", t("在 Text String (User Prompt) 里修改场景、动作和环境声描述。", "Edit the scene, motion and sound cues in Text String (User Prompt).")),
        ...(inputs.length ? [change("换图", "Change the input", t("在 Load Image 中选择新图，按原图顺序更新提示词中的人物描述。", "Select new images in Load Image and update the descriptions in the same order."))] : []),
        change("修改尺寸和时长", "Change size and duration", t("在 width 和 height 中修改宽高，在 Float (duration) 中填写秒数。", "Edit width and height, then enter seconds in Float (duration)."))
      ],
      faq: [question("为什么导出的视频没有声音？", "Why is the video silent?",
        t("请先打开带 audio 的版本。如果只有无声文件，检查音频 VAE 和 Video Combine 的 audio 连线。",
          "Open the file marked audio. If only the silent file exists, check the audio VAE and the audio input on Video Combine.")),
        question("生成太慢或显存不足怎么办？", "Slow generation or out of memory?",
          t("先缩短时长，或按原比例调低宽高。", "Try a shorter clip or lower the resolution while keeping the aspect ratio."))]
    };
  }

  function classroomGuide(id, item) {
    const role = [t("白猫同学", "Kitten"), t("戴帽子的小羊", "Lamb"), t("橘猫老师", "Teacher")];
    const inputs = role.flatMap(({zh, en}, i) => {
      const stem = "recipe/inputs/" + id + "-" + (i + 1);
      return [[t(zh + " · 参考图", en + " · image"), stem + ".jpg"],
        [t(zh + " · 声线", en + " · voice"), stem + ".wav", stem + ".jpg"]];
    });
    const [model, clip, audio] = h3Video(true);
    const models = [model, clip, audio,
      h3("vae", "minimax_h3_video_vae_int8_convrot", t("视频 VAE", "Video VAE"), 2811065184),
      h3("loras", "pika_h3_flex_ref2va_v1_bf16", t("一采 LoRA", "First pass LoRA"), 1956172304),
      {name: "TaoMate-H3-3step-ComfyUI.safetensors", role: t("二采 LoRA", "Second pass LoRA"), path: "loras",
        bytes: 1240539224, url: "https://huggingface.co/CZMartin22/TaoMate-H3-3step-ComfyUI/resolve/main/TaoMate-H3-3step-ComfyUI.safetensors"},
      {name: "minimax_h3_latent_upscaler_3d_conv_v1_fp16.safetensors", role: t("放大模型", "Upscaler"), path: "latent_upscale_models",
        bytes: 690592672, url: "https://huggingface.co/LBH-123-AI/Minimax_h3_latent_Upscaler/resolve/main/minimax_h3_latent_upscaler_3d_conv_v1/minimax_h3_latent_upscaler_3d_conv_v1_fp16.safetensors"}
    ];
    const setup = environment(t("MiniMax H3", "MiniMax H3"), false).slice(0, 2);
    setup[0] = {...setup[0], summary: t("确认 Mie Tela 和 Video Helper Suite 已安装。", "Check that Mie Tela and Video Helper Suite are installed.")};
    return {
      intro: t("用 Mie Tela 在 ComfyUI 里运行 MiniMax H3，给三位角色分别配上参考图和声音，做一段教室里的对白短剧。",
        "Pair three characters with their voices in Mie Tela and use MiniMax H3 to create a short classroom comedy in ComfyUI."),
      environment: setup, files: getFiles(id, inputs), models,
      plugins: [{name: "ComfyUI-Mie-Tela", url: "https://github.com/MieMieeeee/ComfyUI-Mie-Tela"}, base.plugins[2]],
      tutorial: lesson(item, "Tela × ComfyUI V2 · 多音频参考、注意力优化、实时预览", "Tela × ComfyUI V2 · Multiple Audio References, Attention Optimization and Live Preview"),
      run: t("第一次使用先在采样节点点 Update Tela，准备好运行时。核对三组图像和音频的编号，再点「运行」。先生成对白和画面，再放大画面并合成原声。",
        "On first use, click Update Tela in the sampler to set up the runtime. Match each image to its numbered audio file, then click Run. The second pass upscales the picture and keeps the first pass audio."),
      settings: "864 × 480 → 1280 × 704 · 24 fps · Pika 6 + Euler 3 · Seed 77",
      output: "tela", find: t("打开文件名以 ref2va 开头、带 audio 的 MP4。", "Open the ref2va MP4 marked audio."),
      tweakTitle: t("换角色或改对白", "Change the cast or dialogue"),
      tweaks: [
        change("更换角色", "Replace a character", t("左侧 01 是白猫，02 是小羊，03 是老师。成对更换图片和音频，并修改提示词里的对应外貌。", "01 is the kitten, 02 the lamb and 03 the teacher. Replace each image and voice together and update the appearance in the prompt.")),
        change("修改台词", "Edit the lines", t("在多行文本框中替换 [Chinese] 后的台词，保留说话人的编号。参考音频决定声线，实际对白由提示词指定。", "Edit the dialogue after [Chinese] in the multiline prompt. Keep the speaker numbers intact. Audio sets the voice, while the prompt supplies the lines."))
      ],
      faq: [
        question("为什么角色的声音串了？", "Voices swapped?", t("检查图片和音频文件末尾的数字是否一致，以及每句对白前的 Subject 编号。", "Check the number in each image and audio filename against the Subject number in the prompt.")),
        question("找不到运行时或缺少音频接口？", "Missing runtime or audio inputs?", t("更新 ComfyUI-Mie-Tela 并重启 ComfyUI，在采样节点执行 Update Tela。", "Update ComfyUI-Mie-Tela, restart ComfyUI and click Update Tela in the sampler."))
      ]
    };
  }

  function story(id, item) {
    const catFiles = lang => {
      const key = id + "-" + lang;
      return getFiles(key, [
        [t("角色参考图 1", "Character 1"), "recipe/inputs/" + key + "-37.jpg"],
        [t("角色参考图 2", "Character 2"), "recipe/inputs/" + key + "-43.jpg"]
      ], lang);
    };
    return {
      intro: recipeIntro(item.zh.sub, "根据两张角色参考图和分镜脚本生成一段有对白的动画短片",
        "turn two character references and a shot list into an animated short with dialogue"),
      files: [...catFiles("zh"), ...catFiles("en")],
      workflow: t(canvas(id + "-zh"), canvas(id + "-en")),
      models: h3Video(true), plugins: [{name: "ComfyUI-MiniMaxH3-Context-Loop", url: "https://github.com/ethanfel/ComfyUI-MiniMaxH3-Context-Loop"}],
      tutorial: lesson(item, "MiniMax H3 从想法到落地视频流程 v1.0：一个想法 => 一行文字 => 一段完整视频",
          "(Fixed)MiniMax H3 From Idea to Shippable Video v1: One Idea Becomes a Prompt, Then a Complete Video"),
      run: t("点击「运行」。工作流会按分镜依次生成两段视频，再合成带对白的成片。进度条重新开始时无需再次点击。", "Click Run once. The workflow generates each shot in turn, then joins them with dialogue. The progress bar restarts for each shot."),
      settings: "864 × 480 · Euler · 20 steps",
      output: "h3_chains\\" + id + "\\final",
      faq: [question("修改分镜后，为什么还是之前的画面？", "Why do I still see the previous take?",
        t("工作流会复用已完成的片段。修改后，给 Production Plan 的 run_name 换一个新名字，再运行。", "Completed shots can be reused. Change run_name in Production Plan before generating a new take."))],
      tweaks: [
        change("换角色", "Replace a character", t("在两个 Load Image 节点里分别更换角色图，保持 Picture 1、Picture 2 与对白顺序一致。", "Replace both Load Image inputs and keep Picture 1 and Picture 2 aligned with the dialogue.")),
        change("修改对白和动作", "Edit dialogue and motion", t("在 Production Plan 里修改对应镜头的 prompt，保留分镜结构。", "Edit each shot’s prompt in Production Plan and keep the shot structure intact."))
      ]
    };
  }
  const films = {
    "h3-summer": [t("用四段分镜从山坡上的女孩一路拍到海边的渔船", "use four shots to travel from a girl on a hill to a fishing boat at sea"), []],
    "h3-forest": [t("用七张参考图，讲一群小猫在森林里相遇的故事", "use seven references to tell the story of a woodland gathering"), [
      t("哈咪瓜", "Melon"), t("花生咪", "Peanut"), t("咪猴", "Monkey"), t("咪花森林", "Forest"),
      t("咪鹿", "Deer"), t("水咪桃", "Peach"), t("小咪蜂", "Bee")
    ]],
    "h3-family": [t("用三张角色图和一张客厅图，拍一段猫妈妈和小猫的对话", "use three character sheets and a living room to animate a conversation between a kitten and its mother"), [
      t("小猫弟弟", "Kitten"), t("猫爸爸", "Dad"), t("猫妈妈", "Mom"), t("客厅", "Living room")
    ]]
  };
  function multiShot(id, item) {
    const [action, inputs] = films[id];
    const {shots} = JSON.parse(recipePrompts[id]);
    const count = shots.length;
    const template = story(id, item);
    const note = inputs.length
      ? t("按编号核对参考图。视频 VAE 从原片的 INT8 换成了 FP16，细节可能有差别。", "Check the numbered references. This uses the FP16 video VAE in place of INT8, so details may vary. ")
      : t("此版本使用 FP16 视频 VAE，省去了原片的加速 LoRA，画面可能有差别。", "This version uses the FP16 video VAE and omits the original acceleration LoRA. Results may vary. ");
    return {
      ...template, intro: recipeIntro(item.zh.sub, action.zh, action.en),
      example: inputs.length ? {group: "h3-story", size: "864 × 480", count} : undefined,
      files: inputFiles(id, inputs.map(({zh, en}, i) => t((i + 1) + " · " + zh, (i + 1) + " · " + en))),
      heroPrompt: shots.map(({prompt}, i) => String(i + 1).padStart(2, "0") + " · " + prompt).join("\n\n"),
      workflow: false, models: h3Video(!!inputs.length),
      settings: "864 × 480 · 24 fps · 20 steps",
      run: t(note.zh + "分镜已填好。点击一次「运行」，等 " + count + " 段视频依次生成并合成。进度条会重新开始。",
        note.en + "The shot list is ready. Click Run once. The progress bar restarts as each of the " + count + " shots renders before assembly."),
      tweaks: [
        ...(inputs.length ? [change("换参考图", "Replace the references", t("按 Picture 编号更换 Load Image 里的图片，同时更新对应分镜的描述。", "Match each Load Image to its Picture number and update the shot descriptions."))] : []),
        template.tweaks[1]
      ]
    };
  }
  function motion(id, item) {
    const ref = "recipe/inputs/" + id + ".png", video = "recipe/inputs/" + id + ".mp4";
    return {
      intro: recipeIntro(item.zh.sub, "将参考视频中的手势和表情迁移到图片中的角色身上",
        "transfer gestures and facial expressions from a video to the character in your image"),
      hero: base.hero, reference: ref,
      drive: {video: "recipe/" + id + "-drive.mp4", poster: video.replace(".mp4", ".webp")},
      files: getFiles(id, [[base.hero.reference, ref], [base.hero.driving, video]]).map(file =>
        id === "scail-jade" && file.path === ref ? {...file, hint: t("取自成片首帧，复刻细节会有差异。", "First frame of the result. Details may vary.")} : file),
      tutorial: base.tutorial, models: danceModels, plugins: base.plugins,
      environment: base.environment,
      run: t("点击「运行」。这是循环工作流，视频会分段生成。进度条多次从头开始属于正常现象，无需重复点击。", "Click Run once. The loop generates the video in segments, so the progress bar restarts for each one."),
      settings: "512 × 896 · Euler · 6 steps",
      output: "SCAIL-2", find: t("优先查看文件名带 audio 的 MP4。", "Look for the MP4 marked audio."),
      faq: [
        question("为什么一运行，右上角就显示重连？", "Why does ComfyUI reconnect?",
          t("检查启动器日志。若出现 OOM，调低视频尺寸或换用显存占用更小的兼容量化模型。", "Check the launcher log. For an OOM error, lower the video resolution or use a smaller compatible quantized model.")),
        question("为什么这么慢？", "Why is it slow?", t("显存占满后，数据可能频繁在显存和内存之间交换。可以先调低宽高。", "When VRAM fills up, frequent transfers to system memory slow things down. Try reducing both dimensions."))
      ],
      tweaks: [
        change("换成自己的角色", "Change the character", t("用 Load Image 上传角色图，尽量保留完整的动作范围。", "Load a character image in Load Image with room for the full movement.")),
        change("换一段舞蹈", "Change the dance", id === "scail-jade"
          ? t("在两个 Load Video 节点中选择同一段新视频。", "Select the same new clip in both Load Video nodes.")
          : t("在 Load Video 选择新视频。用单人、身体无遮挡的片段，动作更容易对齐。", "Choose a clip in Load Video. A single dancer in clear view is easier to track.")),
        change("修改视频尺寸", "Change video size", t("修改 Int (Width) 和 Int (Height)，尽量保持参考图比例。", "Set Int (Width) and Int (Height) to match the reference aspect ratio."))
      ]
    };
  }

  function upscale(id, item) {
    const video = "recipe/inputs/" + id + ".mp4";
    return {
      intro: recipeIntro("RelayVSR", "将视频的宽高各放大 2 倍，从 736 × 736 提升至 1472 × 1472",
        "double the video’s width and height, from 736 × 736 to 1472 × 1472"),
      result: "recipe/relayvsr-result.mp4",
      hero: {driving: t("原视频", "Source"), result: t("放大 2 倍", "2× output")},
      drive: {video, poster: video.replace(".mp4", ".webp")},
      files: getFiles(id, [[t("原视频", "Source video"), video]]),
      models: relayModels, plugins: [],
      tutorial: lesson(item, "怎么放大一个视频？新出的 RelayVSR 值得试试吗，对比 RTX VSR、SeedVR2，以及 H3 和 LTX 的二次采样",
        "How to Upscale a Video? Is the RelayVSR Worth Trying? vs RTX VSR, SeedVR2, and Second-Pass Sampling"),
      run: t("点击「运行」。工作流会读取原视频，逐段放大并保存为新视频。", "Click Run. The workflow upscales the source and saves a new video."),
      output: "video-upscale", find: t("查找文件名以 relayvsr 开头的视频。", "Look for the video starting with relayvsr."),
      faq: [question("放大后看不出区别？", "Hard to spot the difference?",
        t("暂停在同一帧，按原始像素大小对比发丝和衣料边缘。网页预览会缩小成片。", "Pause at the same frame and compare hair or fabric at actual size. The web preview scales down the result."))],
      tweaks: [change("换成自己的视频", "Use your own clip", t("在 Load Video 中上传视频。保留配套的 2× 模型和 VAE。", "Upload a clip in Load Video and keep the matching 2× model and VAE."))]
    };
  }
  // Share the setup and model list, but keep files, run settings and output paths per work.
  const sharedGuides = new Map();
  const withoutCanvas = new Set([
    "h3-farm", "h3-sunhat", "h3-nodegraph", "qwen-leopard", "qwen-twilight",
    "h3-catfish", "h3-miki", "h3-kungfu", "h3-dinner", "h3-durian"
  ]);
  function register(id, item, spec) {
    const title = t(item.zh.title, item.en.title);
    const cats = id === "h3-cats";
    const files = spec.files || getFiles(id);
    const hasInput = files.some(f => !f.filename.endsWith(".json"));
    const video = cats ? t("works/h3-cats-zh.mp4", "works/h3-cats-en.mp4") : item.video?.slice(7) || "works/" + id + ".mp4";
    const clip = {
      pageId: id, workTitle: title, pageTitle: title, desc: spec.intro,
      poster: item.image.slice(7), thumbnail: item.thumbnail?.slice(7), video: spec.image ? undefined : spec.result || video,
      firstFrame: spec.firstFrame ? files[1].preview : undefined, thumbPosition: spec.thumbPosition,
      ratio: item.ratio || workRatios[item.image], reference: spec.reference,
      heroPrompt: spec.heroPrompt ?? recipePrompts[id], shots: {workflow: spec.workflow ?? (withoutCanvas.has(id) ? false : canvas(id))}, files
    };
    const status = t(item.zh.sub, item.en.sub);
    const family = id.startsWith("h3-") ? (spec.image ? "MiniMax H3 Image" : "MiniMax H3")
      : id === "relayvsr-2x" ? "RelayVSR" : item.zh.sub;
    const output = "ComfyUI\\output";
    item.recipeId = id;
    const instructions = {steps: steps(spec, hasInput), faq: spec.faq, tweaks: spec.tweaks};
    if (!clip.shots.workflow) delete instructions.steps[0].shot;
    if (spec.example) {
      const shared = sharedGuides.get(spec.example.group);
      clip.example = spec.example;
      files[0].preview = clip.poster;
      files[0].label = t("《" + title.zh + "》工作流", "Workflow for " + title.en);
      instructions.environment = spec.environment || environment(status, !spec.plugins.length);
      if (spec.output) instructions.output = output + "\\" + spec.output;
      clip.instructions = instructions;
      if (shared) {
        shared.clips.push(clip);
        return;
      }
    }
    const recipe = {
      id: (spec.example?.group || id) + "-guide", fromShowcase: true, clips: [clip], status, intro: spec.intro,
      hero: spec.hero, drive: spec.drive, drives: base.drives, installGroup: base.installGroup,
      environment: spec.environment || environment(t(family, family), !spec.plugins.length),
      shots: {...base.shots, run: "recipe/guide/run-button.png"},
      highlights: {...base.highlights, run: [[29, 29, 29, 48]]},
      models: spec.models, plugins: spec.plugins,
      downloadTitle: hasInput ? undefined : t("下载工作流和模型", "Download workflow and models"),
      runTitle: spec.image ? t("生成图片", "Generate an image") : t("生成视频", "Generate the video"),
      ...(spec.example ? {} : instructions),
      outputLabel: spec.image ? t("图片目录", "Image folder") : undefined,
      output: cats ? t(output + "\\h3_chains\\h3-cats-zh\\final", output + "\\h3_chains\\h3-cats-en\\final")
        : spec.output ? output + "\\" + spec.output : output,
      tweakTitle: spec.tweakTitle, tutorial: spec.tutorial
    };
    if (spec.models === ltxModels) {
      recipe.modelNote = t("下载前请登录 Hugging Face，在 LTX 2.5 模型主页接受访问条款。", "Sign in to Hugging Face and accept the access terms on the LTX 2.5 model page.");
    }
    if (spec.models === imageModels.klein) {
      recipe.modelNote = t("从 Hugging Face 下载前，需先登录并在模型主页接受访问条款。", "Sign in and accept the access terms on the Hugging Face model page before downloading.");
    }
    if (spec.example) sharedGuides.set(spec.example.group, recipe);
    portfolio.recipeSets.push(recipe);
  }

  for (const item of SHOWCASE_ITEMS) {
    const id = item.workId || item.image.split("/").pop().split(".")[0];
    if (images[id]) register(id, item, still(id, item));
    else if (ltxVideos[id]) register(id, item, ltxVideo(id, item));
    else if (films[id]) register(id, item, multiShot(id, item));
    else if (movies[id]) register(id, item, movie(id, item));
    else if (id === "tela-classroom") register(id, item, classroomGuide(id, item));
    else if (id === "h3-cats") register(id, item, story(id, item));
    else if (id === "relayvsr-2x") register(id, item, upscale(id, item));
    else if (id === "scail-jade") register(id, item, motion(id, item));
  }
})();
