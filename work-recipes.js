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
  const imageModels = {
    h3: [
      hf("MiniMax-H3-Image", "diffusion_models", "minimax_h3_image_pruned_int8_convrot", main, 20979314802),
      text, hf("MiniMax-H3-Image", "vae", "minimax_h3_image_vae_fp16", "VAE", 1168505312)
    ],
    qwen: [
      hf("Qwen-Image-2.1", "diffusion_models", "qwen_image_2.1_int8_convrot", main, 7256783064),
      hf("Qwen-Image-2.1", "text_encoders", "qwen3vl_8b_int8_convrot", encoder, 9350798360),
      hf("Qwen-Image-2.1", "vae", "qwen_image_2.1_vae_bf16", "VAE", 675509688)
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
    return "tutorials/" + id + ".jpg";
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
    const [family, size, seed, result] = images[id];
    const h3 = family === "h3", qwen = family === "qwen";
    const node = h3 ? "MiniMaxH3ImageConditioning" : qwen ? "TextEncodeQwenImage21" : "CLIP Text Encode";
    const sampling = "Euler · " + (h3 ? 6 : qwen ? 25 : 16) + " steps · CFG " + (qwen ? 2 : 1);
    return {
      intro: textIntro(item, result), image: true, models: imageModels[family], plugins: [],
      tutorial: h3 ? lesson(item, "MiniMax H3 Image 百科全书：如何不踩坑的生成一张 4K 超清、人像皮肤真实的高质感大图？",
        "MiniMax H3 Image: Generate a 4K Ultra-Clear, Lifelike-Skin Image Without Stepping on Any Landmines")
        : qwen ? lesson(item, "Qwen Image 2.1 百科全书：同时支持生图和编辑，效果不错，显存需求低，运行速度快，值得一用！",
          "Qwen Image 2.1: Handles Both Generation and Editing, Solid Results, Low VRAM, Fast Sampling")
        : lesson(item, 'Krea-2 百科全书：三十分钟了解这个速度快、"AI味"淡、生态繁荣的生图模型',
          "Krea-2 Encyclopedia: 30 Min to Understand This Fast, Subtle, Ecosystem-Rich Image Generation Model"),
      run: t("点击右上角「运行」。工作流已设好原图的尺寸和种子。", "Click Run in the top right. The original size and seed are set for you."),
      settings: size + " · " + sampling + " · Seed " + seed,
      find: t("查看文件名以 " + id + " 开头的 PNG。", "Look for the PNG starting with " + id + "."),
      tweakTitle: t("跑通后，修改画面", "Customize the image"),
      tweaks: [
        change("修改提示词", "Edit the prompt",
          t("在 " + node + " 节点中修改画面描述。", "Edit the description in " + node + ".")),
        change("修改图片尺寸", "Change image size", t("在 " + (h3 ? node : "Empty Latent Image") + " 里调整宽度和高度。原图为 " + size + "。",
          "Set width and height in " + (h3 ? node : "Empty Latent Image") + ". Original size: " + size + "."))
      ],
      faq: [
        question("为什么图片和示例有差别？", "Why does my image look different?",
          t("请核对模型版本、尺寸和 KSampler 里的种子 " + seed + "。更改分辨率也会改变构图。",
            "Check model versions, dimensions and the KSampler seed (" + seed + "). A different resolution can change the composition.")),
        question("生成时显存不足怎么办？", "Running out of VRAM?",
          t("保持原图比例，同时调低宽度和高度，再运行一次。", "Reduce both dimensions while keeping the same aspect ratio."))
      ]
    };
  }
  const movies = {
    "h3-koi": ["960 × 544", 5, 77, t("一段锦鲤从玻璃窗游向咖啡杯的特效视频", "a video of a koi swimming from a windowpane to a coffee cup")],
    "h3-candy": ["960 × 544", 15, 350, t("一段一镜到底的 3D 乐园动画", "a continuous 3D fly-through of a candy-themed amusement park")],
    "h3-egg": ["544 × 960", 8, 1057393507776434, t("一段蛋壳里长出微缩城市的特效视频", "a video of a miniature city emerging from an eggshell")]
  };
  function movie(id, item) {
    const [size, seconds, seed, result] = movies[id];
    return {
      intro: textIntro(item, result), models: h3Video(false), plugins: [base.plugins[2]],
      tutorial: lesson(item, "MiniMax H3 百科全书：强大的模型往往只需要最朴素的标题",
        "Minimax H3 Encyclopedia: Powerful Models Often Need Only the Plainest Titles"),
      run: t("提示词已写入工作流。点击「运行」，等待画面和声音合成为视频。", "The prompt is ready. Click Run and wait for the video and sound to be combined."),
      settings: size + " · " + seconds + " s · 24 fps · 20 steps · Seed " + seed,
      output: "MiniMax_H3",
      find: t("选择文件名以 t2v 开头、带 audio 的 MP4。", "Open the t2v MP4 with audio in the filename."),
      tweakTitle: t("跑通后，调整视频", "Customize the video"),
      tweaks: [
        change("修改画面和声音", "Change the picture and sound", t("在 Text String (User Prompt) 里修改场景、动作和环境声描述。", "Edit the scene, motion and sound cues in Text String (User Prompt).")),
        change("修改尺寸和时长", "Change size and duration", t("在 MiniMaxH3ImageToVideo 中修改宽高，在 Float (duration) 中填写秒数。", "Change dimensions in MiniMaxH3ImageToVideo and seconds in Float (duration)."))
      ],
      faq: [question("为什么导出的视频没有声音？", "Why is the video silent?",
        t("请先打开带 audio 的版本。如果只有无声文件，检查音频 VAE 和 Video Combine 的 audio 连线。",
          "Open the file marked audio. If only the silent file exists, check the audio VAE and the audio input on Video Combine.")),
        question("生成太慢或显存不足怎么办？", "Slow generation or out of memory?",
          t("先缩短时长，或按原比例调低宽高。", "Try a shorter clip or lower the resolution while keeping the aspect ratio."))]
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
  function register(id, item, spec) {
    const title = t(item.zh.title, item.en.title);
    const cats = id === "h3-cats";
    const files = spec.files || getFiles(id);
    const hasInput = files.some(f => !f.filename.endsWith(".json"));
    const video = cats ? t("works/h3-cats-zh.mp4", "works/h3-cats-en.mp4") : item.video?.slice(7) || "works/" + id + ".mp4";
    const clip = {
      pageId: id, workTitle: title, pageTitle: title, desc: spec.intro,
      poster: item.image.slice(7), video: spec.image ? undefined : spec.result || video,
      ratio: item.ratio || workRatios[item.image], reference: spec.reference,
      heroPrompt: spec.heroPrompt ?? recipePrompts[id], shots: {workflow: spec.workflow || canvas(id)}, files
    };
    const status = t(item.zh.sub, item.en.sub);
    const family = id.startsWith("h3-") ? (spec.image ? "MiniMax H3 Image" : "MiniMax H3")
      : id === "relayvsr-2x" ? "RelayVSR" : item.zh.sub;
    const output = "ComfyUI\\output";
    item.recipeId = id;
    portfolio.recipeSets.push({
      id: id + "-guide", fromShowcase: true, clips: [clip], status, intro: spec.intro,
      hero: spec.hero, drive: spec.drive, drives: base.drives, installGroup: base.installGroup,
      environment: spec.environment || environment(t(family, family), !spec.plugins.length),
      shots: {...base.shots, run: "recipe/guide/run-button.png"},
      highlights: {...base.highlights, run: [[29, 29, 29, 48]]},
      models: spec.models, plugins: spec.plugins,
      downloadTitle: hasInput ? undefined : t("下载工作流和模型", "Download workflow and models"),
      runTitle: spec.image ? t("生成图片", "Generate an image") : t("生成视频", "Generate the video"),
      steps: steps(spec, hasInput),
      outputLabel: spec.image ? t("图片目录", "Image folder") : undefined,
      output: cats ? t(output + "\\h3_chains\\h3-cats-zh\\final", output + "\\h3_chains\\h3-cats-en\\final")
        : spec.output ? output + "\\" + spec.output : output,
      faq: spec.faq, tweakTitle: spec.tweakTitle, tweaks: spec.tweaks, tutorial: spec.tutorial
    });
  }

  for (const item of SHOWCASE_ITEMS) {
    const id = item.workId || item.image.split("/").pop().split(".")[0];
    if (images[id]) register(id, item, still(id, item));
    else if (movies[id]) register(id, item, movie(id, item));
    else if (id === "h3-cats") register(id, item, story(id, item));
    else if (id === "relayvsr-2x") register(id, item, upscale(id, item));
    else if (id === "scail-jade") register(id, item, motion(id, item));
  }
})();
