(function initializeFeed(retried = false) {
  // projects.js provides only the base recipe. Keep the static page if the retry also fails.
  if (portfolio.recipeSets.length === 1) {
    const source = document.querySelector('script[src^="work-recipes.js"]');
    if (!retried && source) {
      const retry = document.createElement("script");
      retry.src = source.src;
      retry.onload = () => initializeFeed(true);
      document.head.append(retry);
    }
    return;
  }
  const feed = document.querySelector("#content");
  const lab = document.querySelector("#experiments");
  const detail = document.querySelector("#entry-page");
  const params = new URLSearchParams(location.search);
  const view = document.documentElement.dataset.view || params.get("view");
  const requested = ["minimax-h3"].includes(view) ? "tutorials" : view;
  const focusEntry = params.get("focus");
  const skipFeedIntro = skipOpener;
  feed.classList.toggle("skip-intro", skipFeedIntro);
  if (lab) lab.classList.toggle("skip-intro", skipFeedIntro);
  const pick = value => typeof value === "string" ? value : value?.[language] ?? "";
  const tr = (zh, en) => ({zh, en});
  const journalDemo = name => tr(`demos/${name}-journal`, `demos/${name}-journal-en`);
  const sections = new Map(portfolio.sections.map(section => [section.id, section]));
  // The home excerpt and the first tutorial always refer to the same episode.
  const latestTutorial = {
    demo: tr(tutorialEditions.zh[0].demo, tutorialEditions.en[0].demo),
    caption: tr(tutorialEditions.zh[0].caption, tutorialEditions.en[0].caption)
  };
  const { worksPage } = portfolio;
  const comfy = sections.get("comfyui");
  const launcher = comfy.feature;
  const products = sections.get("apps").projects;
  const app = products.find(item => item.id === "app");
  const apps = [app, ...products.filter(item => item !== app)];
  let selectedApp = apps.find(item => location.hash === "#feed-" + item.id
    || (location.hash === "#content" && focusEntry === item.id)) ?? apps[0];
  // Only the isolated loopback server supplies this marker. Static pages keep the product link.
  const previewClaims = location.origin === "http://127.0.0.1:47831"
    && document.querySelector('meta[name="demo-claim"]')?.content === "/offer/";
  const skill = sections.get("skills").projects[0];
  const templates = sections.get("templates").projects[0];
  const creative = new Map(sections.get("creative").projects.map(item => [item.visual, item]));
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  // A topic connects an existing bilingual lesson and its independent recipes.
  const imageTopic = {
    id: "h3-image", hidden: true, kind: "topic",
    title: "MiniMax H3 Image",
    desc: tr("MiniMax H3 Image 基于 MiniMax H3 的骨干网络和编码器训练，用一套模型权重就能完成文生图、图像编辑和参考生成，支持原生 4K 输出。本期介绍模型选择、采样方法和提示词写法，并演示单图编辑与多图参考。",
      "MiniMax H3 Image uses the backbone and encoder of MiniMax H3. One set of weights supports text-to-image generation, editing and reference-based generation, with native 4K output. This tutorial covers model selection, sampling, prompts, single-image edits and multiple references."),
    guide: portfolio.recipeSets.find(group => group.id === "h3-image-guide"),
    setup: [
      [tr("版本与插件", "Requirements"),
        tr("请使用 ComfyUI 0.45.0 或更高版本。文生图基础版、单图编辑和多图换装需要 rgthree-comfy 和 ComfyUI-Crystools。文生图 EasyFix 版只需安装 h3-image-easyfix。",
          "Use ComfyUI 0.45.0 or later. Install rgthree-comfy and ComfyUI-Crystools for the standard workflows. The EasyFix variant only needs h3-image-easyfix.")],
      [tr("提示词增强", "Prompt expansion"),
        tr("基础工作流默认关闭提示词增强。直接写提示词时，模型清单里的三个文件就够了。启用增强前，另将 qwen3.5_9b_w4a8_gptq.safetensors 放入 ComfyUI/models/text_encoders。",
          "Expansion is off by default. The three listed models are enough for manual prompts. To enable expansion, also put qwen3.5_9b_w4a8_gptq.safetensors in ComfyUI/models/text_encoders.")]
    ],
    flows: [
      {
        id: "text", label: tr("文生图", "Text to image"),
        title: tr("基础版和 EasyFix 怎么选？", "Standard or EasyFix?"),
        body: tr("两版用了相同的提示词和种子，画质接近。这组人像里，EasyFix 的肤色更亮。第一次用，推荐把基础版拖进 ComfyUI 直接运行。想微调加噪方式，再试 EasyFix。",
          "Both portraits use the same prompt and seed. Detail is similar, but EasyFix gives this portrait a brighter complexion. Start by dragging the standard workflow into ComfyUI. Try EasyFix for finer control over how noise is added."),
        pictures: [["text", tr("基础版 · LCM", "Standard · LCM")], ["easyfix", "EasyFix · RNmid"]],
        files: [["text.json", tr("下载基础版", "Standard JSON")], ["easyfix.json", tr("下载 EasyFix 版", "EasyFix JSON")]]
      },
      {
        id: "edit", label: tr("单图编辑", "Edit an image"),
        title: tr("一张原图，四种改法", "One photo, four edits"),
        body: tr("把原图放入 ComfyUI/input，运行工作流，默认会把白裙改成蓝色。切换右图，复制对应指令到 user_prompt 就能试其他效果。",
          "Save the photo to ComfyUI/input. The workflow turns the dress blue by default. Browse the edits and paste the matching instruction into user_prompt."),
        pictures: [["edit-1", tr("原图", "Original")]],
        slides: [
          ["edit", tr("白裙改蓝色", "Blue dress"), tr("将人物的衣服颜色换成蓝色", "Change the color of the person’s clothes to blue.")],
          ["edit-hat", tr("加一顶草帽", "Straw hat"), tr("给 <Picture 1> 中人物的头上加一顶帽子，其余保持不变。", "Add a hat to the person in <Picture 1>. Keep everything else unchanged.")],
          ["edit-lotus", tr("背景换成荷塘", "Lotus pond"), tr("把 <Picture 1> 的背景换成荷塘，其余保持不变。", "Change the background in <Picture 1> to a lotus pond. Keep everything else unchanged.")],
          ["edit-anime", tr("转为动漫风格", "Anime style"), tr("把 <Picture 1> 转换成动漫风格，保持人物姿势和场景构图不变。", "Turn <Picture 1> into an anime illustration. Keep the pose and composition unchanged.")]
        ],
        files: [["edit.json", tr("下载工作流", "Workflow JSON")],
          ["edit-1.png", tr("下载原图", "Original PNG"), "z-image-turbo-720x1280-20260923_185758_381285.png"]]
      },
      {
        id: "outfit", label: tr("多图换装", "Try-on"),
        title: tr("给照片中的人物换一套穿搭", "Dress the person in a new outfit"),
        body: tr("提示词里写了“在街上走”，所以换装后场景和姿势也变了。将 8 张原图解压到 ComfyUI/input，运行工作流。换素材时，按原顺序放入人物和服饰。",
          "The prompt asks her to walk down a street, so both the setting and pose change. Extract the eight images to ComfyUI/input and run the workflow. Keep the same input order when swapping in your own photos."),
        garments: tr(["开衫", "衬衫", "领带", "半身裙", "连裤袜", "乐福鞋", "挎包"],
          ["Cardigan", "Shirt", "Tie", "Skirt", "Tights", "Loafers", "Bag"]),
        pictures: [["outfit-1", tr("人物原图", "Original")], ["outfit", tr("换装后", "Try-on result")]],
        files: [["outfit.json", tr("下载工作流", "Workflow JSON")], ["outfit.zip", tr("8 张原图 · ZIP", "8 inputs · ZIP")]]
      }
    ],
    notes: [
      [tr("采样器", "Sampler"),
        tr("这次测试中，LCM 生成的画面比模板默认的 Euler 更干净。基础版已选好 LCM。",
          "In my tests, LCM produced cleaner images than the template’s default Euler sampler. The standard workflow already uses LCM.")],
      [tr("输出尺寸", "Output size"),
        tr("建议从 400 万像素起步，方图可用 2048 × 2048。需要小图时，先生成大图再缩小。",
          "Start at 4 megapixels, such as 2048 × 2048 for a square image. For smaller sizes, generate first and downscale afterward.")],
      [tr("参考图", "Input quality"),
        tr("编辑图片时尽量用清晰的原图。把参考图缩得太小，衣服纹理和五官细节容易丢失。",
          "Use a sharp original for edits. Small inputs can lose fabric texture and facial detail.")],
      [tr("画面文字", "Lettering"),
        tr("如果画面里有店铺招牌或标题栏，用引号写出上面的具体文字，减少乱码。",
          "For shop signs or headings, quote the exact words you want to reduce garbled text.")],
      [tr("多图换装", "Multiple images"),
        tr("自动扩写可能认错服饰。这组换装关闭了提示词增强，手动写清穿搭顺序，例如“图 2 的开衫穿在图 3 的白衬衫外面”。",
          "Prompt expansion can misidentify garments. I left it off for this example and described the layers explicitly, such as “Wear the cardigan from image 2 over the white shirt from image 3.”")]
    ]
  };

  const motionTopic = {
    id: portfolio.scailRecipe.id, kind: "topic", hidden: true,
    guide: {
      ...portfolio.scailRecipe,
      modelFolders: {
        "wan2.1_14B_SCAIL_2_fp8_scaled.safetensors": "SCAIL-2",
        "wan2.1_SCAIL_2_DPO_lora_bf16.safetensors": "Scail-2",
        "lightx2v_I2V_14B_480p_cfg_step_distill_rank64_bf16.safetensors": "Wan2.1",
        "umt5_xxl_fp8_e4m3fn_scaled.safetensors": "Wan",
        "wan_2.1_vae.safetensors": "Wan"
      },
      get models() { return portfolio.recipeSets.find(item => item.id === "scail-jade-guide").models; }
    },
    title: tr("SCAIL-2", "SCAIL-2"),
    desc: tr("SCAIL-2 是用于动作迁移和角色替换的开源视频模型。本期从模型下载和 ComfyUI 环境配置讲起，通过单人和多人案例对比两种模式的效果，讲解关键参数，并演示如何用循环工作流转绘分钟级视频。",
      "SCAIL-2 is an open-source video model for motion transfer and character replacement. This tutorial covers model downloads and ComfyUI setup, compares both modes in solo and group scenes, and demonstrates key settings and a loop workflow for longer videos."),
    setup: [
      [tr("版本与插件", "Requirements"),
        tr("本期使用的 ComfyUI 需包含 WanSCAILToVideo 和 SAM3_VideoTrack 节点。两份工作流都需要 KJNodes、VideoHelperSuite 和 rgthree-comfy，角色替换还需 MieNodes。",
          "Use a ComfyUI build with WanSCAILToVideo and SAM3_VideoTrack. Both workflows require KJNodes, VideoHelperSuite and rgthree-comfy. Install MieNodes for replacement as well.")],
      [tr("主模型", "Base model"), tr("两份工作流都使用 SCAIL-2 的 FP8 版本。", "Both workflows use SCAIL-2 FP8.")]
    ],
    flows: [
      {
        id: "transfer", label: tr("动作迁移", "Motion transfer"),
        title: tr("让狐狸耳朵女生跳手势舞", "Teach the fox-eared girl a hand dance"),
        body: tr("只借用视频里的动作。狐狸耳朵女生跟着白衣女生挥手、比心，人物造型和背景都沿用参考图。",
          "Only the motion comes from the video. The girl with fox ears waves and makes a heart with her hands, keeping the outfit and background from the photo."),
        ref: "tutorials/scail-2/fox-ref.webp", driver: "gesture", result: "fox",
        files: [["tutorials/scail-2/gesture.json", tr("下载工作流", "Workflow"), "scail-transfer.json"],
          ["tutorials/scail-2/fox.png", tr("原图", "Image"), "z-image-720x1280-20260131_204749_015674.png"],
          ["tutorials/scail-2/gesture-input.mp4", tr("驱动视频", "Video"), "scail-2_00101-audio.mp4"]]
      },
      {
        id: "replace", label: tr("角色替换", "Replacement"),
        title: tr("把舞者换成戴草帽的女生", "Swap in the woman in the straw hat"),
        body: tr("保留原视频的林荫道和舞蹈动作，把舞者换成参考图中戴草帽、穿薄荷绿连衣裙的女生。工作流已开启 Replace Mode。",
          "Keep the tree-lined path and dance moves from the video, and bring in the woman in the straw hat and mint green dress. Replace Mode is already on."),
        ref: "tutorials/scail-2/hat-ref.webp", driver: "path", result: "hat",
        files: [["tutorials/scail-2/single.json", tr("下载工作流", "Workflow"), "scail-replace.json"],
          ["tutorials/scail-2/straw-hat.png", tr("原图", "Image"), "straw-hat.png"],
          ["tutorials/scail-2/path-input.mp4", tr("驱动视频", "Video"), "scail-2_00107-audio.mp4"]]
      }
    ],
    notes: [
      [tr("蒙版底色", "Mask backgrounds"), tr("动作迁移时，参考图蒙版是白底，驱动视频蒙版是黑底。开启 Replace Mode 后正好相反，这样才能保留视频里的林荫道。",
        "For motion transfer, the photo mask has a white background and the video mask has a black one. Replace Mode reverses them to keep the tree-lined path from the video.")],
      [tr("单人跟踪", "Solo tracking"), tr("手势舞很稳定，max_objects 用 1 就够了。换视频建议先用 4，SAM3 误识别的对象也会占用名额，设得太小容易跟丢。",
        "The hand dance is steady enough for max_objects to be 1. SAM3 counts objects across the whole clip. Try 4 for a new video, even with one dancer, so a false detection is less likely to disrupt tracking.")],
      [tr("角色替换", "Describing the scene"), tr("正向提示词直接描述成片，比如“戴草帽、穿薄荷绿连衣裙的女生在林荫道上跳舞”。别写成“把舞者换成草帽女生”。",
        "Describe the final shot in the positive prompt. Try “A woman in a straw hat and mint green dress dances on a tree-lined path.” Avoid commands like “Replace the dancer with the woman in the hat.”")],
      [tr("配饰漏选", "Missing accessories"), tr("换角色时，先看参考图的蒙版有没有漏掉配饰。比如小白熊的围巾没选上，就把 Prompt-Image 里的 bear 改成 bear wearing scarf。",
        "Check the reference mask for missing accessories. If the bear’s scarf is missing, change “bear” to “bear wearing scarf” in Prompt-Image.")],
      [tr("多人对应", "Matching dancers"), tr("做教程里的双猫跳舞时，把参考图和驱动视频的 max_objects 都调到至少 2，再将 sort_by 设为 left_to_right。检查两边的蒙版，确保左边都是蓝色，右边都是红色。",
        "For the two dancing cats, set max_objects to at least 2 for both the photo and video. Set sort_by to left_to_right and check that both masks show blue on the left and red on the right.")]
    ]
  };
  const recipeFor = page => portfolio.recipeSets.find(group => group.clips.some(clip => clip.pageId === page));
  const textVideo = recipeFor("h3-kungfu");
  const refVideo = recipeFor("h3-dinner");
  const classroom = recipeFor("tela-classroom");
  const workflowLabel = tr("下载工作流", "Workflow");
  const videoTopic = {
    id: "h3-video", title: "MiniMax H3", hidden: true, kind: "topic", film: true,
    desc: tr("MiniMax H3 是一款可以在消费级显卡上本地运行的开源视频生成模型。本期介绍如何根据显存选择模型，演示文生视频、图生视频、首尾帧过渡和全能参考，讲解提示词写法，并对比不同参数和加速方案。",
      "MiniMax H3 is an open-source video model that runs locally on consumer GPUs. This tutorial covers model selection by VRAM, text-to-video, image-to-video, first-to-last-frame transitions and full reference. It also explains prompting and compares settings and acceleration methods."),
    setup: [
      [tr("所需节点", "Nodes"), tr("使用带有 MiniMax H3 节点的 ComfyUI，安装 VideoHelperSuite 合成音画。示例已填好提示词，无需连接在线扩写服务。",
        "Use ComfyUI with MiniMax H3 nodes and install VideoHelperSuite to combine video and audio. The prompts are included and run offline.")],
      [tr("放置素材", "Inputs"), tr("原图放入 ComfyUI/input。压缩包请先解压，保留图片文件名，再拖入 JSON 运行。",
        "Extract any ZIP first. Keep the original filenames, place the images in ComfyUI/input and drag the JSON into ComfyUI.")]
    ],
    flows: [
      {id:"text-video", label:tr("文生视频","Text"), title:tr("月下屋顶，水墨小猫练武","A kitten practices kung fu by moonlight"),
        body:tr("从“一只水墨风格的小猫穿着红色披风在屋顶表演武术”开始。原片用过在线扩写，下载版保留短提示词，动作和笔触会有差别。",
          "A short description sets the character, style and action. The original used online expansion. The download uses the short prompt, so movement and brushwork will vary."),
        film:"works/h3-kungfu", preview:"works/h3-kungfu-preview", models:textVideo.models, files:[["recipe/h3-kungfu.json", workflowLabel]]},
      {id:"portrait", label:tr("图生视频","Image"), title:tr("让黑裙女孩跃下栏杆","From a still portrait to a leap"),
        body:tr("用原图定下第一个镜头。人物和场景已经在图里，提示词重点写接下来的动作与运镜，看看她是怎么从栏杆上跳下来的。",
          "The photo sets the opening frame. Focus the prompt on what happens next, from the camera moving in to the woman jumping off the railing."),
        film:"tutorials/h3-video/portrait", tall:true, models:textVideo.models,
        inputs:[["recipe/inputs/h3-durian-1",tr("首帧","First frame")]],
        files:[["recipe/h3-durian.json",workflowLabel],["recipe/inputs/h3-durian-1.png",tr("下载原图","Photo")]]},
      {id:"frames", label:tr("首尾帧","Keyframes"), title:tr("从花丛中醒来","Waking among the flowers"),
        body:tr("同一个女孩，两种姿势。把熟睡的画面放在首帧，坐起微笑的画面放在尾帧，让模型用一个连续镜头补出中间的动作。",
          "Use the sleeping pose as the first frame and the smiling pose as the last. A single continuous shot lets the model fill in the motion between them."),
        film:"tutorials/h3-video/flowers", models:textVideo.models,
        inputs:[["tutorials/h3-video/h3-start",tr("首帧","First frame")],["tutorials/h3-video/h3-end",tr("尾帧","Last frame")]],
        files:[["tutorials/h3-video/h3-frames.json",workflowLabel],["tutorials/h3-video/h3-frames.zip",tr("首尾帧原图","Both images")]]},
      {id:"reference", label:tr("参考生视频","References"), title:tr("餐桌上的猫咪小剧场","Dinner with Dad"),
        body:tr("两张参考图分别给出小猫和爸爸的正面视角。打开声音，看看镜头怎样跟着说话的角色切换。这里的两张图不限定开头和结尾。",
          "Each photo shows one speaker across the table. Listen for the cuts between the kitten and Dad. The photos guide the scene without fixing the first or last frame."),
        film:"tutorials/h3-video/dinner", tall:true, sound:true, models:refVideo.models,
        inputs:[["recipe/inputs/h3-dinner-1",tr("小猫","Kitten")],["recipe/inputs/h3-dinner-2",tr("爸爸","Dad")]],
        files:[["recipe/h3-dinner.json",workflowLabel],["tutorials/h3-video/h3-dinner.zip",tr("两张参考图","Both photos")]]},
    ],
    notes: [
      [tr("选主模型","Model choice"),tr("文生视频、图生视频和首尾帧用 FL2VA。想参考角色或场景，又想自由安排镜头，用 Ref2VA。","Use FL2VA for text, a starting image or two keyframes. Choose Ref2VA to reuse characters or settings with new camera angles.")],
      [tr("首尾帧过渡","Transitions"),tr("先把两张图调整到相同比例。提示词写清人物的动作和光影变化，避免中途切镜打断过渡。","Match the aspect ratios. Describe how the pose and light change, and avoid cuts that interrupt the transition.")],
      [tr("参考图顺序","Reference order"),tr("餐桌示例里，第一张是小猫，第二张是爸爸。替换图片后，记得一起修改提示词里的角色、图片编号和台词。","The kitten is picture 1 and Dad is picture 2. When changing photos, update the character descriptions, picture numbers and dialogue together.")],
      [tr("声音输出","Audio"),tr("工作流会分别解码画面和声音。输出目录里有两份视频时，打开文件名带 audio 的那份。","Video and audio are decoded separately. If two videos appear, open the one with audio in its filename.")]
    ],
    guide: {...textVideo, clips: portfolio.recipeSets
      .filter(group => group.tutorial?.url.zh === textVideo.tutorial.url.zh)
      .flatMap(group => group.clips)
      .filter(clip => clip.video && !["h3-kungfu", "h3-dinner", "h3-durian", "h3-ink"].includes(clip.pageId))},
  };
  const [refModel, encoder, audioVae, videoVae, refLora, , upscaler] = classroom.models;
  const flModels = [textVideo.models[0], encoder, audioVae, videoVae, {
    ...refLora, name:refLora.name.replace("ref2va","fl2va"), url:refLora.url.replace("ref2va","fl2va")
  }];
  const telaTopic = {
    id:"tela", title:"ComfyUI Tela", hidden:true, kind:"topic", film:true, guide:classroom,
    series:[
      {id:"budget", video:tr("BV1CDCgzcEHv","NV93OD3LEsg"), name:tr("安装插件，用低显存显卡运行 MiniMax H3","Set up Tela and run MiniMax H3 with limited VRAM")},
      {id:"voices", video:tr("BV1tJCFzrEoU","CyyQUMOqUro"), name:tr("多音频参考、实时预览与显存设置","Multiple audio references, live previews and VRAM settings")},
      {id:"upscale", video:tr("BV16wUAzEEkV","pDAgbCgXZ3w"), name:tr("原生放大、视频续接与 H3 Image","Native upscaling, video continuation and H3 Image")},
      {id:"refmod", video:tr("BV1VJUUzeEUK","_NK0Ny_sjD0"), name:tr("RefMod 角色复用、视频换角与放大","Reuse characters with RefMod, swap actors and upscale video")}
    ],
    desc:tr("Tela 是专为 MiniMax H3 设计的独立 C++/CUDA 推理引擎，能降低显存占用、加快采样。ComfyUI-Mie-Tela 插件可直接使用已有的 H3 模型和 LoRA，支持多音频参考、原生放大、视频续接和 RefMod 角色复用。",
      "Tela is a standalone C++/CUDA inference engine for MiniMax H3 that reduces VRAM use and speeds up sampling. ComfyUI-Mie-Tela works with existing H3 models and LoRAs and supports multiple audio references, native upscaling, video continuation and character reuse with RefMod."),
    setup:[
      [tr("插件安装","Installation"),tr("安装 ComfyUI-Mie-Tela 和 VideoHelperSuite，重启 ComfyUI。角色复用和续接需要 Tela Create RefMod、Segment Sampler 和 Load Latent From Output 节点。缺少节点时，请先更新插件。","Install ComfyUI-Mie-Tela and VideoHelperSuite, then restart ComfyUI. Update the Tela plugin if Create RefMod, Segment Sampler or Load Latent From Output is missing.")],
      [tr("模型选择","Model selection"),tr("切换示例后，模型清单会同步更新。把模型放入对应目录，刷新后在节点里选中本机文件。","The model list follows the selected example. Refresh ComfyUI after placing the files and select the local models in the nodes.")]
    ],
    notes:[
      [tr("显存设置","VRAM settings"),tr("vram_budget 默认设为 auto，Tela 会根据可用显存自动调整。手动设置时，要给桌面和 ComfyUI 留出空间。第一期用 RTX 5080 测试，给 Tela 分配 6 GB，整张显卡的显存占用峰值约为 7 GB。","Leave vram_budget on auto to adjust to available memory. If you set it manually, allow room for the desktop and ComfyUI. In part 1, a 6 GB budget peaked at about 7 GB on an RTX 5080 including the desktop and ComfyUI.")],
      [tr("实时预览","Live preview"),tr("在 V2 采样器的 options 输入端接入 Tela Preview Settings，打开 Live Preview。Frames 设为 1 只显示一帧，调到 16 就能看动作。预览播放太快时，调低 Playback FPS，不会改变成片帧率。","Connect Tela Preview Settings to the V2 sampler’s options input and enable Live Preview. Set Frames to 1 for a still or try 16 to see motion. Lower Playback FPS to slow the preview without changing the output frame rate.")],
      [tr("角色与声音","Voice order"),tr("图片和声音分别编号。比如第一个 RefMod 只有图片，第二个有一张图和一段声音，那么第二个角色对应 <Picture 2> 和 <Audio 1>。换角色后，记得核对提示词里的编号。","Pictures and audio are numbered separately. If the first RefMod holds only one picture and the second holds one picture and one voice, use <Picture 2> and <Audio 1> for the second character. Check the numbers when swapping characters.")],
      [tr("原生放大","Native upscale"),tr("教程里的 Pika 4+2 方案先跑 4 步，放大后再跑 2 步。只想预览构图时，可以先断开放大设置。","Pika 4+2 runs four steps before upscaling and two afterward. Disconnect the upscale settings for a quick composition preview.")],
      [tr("加载多个角色","Multiple RefMods"),tr("创建 RefMod 后按 R 刷新模型列表。在 Tela RefMod Options 里选好第一个文件，下面就会自动多出一行，可以继续添加其他角色。选 none 删除该行，把强度设为 0 可暂时停用。","Press R to refresh the model list. Select a file in Tela RefMod Options and a new row appears for the next character. Choose none to remove a row or set its strength to 0 to disable it temporarily.")],
      [tr("续接第二段","Continue a clip"),tr("A 组跑完后，用 Ctrl+M 关闭 A 组，再用同样的方法启用 B 组。点击 Refresh Latents，选中同一次生成的画面和声音存档。想换结局，保留这对存档，只改 B 组的提示词再运行。","Run group A, then use Ctrl+M to mute A and enable B separately. Click Refresh Latents and select the video and audio latents from the same take. To try a new ending, keep that pair and change only the prompt in B.")]
    ],
    flows: [
      {id:"budget", label:tr("文生视频","Text to video"), title:tr("用一段文字生成 10 秒视频","Generate a 10-second video from text"),
        body:tr("无需上传图片。示例用一段提示词生成水墨动画，画面是一只披着红斗篷的小猫在月下的屋顶练武。想换个镜头，改写提示词中的主体、场景和动作就行。","The included prompt describes an ink-wash kitten in a red cape practicing kung fu on a moonlit rooftop. Run it to generate a video without an input image. To try a different scene, change the subject, setting and action."),
        film:"tutorials/tela/budget", models:flModels, files:[["tutorials/tela/tela-budget.json",workflowLabel]]},
      {id:"voices", label:tr("多人对白","Dialogue"), title:tr("让三个角色用各自的声音说话","Give each character a distinct voice"),
        body:tr("给白猫、小羊和橘猫老师各提供一张角色图和一段参考音频，在提示词里写清谁说哪句台词。将素材解压到 ComfyUI/input，运行工作流即可生成这段课堂对话。","Pair each character with an image and a voice sample, then assign the lines in the prompt. Extract the six files to ComfyUI/input and run the workflow to generate the classroom conversation."),
        film:"tutorials/tela/voices", sound:true, models:classroom.models, recipe:"tela-classroom",
        files:[["recipe/tela-classroom.json",workflowLabel],["tutorials/tela/classroom.zip",tr("角色图与声音","Photos & audio")]]},
      {id:"upscale", label:tr("视频放大","Upscale"), title:tr("生成视频时把宽高各放大两倍","Double the width and height during generation"),
        body:tr("这段面包店跟拍镜头从文字生成。工作流先以 1056 × 608 采样 4 步，放大到 2112 × 1216 后再采样 2 步。网页展示的是压缩预览。","This bakery scene starts from a text prompt. The workflow runs four steps at 1056 × 608, upscales to 2112 × 1216 and runs two more steps for detail. The web preview is compressed."),
        film:"tutorials/tela/upscale", models:[...flModels,upscaler], files:[["tutorials/tela/tela-upscale.json",workflowLabel]]},
      {id:"refmod", label:tr("角色复用","Reuse"), title:tr("同一只白猫，两种结局","One kitten, two endings"),
        body:tr("用白猫三视图和自备的语音片段创建 RefMod，在续接工作流中选中它。第一段小猫守着烤箱，第二段尝了一口饼干。保留第一段的画面和声音，只改第二段的提示词，就能换个结局。","Create a RefMod from the character sheet and your own voice sample, then select it in the continuation workflow. Keep the opening shot of the kitten waiting by the oven. Change the second prompt to decide how she reacts to the cookie."),
        endings:[["refmod",tr("味道真不错","Delicious")],["refmod-salt",tr("盐放多了","Too salty")]],
        film:"tutorials/tela/refmod", sound:true, models:[refModel,encoder,audioVae,videoVae,refLora],
        inputs:[["tutorials/tela/cat2",tr("角色三视图","Character sheet")]],
        files:[["tutorials/tela/tela-create.json",tr("RefMod 工作流","RefMod JSON"),"tela-create.json"],["tutorials/tela/tela-refmod.json",tr("续接工作流","Continue JSON"),"tela-refmod.json"],["tutorials/tela/cat2.png",tr("角色图","Photo"),"cat2.png"]]},
    ],
  };
  const relay = recipeFor("relayvsr-2x");
  const relayTopic = {
    id:"relayvsr", title:tr("RelayVSR 视频放大","RelayVSR Upscaling"), kind:"topic", hidden:true, film:true, guide:relay,
    desc:tr("本期用同一段视频对比 RelayVSR 直接放大 2 倍和先放大 4 倍再缩小的效果。还测试了 RTX VSR、SeedVR2，以及在 H3 和 LTX 生成视频时用二次采样放大画面的方法。",
      "This tutorial compares two RelayVSR workflows on the same clip, alongside RTX VSR, SeedVR2 and second-pass sampling in H3 and LTX. It covers both finished footage and video still being generated."),
    setup:[[tr("所需节点","Nodes"),tr("使用带有 RelayVSR 节点的 ComfyUI，无需额外安装放大插件。把原视频保存到 ComfyUI/input，再拖入工作流。","Use a ComfyUI build with native RelayVSR support. Save the source clip to ComfyUI/input and load the workflow. No extra upscaling plugin is needed.")]],
    flows:[
      {id:"direct", label:tr("直接放大 2 倍","Direct 2×"), title:tr("用 2 倍模型放大成片","Upscale the original with the 2× model"),
        body:tr("原视频是 736 × 736，放大后为 1472 × 1472。拖动分隔线，对比同一帧里眼睛、发丝和镜框边缘的变化。","The 736 × 736 clip becomes 1472 × 1472. Drag the divider over the same frame to compare the eyes, strands of hair and the edges of the sunglasses."),
        film:"tutorials/relayvsr/direct", compare:true, recipe:"relayvsr-2x",
        files:[["recipe/relayvsr-2x.json",workflowLabel,"relayvsr-2x.json"],["recipe/inputs/relayvsr-2x.mp4",tr("下载原视频","Source video"),"relayvsr-2x.mp4"]]},
      {id:"resize", label:tr("4 倍缩回 2 倍","4× to 2×"), title:tr("先放大 4 倍，再缩到相同尺寸","Upscale to 4×, resize to 2×"),
        body:tr("用 4 倍模型生成 2944 × 2944 的画面，再通过 ImageScaleBy 缩小一半。最终尺寸仍是 1472 × 1472，方便和直接放大 2 倍的结果比较。","The 4× model produces 2944 × 2944 frames. ImageScaleBy halves them to 1472 × 1472, matching the direct 2× result for comparison."),
        film:"tutorials/relayvsr/resize", compare:true,
        models:relay.models.map((model,i) => {
          const file = model.name.replace("x2_lightx2v","x4").replace("x2","x4");
          return {...model, name:file, url:model.url.replace(model.name,file), bytes:i ? 127759784 : 5164179952};
        }),
        files:[["tutorials/relayvsr/relay-4x-to-2x.json",workflowLabel,"relay-4x-to-2x.json"],["recipe/inputs/relayvsr-2x.mp4",tr("下载原视频","Source video"),"relayvsr-2x.mp4"]]}
    ],
    notes:[
      [tr("模型配对","Match the VAE"),tr("2 倍模型配 x2 VAE，4 倍模型配 x4 VAE。即使最后都输出 2 倍，加载的 VAE 也不同。","Pair each model with its own VAE. The 4× workflow still needs the x4 VAE even though its final output is 2×.")],
      [tr("显存不足","VRAM limits"),tr("教程里用 16 GB 显卡将 832 × 1248 的视频放大 4 倍时显存不足。遇到同样的情况，先换直接放大 2 倍的工作流。","In the tutorial, 4× upscaling at 832 × 1248 ran out of memory on a 16 GB GPU. Try the direct 2× workflow if that happens.")],
      [tr("选择方案","Other options"),tr("只想锐化可以试 RTX VSR。原片较糊或需要自定义尺寸，可以试 SeedVR2。用 H3 或 LTX 生成新视频时，还可以在生成流程里做二次采样。","Try RTX VSR for sharpening or SeedVR2 for blurry footage and custom sizes. For new H3 or LTX videos, you can upscale during a second sampling pass.")]
    ]
  };
  const speedModels = [refModel, encoder, audioVae, videoVae];
  const speedFL = {...textVideo.models[0], bytes:34038892334,
    name:textVideo.models[0].name.replace("_pruned", ""), url:textVideo.models[0].url.replace("_pruned", "")};
  const speedFast = {name:"fasth3_omniref_8step_pruned_int8_convrot.safetensors",role:tr("主模型 · INT8","Model · INT8"),path:"diffusion_models",bytes:22213723064,
    url:"https://huggingface.co/FastVideo/FastH3-Omni-Comfy/resolve/main/diffusion_models/fasth3_omniref_8step_pruned_int8_convrot.safetensors"};
  const speedPath = "tutorials/h3-speed/classmates/";
  const speedWorkflow = (id, label) => [speedPath+id+"-v3.json",label,"classmates-"+id+"-v3.json"];
  const originalTest = {models:speedModels, files:[speedWorkflow("original",tr("原版 20 步工作流","20-step workflow"))]};
  const speedTopic = {
    id:"h3-speed", title:tr("MiniMax H3 加速实测","MiniMax H3 Speed Test"), kind:"topic", hidden:true, film:true,
    guide:{drives:refVideo.drives, clips:[], tutorial:{url:tr("https://www.bilibili.com/video/BV1AsxD6JEJJ","https://www.youtube.com/watch?v=NgwWu4gIXeo")},
      modelFolders:Object.fromEntries([...speedModels,refLora,speedFL,speedFast,classroom.models[5]].map(model => [model.name,"MiniMax-H3"]))},
    desc:tr("本期在 RTX 5080 上用同一段课堂对白测试 MiniMax H3 的加速方案。对比原版 20 步、Pika H3 Flex 和 FastH3 Omni 的采样耗时与成片效果，再用 TaoMate 3 步做二采放大。","This RTX 5080 test compares the same classroom dialogue with standard 20-step MiniMax H3, Pika H3 Flex and FastH3 Omni. It also shows how TaoMate upscales the first pass in three steps."),
    setup:[
      [tr("所需节点","Nodes"),tr("使用支持 MiniMax H3 的 ComfyUI，安装带有 V3 提示词生成器的 MieNodes 和 ComfyUI-MiniMaxH3-Context-Loop。FastH3 还需要 BlockSparseAttention 节点。","Use a ComfyUI build with MiniMax H3 support. Install MieNodes with the V3 prompt generator and ComfyUI-MiniMaxH3-Context-Loop. FastH3 also requires BlockSparseAttention.")],
      [tr("配套素材","Example assets"),tr("将压缩包中的 asset_library 文件夹合并到 MieNodes 插件目录下的同名文件夹。重启 ComfyUI，拖入 V3 工作流，确认角色依次为白猫同学、红帽小羊，分镜为《白猫和小羊的课堂对白》。","Merge the asset_library folder in the ZIP into the matching folder in your MieNodes plugin. Restart ComfyUI and open the V3 workflow. The characters should be 白猫同学 then 红帽小羊, with 白猫和小羊的课堂对白 as the storyboard.")]
    ],
    flows:[
      {id:"pika", label:tr("Pika 6 步","Pika 6 steps"), title:tr("用 Pika 把采样从 20 步减到 6 步","Cut sampling from 20 steps to 6"),
        body:tr("保留 Ref2VA 主模型，加载 Pika H3 Flex，使用 LCM 采样 6 步。教程里，8 秒对白的采样耗时从 167.47 秒降到 54.16 秒。","Keep Ref2VA and add Pika H3 Flex with six LCM steps. In the tutorial, sampling an eight-second dialogue took 54.16 seconds, down from 167.47."),
        models:[...speedModels,refLora], baseline:originalTest, film:speedPath+"pika", sound:true},
      {id:"fast", label:tr("FastH3 8 步","FastH3 8 steps"), title:tr("换成 FastH3 Omni 主模型","Switch to the FastH3 Omni model"),
        body:tr("将原版主模型换成 FastH3 Omni，用 Euler 采样 8 步。教程里实测采样耗时 75.7 秒。切换两段视频，可以对比白猫和小羊的口型和表情。","Replace the original model with FastH3 Omni. Eight Euler steps took 75.7 seconds in the tutorial. Switch between clips to compare the kitten’s and lamb’s expressions and lip movements."),
        models:[speedFast,...speedModels.slice(1)],
        baseline:originalTest, film:speedPath+"fast", sound:true},
      {id:"taomate", label:tr("TaoMate 二采","TaoMate 2nd pass"), title:tr("用 3 步二采放大画面","Upscale in three more steps"),
        body:tr("先用 Pika 生成视频，再放大潜空间数据，换用 FL2VA 和 TaoMate LoRA，以 0.2 的降噪强度采样 3 步。对比前后两段视频，留意猫毛和针织帽的纹理。","Generate the video with Pika, upscale its latents, then switch to FL2VA with TaoMate for three steps at 0.2 denoise. Compare the kitten’s fur and the lamb’s knit hat before and after the second pass."),
        models:[...speedModels,refLora,speedFL,classroom.models[5],{...upscaler,bytes:690592992,name:upscaler.name.replace("fp16","bf16"),url:upscaler.url.replace("fp16","bf16")}],
        film:speedPath+"taomate", sound:true}
    ].map(flow => ({...flow, benchmark:true, files:[
      speedWorkflow(flow.id, tr(flow.label.zh.split(" ")[0]+" 工作流",flow.label.en.split(" ")[0]+" workflow")),
      [speedPath+"classmates-v3.zip",tr("下载配套素材","Download assets"),"classmates-v3.zip"]]})),
    notes:[
      [tr("复现课堂对白","Recreating the dialogue"),tr("四份 V3 工作流共用一套素材，已填好白猫和小羊的提示词和种子。运行后，在 ComfyUI/output/h3_chains 下找到对应方案的文件夹，成片在 final 里。","All four V3 workflows share one asset pack and include the prompt and seed for the kitten and lamb. Open the matching folder under ComfyUI/output/h3_chains and look in final for the video.")],
      [tr("采样耗时","Sampling time"),tr("耗时来自教程中的 RTX 5080 实测。网页示例用白猫和小羊重新生成，沿用了教程中的采样设置。","Timings come from the RTX 5080 test in the tutorial. The kitten and lamb clips were generated separately with the same sampling settings.")],
      [tr("Pika 步数","Pika schedule"),tr("Manual Sigmas 中的 7 个数值对应 6 步采样。保留原来的数值和 LCM 采样器，不要只把普通工作流的步数改成 6。","The seven values in Manual Sigmas define six steps. Use the supplied schedule with LCM. Changing the step count alone does not apply it.")],
      [tr("FastH3 设置","FastH3 settings"),tr("FastH3 Omni 已经是 8 步模型，无需叠加 Pika LoRA。保留 BlockSparseAttention 节点的 vsa 模式，起始比例设为 0。","FastH3 Omni already runs in eight steps. Leave Pika LoRA off and set BlockSparseAttention to vsa with a start percentage of 0.")],
      [tr("二采放大","Second pass"),tr("二采需要额外的 FL2VA 主模型和放大模型。只想先看构图和动作时，直接用 Pika 6 步即可。","The second pass requires a separate FL2VA model and latent upscaler. Use Pika alone to check framing and motion first.")]
    ]
  };
  const storyGuide = recipeFor("h3-cats");
  const longTopic = {
    id:"h3-long", title:tr("MiniMax H3 长视频","MiniMax H3 Long Video"), kind:"topic", hidden:true, film:true,
    guide:{...storyGuide, clips:portfolio.recipeSets.filter(group => group.tutorial?.url.zh === storyGuide.tutorial.url.zh).flatMap(group => group.clips)},
    desc:tr("MiniMax H3 单次生成的视频最长 15 秒。本期演示如何把一个想法拆成分镜，用 ComfyUI 循环生成并合成完整视频。除了纯文字生成，还介绍了如何用参考图固定角色，再分别安排每个镜头的动作和对白。",
      "A single MiniMax H3 generation lasts up to 15 seconds. This tutorial shows how to turn an idea into a shot list, generate each shot in a ComfyUI loop and join the results. Reference images let you keep the same characters while changing the action and dialogue."),
    setup:[
      [tr("循环插件","Loop nodes"),tr("安装 ComfyUI-MiniMaxH3-Context-Loop 并重启 ComfyUI。示例的分镜 JSON 已填在 Production Plan 中，无需调用在线大模型。","Install ComfyUI-MiniMaxH3-Context-Loop and restart ComfyUI. The shot list is already in Production Plan. No online language model is needed.")],
      [tr("输出位置","Output"),tr("运行后在 ComfyUI/output/h3_chains 下找到对应项目，打开 final 文件夹查看合成视频。","Find the project under ComfyUI/output/h3_chains and open its final folder for the assembled video.")]
    ],
    flows:[
      {id:"story",label:tr("文字分镜","Text to video"),title:tr("四段分镜，从山坡到海边","From hilltop to sea in four shots"),
        body:tr("从山坡上熟睡的女孩开始，镜头转入厨房，穿过小镇，最后落到海面上的渔船。四段分镜分别写好动作和运镜，工作流会按顺序生成，合成约 24 秒的短片。","The camera leaves a sleeping girl on a hillside, enters a kitchen and crosses the town to reach a boat at sea. The workflow renders the four prompts in order and joins them into a 24-second short."),
        film:"works/h3-summer", preview:"tutorials/h3-long/summer", sound:true, recipe:"h3-summer", models:textVideo.models,
        cues:[[0,tr("山坡","Hill")],[5.88,tr("厨房","Kitchen")],[12.25,tr("小镇","Town")],[18.63,tr("海边","Sea")]],
        files:[["recipe/h3-summer.json",workflowLabel,"h3-summer.json"]]},
      {id:"cast",label:tr("角色对白","Dialogue"),title:tr("两张角色图，一段办公室对白","Two characters, one office conversation"),
        body:tr("把两张角色图解压到 ComfyUI/input。第一段白猫把饼干递给同事，第二段接着拍同事的回应。两段共用角色参考图，台词和动作分别写在各自的分镜里。","Extract both character sheets into ComfyUI/input. The white cat offers a colleague some crackers in the first shot. The second follows his reply. Both shots share the same references but have their own dialogue and actions."),
        recipe:"h3-cats", models:storyGuide.models, sound:true,
        film:tr("tutorials/h3-long/cats-zh","tutorials/h3-long/cats-en"), preview:tr("works/h3-cats-zh","works/h3-cats-en"),
        cues:[[0,tr("递饼干","Offer")],[{zh:13.67,en:14.38},tr("回应","Reply")]],
        files:tr(...["zh","en"].map(lang => [
          ["recipe/h3-cats-"+lang+".json",workflowLabel,"h3-cats-"+lang+".json"],
          ["tutorials/h3-long/cats-"+lang+".zip",tr("角色参考图","Characters"),"cats-"+lang+".zip"]]))}
    ],
    notes:[
      [tr("循环进度","Loop progress"),tr("进度条重新开始时，先看当前分镜。工作流会逐段采样，全部完成后才合成，不用为每一段重新点击运行。","The progress bar restarts for each shot. Run once and wait for the final assembly.")],
      [tr("修改分镜","Changing shots"),tr("修改对白或动作后，给 Production Plan 的 run_name 换个新名字，避免复用上次生成的片段。","After changing dialogue or movement, give run_name in Production Plan a fresh name to avoid reusing a previous take.")],
      [tr("画面差异","Reproducing the result"),tr("《从山坡到海边》的下载版使用 FP16 视频 VAE，去掉了录制时使用的加速 LoRA。分镜顺序相同，生成细节会有差别。","The hilltop download uses an FP16 video VAE and omits the acceleration LoRA used in the recording. Details may differ even with the same shot list.")]
    ]
  };
  const portraitSizes = {
    id: "text", label: tr("文生图", "Generate"),
    pictures: [["1k", "1K · 1024 × 1024"], ["2k", "2K · 2048 × 2048"]],
    body: tr("工作流默认生成 1K 方图。要生成 2K 方图，找到「图片尺寸」组里的 ResolutionSelector 节点，保持 1:1，把 megapixels 从 1 改成 4，再运行一次。",
      "The workflow defaults to a 1K square. For 2K, find ResolutionSelector in the Image Size group. Keep the 1:1 aspect ratio, change megapixels from 1 to 4 and run again."),
    files: [["1k.json", tr("下载工作流", "Workflow")]]
  };
  const dressEdit = {
    id: "edit", label: tr("单图编辑", "Edit"), editWorkflows: true,
    title: tr("一张原图，四种改法", "One photo, four edits"),
    body: tr("把原图放进 ComfyUI/input。切换右图，指令和工作流会跟着更新。选好效果后，下载工作流，拖进 ComfyUI 运行。",
      "Save the photo to ComfyUI/input. Browse the edits on the right to change the prompt and workflow together. Download the workflow for the edit you want and run it in ComfyUI."),
    pictures: [["cutout-source", tr("原图", "Original")]],
    slides: [
      ["edit", tr("白裙改蓝色", "Blue dress")],
      ["edit-hat", tr("加一顶草帽", "Straw hat")],
      ["edit-lotus", tr("背景换成荷塘", "Lotus pond")],
      ["edit-anime", tr("转为动漫风格", "Anime style")]
    ],
    files: [["edit.json", tr("下载工作流", "Workflow")]]
  };
  const catReference = {
    id: "reference", label: tr("多图参考", "References"),
    title: tr("让小猫穿上蓝裙，坐在客厅喝奶茶", "A cat in a blue dress having milk tea"),
    body: tr("把参考图解压到 ComfyUI/input。按角色、服装、饮料、场景的顺序载入四张图，提示词里的 image 1 到 image 4 就按这个顺序对应。",
      "Extract the images into ComfyUI/input. Load the character, dress, drink and room in that order. The prompt refers to them as image 1 through image 4."),
    pictures: [["reference", tr("生成结果", "Result")]],
    files: [["reference.json", tr("下载工作流", "Workflow")]]
  };
  const qwenTopic = {
    id: "qwen-image-21", hidden: true, kind: "topic", title: "Qwen Image 2.1",
    guide: recipeFor("qwen-leopard"),
    desc: tr("之前用 Qwen Image 2512 生图，用 Qwen Image Edit 2511 编辑。Qwen Image 2.1 把这两种能力合到了一起，还能直接生成 2K 图和透明背景图片。本期从模型选择、参数和提示词讲起，演示文生图、图像编辑、多图参考和 ControlNet 控制生图。",
      "Qwen Image 2.1 combines generation from Qwen Image 2512 and editing from Qwen Image Edit 2511. It also supports native 2K and transparent backgrounds. This tutorial covers models, settings and prompts, then demonstrates generation, editing, multiple references and ControlNet."),
    setup: [[tr("ComfyUI 版本", "ComfyUI version"), tr("示例只用内置节点。若缺少 TextEncodeQwenImage21、QwenImage21Cache 或 SaveImageAdvanced，请先更新 ComfyUI。", "The examples use built-in nodes. Update ComfyUI if TextEncodeQwenImage21, QwenImage21Cache or SaveImageAdvanced is missing.")]],
    flows: [
      {...portraitSizes, title: tr("同一句提示词，换个分辨率", "One prompt, two resolutions")},
      dressEdit,
      catReference,
      {
        id: "cutout", label: tr("透明背景", "Transparency"),
        examples: [
          {
            id: "text", title: tr("直接生成透明背景的图片", "Generate a transparent image"),
            body: tr("沿用文生图工作流。展开提示词，选择一只小羊，复制对应内容替换 TextEncodeQwenImage21 里的 prompt，运行后就能得到透明 PNG。",
              "Use the text-to-image workflow. Open the prompt, choose a lamb and paste its text into TextEncodeQwenImage21. Run the workflow to generate a transparent PNG."),
            pictures: [["jelly-lamb", tr("果冻小羊", "Jelly lamb"), true], ["woolly-lamb", tr("毛绒小羊", "Woolly lamb"), true]],
            prompts: [
              "This is an RGBA image with transparency. A dreamy translucent gummy jelly sheep, pastel iridescent glowing wool, floating gracefully mid-air with tiny sparkles inside its body, soft ambient rim light, isolated on a transparent background. The image has alpha channel and the background is transparent.",
              "This is an RGBA image with transparency. A miniature fluffy merino lamb, ultra-soft cloudy wool texture, lying down and tilting its head curiously, highly detailed cinematic lighting, isolated on a transparent background. The image has alpha channel and the background is transparent."
            ],
            files: portraitSizes.files
          },
          {
            id: "cutout", title: tr("给已有图片去掉背景", "Remove an existing background"),
            body: tr("把原图放进 ComfyUI/input，拖入工作流运行。提示词要求去掉背景，保留人物和发丝。切换右图的底色，可以看清头发和白裙的边缘。",
              "Save the photo to ComfyUI/input and run the workflow. The prompt removes the background and keeps fine details. Change the preview background to check the hair and the edges of the white dress."),
            pictures: [["cutout-source", tr("原图", "Original")], ["cutout", tr("去掉背景", "Cutout"), true]],
            files: [["cutout.json", tr("下载工作流", "Workflow")], ["cutout-source.png", tr("下载原图", "Source image"), "cutout-source.png"]]
          }
        ]
      }
    ],
    notes: [
      [tr("透明通道", "Transparency"), tr("保存时选 PNG。转成 JPG 会丢失透明通道，在白底看图软件里也容易把透明背景看成白色。", "Save as PNG to keep the alpha channel. JPEG discards it. Some viewers display transparent areas as white.")],
      [tr("参考图顺序", "Reference order"), tr("提示词里的 image 1、image 2 对应工作流中的输入顺序。换图时如果调换了角色和服装的位置，提示词里的编号也要跟着改。", "Image numbers in the prompt follow the workflow input order. If you swap the character and clothing inputs, swap their numbers in the prompt too.")],
      [tr("细节检查", "Detail checks"), tr("这期测试里，手指和大段文字容易出错。人像留意握笔、拿杯子的手，海报记得逐字核对。", "In these tests, fingers and long passages of text were less reliable. Check hands holding props and proofread poster text.") ]
    ]
  };

  const kleinGuide = recipeFor("klein-lantern");
  const kleinBase = kleinGuide.models.filter(model => !model.name.includes("prompt_upsampler"));
  const kleinTopic = {
    id: "flux3-klein", hidden: true, kind: "topic", title: "FLUX.3 Image Klein",
    desc: tr("FLUX.3 Image Klein 支持文生图、图像编辑和参考生图，还可以用边界框（BBOX）指定文字和物体的位置。本期演示如何用提示词修改图片、组合多张参考图，以及用边界框安排封面布局、移动画面中的物体。",
      "FLUX.3 Image Klein supports image generation, editing and reference images. This tutorial shows how to edit with prompts, combine multiple references and use bounding boxes to lay out a magazine cover or move objects in a photo."),
    guide: kleinGuide,
    setup: [
      [tr("基础工作流", "Getting started"), tr("文生图和单图编辑只用内置节点和三个模型文件。多图参考和两个框选示例启用了提示词增强，切换示例后，模型清单会同步更新。", "Generation and single-image editing use built-in nodes and three model files. References and both box examples add prompt expansion. The model list follows the selected example.")],
      [tr("多图参考", "References"), tr("这个示例还需要 ComfyUI-KJNodes 的 ImageBatchMulti 节点。", "This example also requires ImageBatchMulti from ComfyUI-KJNodes.")],
      [tr("框选定位", "Bounding boxes"), tr("若缺少 CreateBoundingBoxes 或 Flux3LayoutPrompt，请先更新 ComfyUI。", "Update ComfyUI if CreateBoundingBoxes or Flux3LayoutPrompt is missing.")]
    ],
    flows: [
      {...portraitSizes, models: kleinBase, title: tr("用文字生成一张室内自拍", "Generate an indoor selfie")},
      {...dressEdit, models: kleinBase},
      catReference,
      {
        id: "layout", label: tr("框选生图", "Layout"),
        title: tr("先画四个框，再生成杂志封面", "Plan a magazine cover with four boxes"),
        body: tr("上方的文字框填入 WILD & SMALL，下方三个物体框分别指定小猫、红蘑菇和白雏菊。拖动框的位置，就能试不同的构图。",
          "The top box supplies the title WILD & SMALL. Three object boxes place a kitten, red mushroom and daisy. Move the boxes in ComfyUI to try another composition."),
        pictures: [["layout", tr("生成结果", "Result")]],
        files: [["layout.json", tr("下载工作流", "Workflow")]]
      },
      {
        id: "fan", label: tr("框选编辑", "Box edit"),
        title: tr("把桌上的风扇移到右边", "Move the fan to the right"),
        body: tr("把原图放进 ComfyUI/input。左框圈出风扇，右框留空，用来指定风扇的新位置。对照两张图，可以看看原位置的桌面补得怎么样。",
          "Place the photo in ComfyUI/input. The left box marks the fan and the empty right box marks its destination. Check how the model fills in the tabletop."),
        pictures: [["fan-source", tr("原图与选框", "Original with boxes")], ["fan", tr("编辑结果", "Edited")]],
        files: [["fan.json", tr("下载工作流", "Workflow")], ["fan-source.png", tr("下载原图", "Source image"), "fan-source.png"]]
      }
    ],
    notes: [
      [tr("文字和物体", "Text and objects"), tr("标题用文字框，文字内容和字体描述分开填。物体用对象框，描述里写清楚是什么。这期用英文标题，中文出图后还要核对字形。", "Use a text box for the title and describe the lettering separately. Use object boxes for the subjects. Check Chinese characters carefully after generation.")],
      [tr("局部编辑", "Local edits"), tr("边界框用来指定位置，框外的画面也可能变化。这期有些编辑结果整体偏红，可以对照原图检查肤色和背景。", "Boxes indicate position. Areas outside them may change too. Some edits in the tutorial acquired a red tint, so compare skin tones and backgrounds with the original.")]
    ]
  };
  const tutorialGuide = (zh, en, models) => ({
    tutorial: {url: tr(tutorialEditions.zh.find(v => v.id === zh).url, tutorialEditions.en.find(v => v.id === en).url)},
    clips: [], drives: portfolio.scailRecipe.drives, models
  });
  const lessonModel = (repo, path, stem, role, flat = false) => {
    const name = stem + ".safetensors";
    return {name, path, role, url: "https://huggingface.co/" + repo + "/resolve/main/" + (flat ? "" : path + "/") + name};
  };
  const jutsuPath = "tutorials/openjutsu/";
  const jutsuTopic = {
    id:"openjutsu", title:"OpenJutsu", hidden:true, kind:"topic", film:true,
    guide:tutorialGuide("BV1vZknzGELc","Y2vetpfCKlA",[]),
    desc:tr("OpenJutsu 把基于 MiniMax H3 的视频换角流程做成了网页工具。上传视频和角色图，就能替换一个或多个人物。本期还演示了怎么检查遮罩、更换背景，以及生成后如何修复面部、调整颜色。",
      "OpenJutsu brings MiniMax H3 character replacement to a web interface. This tutorial covers swapping one or more people, checking masks, changing the background and refining faces and color after generation."),
    flowTitle:tr("教程演示效果","Tutorial examples"),
    install:{url:"https://pan.quark.cn/s/3028587127cf",label:tr("下载整合包","Get the bundle")},
    setup:[
      [tr("完整整合包","Full bundle"),tr("下载整合包后解压，用启动器启动 OpenJutsu，在打开的网页里操作。","Extract the bundle, start OpenJutsu from the launcher and use the web interface.")],
      [tr("已有模型","Existing models"),tr("也可以只用启动器下载程序，按启动器里的模型清单补齐文件。","You can also download the app alone and follow the launcher’s model checklist.")]
    ],
    flows:[
      {id:"single", label:tr("单人换角","Single"),film:jutsuPath+"single", refs:[["blue",tr("角色图","Character")]],
        title:tr("让蓝裙女生跳手势舞","A new face for the hand dance"),
        body:tr("在「简单动作迁移」里上传猫耳女生的原视频，把蓝白裙女生设为替换角色。对照两边的抬手、眨眼和嘴型，看看哪些动作保留了下来。","In Simple Motion Transfer, upload the dancer with cat ears and choose the woman in blue as the replacement. Compare the hands, blinks and lip movements side by side.")},
      {id:"duet",label:tr("双人换角","Pair"),film:jutsuPath+"duet",refs:[["scarf",tr("左侧角色","Left")],["white",tr("右侧角色","Right")]],
        title:tr("给两位舞者分别指定角色","Assign a character to each dancer"),
        body:tr("在「高级动作迁移」里上传两张角色图。红围巾女孩对应左侧舞者（the woman on the left），白裙女孩对应右侧舞者（the woman on the right）。留意左边抬腿时，右边的动作有没有跟着变。","In Advanced Motion Transfer, enter “the woman on the left” for the red scarf and “the woman on the right” for the white dress. Watch the second dancer as the first lifts her knee.")},
      {id:"field",label:tr("换背景","Background"),film:jutsuPath+"field",refs:[["wheat",tr("背景图","Background")]],
        title:tr("把室内场景换成麦田","Move the dance into a wheat field"),
        body:tr("在「背景」里把保留对象设为 person，上传麦田参考图。留意双手抬到脸旁的几帧，手和脸之间还能看到一小块原来的室内背景。","In Background, set the subject to keep to “person” and upload the wheat field. Watch the gap between the hands and face for traces of the original room.")}
    ],
    notes:[
      [tr("先检查遮罩","Check the mask"),tr("裙摆、头发或新角色的轮廓超出遮罩时，放宽边距。把背景也圈进去了，就稍微收紧。","Widen the margin if the mask cuts into hair or a skirt. Tighten it if it includes too much background.")],
      [tr("多人遮挡","Overlapping dancers"),tr("两人交叉或快速转身时，按左右位置可能认错人。可以加上服装、发型等外观描述，先试跑几秒再检查。","For crossing paths or quick turns, add clothing and hair details to the position labels. Check a short test before running the full clip.")]
    ]
  };
  const ltxPath = "tutorials/ltx-25/";
  const ltxGuide = recipeFor("ltx-dragon");
  const ltxModels = ltxGuide.models;
  const ltxFile = id => [ltxPath+id+".json",workflowLabel,"ltx-25-"+id+".json"];
  const ltxTopic = {
    id:"ltx-25", title:"LTX 2.5", hidden:true, kind:"topic", film:true,
    guide:ltxGuide,
    desc:tr("LTX 2.5 是一个 220 亿参数的音视频生成模型，可以同时生成画面和声音。本期从两阶段采样讲起，实测图生视频、文生视频和多图参考，也看了快速运动时的模糊和末帧变形。",
      "LTX 2.5 is a 22-billion-parameter model that generates video and audio together. This tutorial tests two-stage sampling with a first frame, a text prompt and multiple references, including motion blur and distortion near the end of a clip."),
    setup:[
      [tr("视频输出","Video output"),tr("三个工作流都用 VideoHelperSuite 保存带声音的 MP4。","All three workflows use VideoHelperSuite to save MP4 files with audio."),"https://github.com/Kosinkadink/ComfyUI-VideoHelperSuite"],
      [tr("图生视频和多图参考","Image and MSR"),tr("安装 KJNodes，提供图片缩放和数值节点。","Install KJNodes for resizing and number inputs."),"https://github.com/kijai/ComfyUI-KJNodes"],
      [tr("文生视频","Text to video"),tr("CM_IntToFloat 节点来自 ComfyMath。","ComfyMath supplies the CM_IntToFloat node.")],
      [tr("多图参考","MSR"),tr("MSR LoRA 需要用 ComfyUI-LTX2.5-MSR 加载。","Load the MSR LoRA with ComfyUI-LTX2.5-MSR."),"https://github.com/liconstudio/ComfyUI-LTX2.5-MSR"]
    ],
    flows:[
      {id:"portrait",label:tr("图生视频","Image"),film:ltxPath+"portrait",sound:true,tall:true,
        title:tr("从一张人像开始，镜头慢慢推近","A slow push-in from a still portrait"),
        body:tr("把原图放入 ComfyUI/input。工作流将方图居中裁成竖幅，镜头逐渐推近，女生轻声说出 “I’m here.”。这段视频长约 5 秒，输出尺寸为 704 × 1280。","Save the photo in ComfyUI/input. The workflow crops the square portrait to a vertical frame. The camera moves closer as the woman says “I’m here.” The five-second clip is 704 × 1280."),
        inputs:[[ltxPath+"first",tr("首帧 · 居中裁剪","Center crop")]],
        files:[ltxFile("portrait"),[ltxPath+"portrait.png",tr("下载原图","Source image"),"portrait.png"]]},
      {id:"text",label:tr("文生视频","Text"),film:ltxPath+"text",sound:true,
        title:tr("让花心里的小猫展翅飞起","A kitten takes flight from a flower"),
        body:tr("不用准备图片。提示词先写月光下的花朵和萤火虫，再按顺序写小猫抬头、展开翅膀、飞离花瓣，最后让镜头向上跟随。留意它转身起飞时翅膀的清晰度。","No image is needed. The prompt sets up the moonlit flower and fireflies, then asks the kitten to look up, spread its wings and fly. Watch the wings as the camera tilts up to follow."),
        files:[ltxFile("text")]},
      {id:"hall",label:tr("多图参考","MSR"),film:ltxPath+"hall",sound:true,
        title:tr("两张角色图，一条走廊","Two characters in a hallway"),
        body:tr("把三张参考图解压到 ComfyUI/input。两个人物节点分别加载女主和男主的三视图，背景节点加载走廊。看女生走近时，衣服、青绿色的门和书架能否保持一致。","Extract the references to ComfyUI/input. The two character inputs use turnaround sheets for the woman and man. The background input uses the hallway. Watch the clothing, teal door and bookshelves as she approaches."),
        inputs:[["woman",tr("女主","Woman")],["man",tr("男主","Man")],["room",tr("走廊","Hallway")]].map(([id,label])=>[ltxPath+id,label]),
        files:[ltxFile("hall"),[ltxPath+"hall.zip",tr("下载参考图","References"),"ltx-25-hall.zip"]],
        models:[...ltxModels,lessonModel("LiconStudio/LTX-2.5-Multiple-Subject-Reference","loras","LTX-2.5-Licon-MSR-V1","MSR LoRA",true)]}
    ],
    notes:[
      [tr("首帧裁剪","First-frame crop"),tr("图生视频会把处理后的图片当作第一帧。换成自己的照片时，先看居中裁剪有没有切掉头顶或手，再开始采样。","The processed image becomes the first frame. Check that the center crop keeps the head and hands in view before sampling.")],
      [tr("两阶段采样","Two-stage sampling"),tr("图生视频示例先以 352 × 640 采样 8 步，再将宽高放大两倍，继续采样 3 步。第一阶段的尺寸是最终宽高的一半。","The portrait starts at 352 × 640 for eight steps. Both dimensions then double for three more steps at 704 × 1280.")],
      [tr("多图参考的提示词写法","Multi-image prompts"),tr("按输入顺序给参考图编号，先描述每张图里的人物、服装或场景，再用编号说明谁站在哪里、谁走向谁、镜头怎么移动。","Number the images in input order and describe the people, clothing or setting in each one. Then use those numbers to explain where each person stands, who walks toward whom and how the camera moves.")]
    ]
  };
  const kreaModel = (path,name,role) => lessonModel("Comfy-Org/Krea-2",path,name,role);
  const kreaModels = [
    kreaModel("diffusion_models","krea2_turbo_int8_convrot",tr("主模型","Model")),
    kreaModel("text_encoders","qwen3vl_4b_fp8_scaled",tr("文本编码器","Text encoder")),
    kreaModel("vae","qwen_image_vae","VAE")
  ];
  const kreaText = recipePrompts["tutorials/krea-2/text.json"];
  const kreaGuide = recipeFor("flux3-bookstore");
  const kreaTopic = {
    id:"krea-2",title:"Krea-2",kind:"topic",hidden:true,
    guide:{...kreaGuide,models:kreaModels,clips:[...kreaGuide.clips,...recipeFor("krea-opera").clips]},
    desc:tr("Krea-2 支持写实、复古、3D 和插画等多种风格。本期用 Turbo 模型测试生成速度、提示词遵循和中英文文字渲染，还演示了如何配合 LoRA 和插件修改照片、迁移画风。",
      "Krea-2 supports photography, vintage looks, 3D and illustration. This tutorial tests Turbo generation speed, prompt adherence and lettering in English and Chinese, then uses a LoRA and custom nodes for photo edits and style transfer."),
    setup:[
      [tr("文生图","Generation"),tr("更新到支持 Krea-2 的 ComfyUI。基础示例使用内置节点。","Use a recent ComfyUI build with Krea-2 support. The text example uses built-in nodes.")],
      [tr("单图编辑","Editing"),tr("安装 comfyui-krea2edit，另需模型清单里的 Identity Edit LoRA。","Install comfyui-krea2edit and the Identity Edit LoRA in the model list."),"https://github.com/lbouaraba/comfyui-krea2edit"],
      [tr("风格迁移","Style transfer"),tr("使用 ComfyUI-Krea2-StyleTransfer 的单图参考节点。","Use the single-reference nodes from ComfyUI-Krea2-StyleTransfer."),"https://github.com/jieg9341-lab/ComfyUI-Krea2-StyleTransfer"]
    ],
    flows:[
      {id:"text",label:tr("文生图","Generate"),title:tr("同一张表情包，换个标题","One meme, two captions"),
        pictures:[["monday",tr("英文标题","English")],["chinese",tr("中文标题","Chinese")]],
        prompts:[kreaText," "+kreaText.replace("MONDAY","周一很忙")],
        body:tr("工作流默认生成「MONDAY」。保持种子 77，把提示词里的标题换成「周一很忙」再跑一次。两张图都画出了堆满文件的办公桌，中文标题却没能写对。","Run the default “MONDAY” prompt, then keep seed 77 and change the caption to “周一很忙”. Both versions capture the cluttered desk, but the Chinese lettering comes out wrong."),
        files:[["text.json",workflowLabel]]},
      {...dressEdit,source:"edit-source.png",title:tr("换背景、改帽子、替换水果","Change the street, hat or fruit"),
        body:tr("把原图放入 ComfyUI/input。切换右图，可以看同一张照片换到黄昏街头、把帽子改成白色，或把盘里的草莓换成蓝莓。提示词和下载的工作流会随图片切换。","Save the portrait in ComfyUI/input. Switch between the evening street, a white hat and blueberries on the plate. The prompt and workflow follow the selected edit."),
        pictures:[["edit-source",tr("原图","Original")]],
        slides:[["edit",tr("黄昏街头","Evening street")],["edit-hat",tr("白色贝雷帽","White beret")],["edit-berry",tr("换成蓝莓","Blueberries")]],
        models:[...kreaModels,lessonModel("conradlocke/krea2-identity-edit","loras","krea2_identity_edit_v1_1_r128","Identity Edit LoRA",true)]},
      {id:"style",label:tr("风格迁移","Style"),title:tr("参考小羊的画风，画沙发上的猫","Paint a cat in the lamb’s style"),
        pictures:[["style-source",tr("风格参考","Style reference")],["style",tr("生成结果","Result")]],
        body:tr("把小羊图放入 ComfyUI/input。提示词只写「a cat on the sofa」，让参考图提供配色和笔触。运行后在 Preview Image 节点查看结果。","Save the lamb image in ComfyUI/input. The prompt only says “a cat on the sofa”. The reference supplies the colors and brushwork. Check the result in Preview Image."),
        files:[["style.json",workflowLabel],["style-source.png",tr("下载参考图","Reference"),"style-source.png"]]}
    ],
    notes:[
      [tr("细节遗漏","Missing details"),tr("画面里要同时出现多件道具时，逐一核对。比如这张表情包，提示词还写了显示器上有一盆枯萎的多肉。","Check individual props against the prompt. The meme prompt also asks for a wilted succulent on the monitor.")],
      [tr("文字渲染","Lettering"),tr("标题里有中文或一长串小字时，先检查字形。需要准确排版的封面，可以先生成背景，再单独加字。","Proofread Chinese characters and small text. For precise typography, generate the background and add the title separately.")]
    ]
  };
  const lessonTopics = [imageTopic, motionTopic, videoTopic, telaTopic, relayTopic, speedTopic, longTopic,
    qwenTopic, kleinTopic, jutsuTopic, ltxTopic, kreaTopic];
  const entries = [
    ...lessonTopics,
    {
      id: "tutorials", title: tr("AI 视频教程", "AI video tutorials"),
      cardTitle: tr("AI 视频教程", "AI Video Tutorials"),
      short: tr("教程", "Videos"), homeDemo: latestTutorial.demo,
      desc: tr("在 B 站看我的视频制作、动作迁移和图像模型教程。","Watch tutorials on video production, motion transfer and image models on YouTube."),
      caption: latestTutorial.caption,
      links: [{url: portfolio.channels, label: tr("在 B 站查看全部视频", "All videos on YouTube"), primary: true}]
    },
    {
      id: "bundle", kind: "pack", ...comfy.bundle,
      image: "comfyui-v9-cover.jpg", thumb: "home-bundle.webp",
      short: tr("整合包", "Bundle"),
      title: tr("ComfyUI 整合包 V9", "ComfyUI V9 Bundle"),
      navTitle: comfy.bundle.title,
      homeDemo: journalDemo("bundle"),
      caption: tr("预配置运行环境，集成常用工具与工作流", "Preconfigured environment, tools and workflows")
    },
    {
      ...app, kind: "app", hidden: true,
      cardTitle: tr(app.title.zh + " · 闹钟 App", "Wake Me Up · Alarm App")
    },
    {
      id: "launcher", ...launcher, image: "launcher-home.png", thumb: "launcher-icon.webp",
      short: tr("启动器", "Launch"),
      homeDemo: journalDemo("launcher"),
      caption: tr("管理运行环境、插件与外置模型库", "Manage environments, plugins and external model folders")
    },
    {
      id: "skill", ...skill, short: "Agent", homeDemo: journalDemo("skill"), thumb: "home-skill.webp",
      caption: tr("用自然语言运行 ComfyUI 工作流", "Run ComfyUI workflows with natural language")
    },
    {
      id: "plugins", short: tr("插件", "Nodes"), image: "plugin-workflow.png", thumb: "home-plugins.webp",
      title: tr("ComfyUI 插件", "ComfyUI custom nodes"),
      cardTitle: tr("ComfyUI 插件", "ComfyUI Custom Nodes"),
      desc: tr("点击插件名，在 GitHub 查看安装说明和使用示例。", "Open a plugin on GitHub for installation and usage instructions."),
      homeDemo: journalDemo("plugins"),
      caption: tr("视频生成、循环处理与图像打标", "Video generation, loops and image captioning")
    },
    ...portfolio.recipeSets.flatMap(guide => [
      ...(guide.hub && !lessonTopics.some(item => item.id === guide.id)
        ? [{ ...guide, guide, kind: "recipe", hidden: true, navTitle: guide.title }] : []),
      ...guide.clips.map(clip => ({
        id: clip.pageId, clip, hidden: true, parentId: guide.id, kind: "recipe-page",
        guide: clip.instructions ? {...guide, ...clip.instructions, intro: clip.desc} : guide,
        title: clip.pageTitle, desc: clip.desc, status: guide.status, navTitle: clip.workTitle
      }))
    ]),
    {
      cardTitle: tr("比一比", "Compare"),
      id: "compare", group: "experiments", kind: "compare", ...creative.get("compare"), image: "works/h3-rooftop.webp",
      caption: tr("拖动滑块，对比图片或视频", "Slide to compare images or videos")
    },
    {
      id: "follow-image", group: "experiments", kind: "image-flow", ...creative.get("image-flow"),
      cardTitle: tr("参考图复刻", "Follow This Image"),
      caption: tr("对照原图和生成结果", "Compare the reference and result")
    },
    {
      id: "follow-video", group: "experiments", kind: "video-flow", ...creative.get("video-flow"),
      cardTitle: tr("参考视频复刻", "Follow This Video"),
      caption: tr("同步对比两段手势舞", "Compare two dances in sync")
    },
    {
      id: "templates", group: "experiments", ...templates, caption: tr("预览常用转场与对比镜头", "Preview transitions and comparisons"),
      cardTitle: tr("视频模板库", "Video Template Library")
    }
  ];
  let detailEntry = [worksPage, ...entries].find(entry => entry.id === requested);
  document.documentElement.classList.toggle("detail-view", Boolean(detailEntry));
  document.getElementById("resource-styles").media = detailEntry ? "all" : "not all";

  function element(tag, className = "", text = "") {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function link(url, text, className = "sec-link") {
    const destination = pick(url);
    const node = element("a", className, pick(text));
    node.href = destination;
    if (/^https?:\/\//.test(destination)) {
      node.target = "_blank";
      node.rel = "noopener noreferrer";
    }
    return node;
  }

  function image(src, className = "") {
    const node = element("img", className);
    node.src = "assets/" + src;
    node.alt = "";
    node.draggable = false;
    node.loading = "lazy";
    return node;
  }

  function artwork(entry) {
    const cover = element("div", "feed-cover" + (entry.kind ? " cover-" + entry.kind : ""));
    if (entry.image) {
      cover.append(image(entry.image));
      if (entry.kind === "compare") {
        cover.append(image(entry.image), element("span", "feed-cover-note", pick(tr("对比示意", "Sample comparison"))));
      } else if (entry.icon) {
        cover.append(image(entry.icon, "feed-icon"));
      }
    }
    return cover;
  }

  const mainProjects = entries.filter(item => !item.group && !item.hidden);
  let activeId = mainProjects.find(p => location.hash === "#feed-" + p.id)?.id
    ?? (location.hash === "#content" ? focusEntry : null) ?? "tutorials";
  let demoAudible = false;
  const videoObserver = new IntersectionObserver(changes => {
    for (const {target, isIntersecting} of changes) {
      if (!target.isConnected || !isIntersecting || still.matches || motionPaused) {
        target.pause();
        continue;
      }
      target.play().catch(error => {
        if (error.name !== "NotAllowedError" || !target.isConnected || target.muted) return;
        target.muted = true;
        target.play().catch(() => {});
      });
    }
  });

  function projectBrowser(head) {
    const browser = element("div", "project-browser");
    const stage = link("#", "", "project-stage");
    const media = element("div", "project-media");
    media.id = "covers";
    media.setAttribute("aria-hidden", "true");
    const sound = element("button", "demo-sound");
    sound.type = "button";
    head.append(sound);
    function showSound(on) {
      sound.title = pick(on ? tr("关闭视频声音", "Mute video") : tr("开启视频声音", "Unmute video"));
      sound.setAttribute("aria-label", sound.title);
      sound.replaceChildren(toolIcon({id: on ? "volume" : "muted"}));
    }
    sound.addEventListener("click", () => {
      const video = media.querySelector("video");
      if (!video) return;
      demoAudible = video.muted;
      if (demoAudible) stopSample?.();
      video.muted = !demoAudible;
      showSound(demoAudible);
    });
    // Stack the captions in one grid cell so changing projects never moves the rail.
    const captions = mainProjects.map(entry => {
      const copy = element("div", "project-copy");
      copy.append(element("h3", "", pick(entry.title)),
        element("p", "", pick(entry.caption)));
      return copy;
    });
    const actionLabels = {
      tutorials: tr("浏览教程", "Tutorials"),
      bundle: tr("选版与下载", "Downloads"),
      launcher: tr("功能与安装", "Installation"),
      skill: tr("查看用法", "How to use"),
      plugins: tr("浏览插件", "View nodes")
    };
    const more = element("span", "project-more");
    // Reserve the widest label so the caption never reflows on project changes.
    const labels = mainProjects.map(entry => element("span", "", pick(actionLabels[entry.id])));
    more.append(...labels);
    const print = element("div", "project-print");
    const caption = element("div", "project-caption");
    print.append(media);
    caption.append(element("span", "caption-paper"), ...captions, more);
    stage.append(print, caption);
    const rail = element("nav", "project-rail");
    rail.setAttribute("aria-labelledby", "projects-heading");
    browser.append(stage, rail);
    let current = -1;
    let timer;
    const covers = mainProjects.map(entry => {
      const cover = element("div", "feed-cover cover-" + entry.id);
      if (entry.kind) cover.classList.add("cover-" + entry.kind);
      const poster = element("img");
      poster.alt = "";
      poster.draggable = false;
      poster.dataset.poster = "assets/" + (entry.homeDemo ? pick(entry.homeDemo) + ".webp" : entry.image);
      cover.append(poster);
      media.append(cover);
      return cover;
    });
    const posters = covers.map(cover => cover.firstChild);
    function select(index) {
      clearTimeout(timer);
      if (index === current || (current !== -1 && !browser.isConnected)) return;
      const entry = mainProjects[index];
      const item = rail.children[index];
      const oldVideo = media.querySelector("video");
      if (oldVideo) {
        videoObserver.unobserve(oldVideo);
        oldVideo.pause();
        oldVideo.replaceWith(posters[current]);
      }
      if (current !== -1) {
        covers[current].classList.remove("visible");
        rail.children[current].removeAttribute("aria-current");
      }
      current = index;
      activeId = entry.id;
      item.setAttribute("aria-current", "true");
      const cover = covers[index];
      const poster = posters[index];
      poster.fetchPriority = "high";
      poster.src = poster.dataset.poster;
      cover.classList.add("visible");
      stage.setAttribute("href", item.getAttribute("href"));
      labels.forEach((label, i) => label.classList.toggle("visible", i === index));
      captions.forEach((copy, i) => copy.classList.toggle("visible", i === index));
      const preview = entry.homeDemo ? pick(entry.homeDemo) + ".mp4" : entry.preview;
      sound.hidden = !entry.homeDemo || still.matches;
      const audible = demoAudible && !sound.hidden;
      showSound(audible);
      if (preview && !still.matches) {
        const clip = element("video");
        clip.loop = clip.playsInline = true;
        clip.muted = clip.defaultMuted = !audible;
        clip.addEventListener("volumechange", () => {
          if (!clip.isConnected || sound.hidden) return;
          demoAudible = !clip.muted;
          showSound(demoAudible);
        });
        clip.preload = "none";
        clip.poster = cover.firstChild.getAttribute("src");
        const light = /^demos\/tela-refmod(-en)?\.mp4$/.test(preview);
        clip.src = "assets/" + (light ? preview.replace("demos/", "thumbs/") : preview);
        posters[index].replaceWith(clip);
        videoObserver.observe(clip);
      }
      if (rail.scrollWidth > rail.clientWidth) {
        rail.scrollLeft = item.offsetLeft + (item.offsetWidth - rail.clientWidth) / 2;
      }
    }

    const journalThumb = name => pick(journalDemo(name)).replace("demos/", "thumbs/") + ".webp";
    const stills = {
      tutorials: pick(latestTutorial.demo) + ".webp", bundle: "demos/bundle-print.webp",
      launcher: journalThumb("launcher"), skill: "agent-poster.webp", plugins: journalThumb("plugins")
    };
    mainProjects.forEach((entry, index) => {
      // Return links always bring the whole preview into view, including on phones.
      const anchor = element("span", "project-anchor");
      anchor.id = "feed-" + entry.id;
      browser.prepend(anchor);
      const item = link(detailUrl(entry.id), "", "project-option");
      item.id = "open-" + entry.id;
      const label = pick(entry.cardTitle ?? entry.title);
      item.setAttribute("aria-label", label);
      const thumb = element("span", "project-thumb thumb-" + entry.id);
      thumb.append(image(stills[entry.id]));
      item.append(thumb, element("span", "full-name", label), element("span", "short-name", pick(entry.short)));
      rail.append(item);
      item.addEventListener("pointerenter", event => {
        // Skip cards crossed in passing, but respond as soon as the pointer settles.
        if (event.pointerType === "mouse") timer = setTimeout(() => select(index), 40);
      });
      item.addEventListener("pointerleave", () => clearTimeout(timer));
      let touch = false;
      let previewOnly = false;
      item.addEventListener("pointerdown", event => {
        touch = event.pointerType === "touch" && event.isPrimary;
        previewOnly = touch && current !== index;
      });
      item.addEventListener("pointercancel", () => { touch = previewOnly = false; });
      item.addEventListener("pointerup", event => {
        if (previewOnly && event.isPrimary) select(index);
        touch = false;
      });
      item.addEventListener("focus", () => {
        if (!touch && item.matches(":focus-visible")) select(index);
      });
      item.addEventListener("click", event => {
        // A tap on an inactive thumbnail previews it. A second tap opens it.
        if (previewOnly && event.detail) event.preventDefault();
        previewOnly = false;
      });
      item.addEventListener("keydown", event => {
        const step = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[event.key];
        if (!step) return;
        event.preventDefault();
        rail.children[(index + step + mainProjects.length) % mainProjects.length].focus({preventScroll: true});
      });
    });

    let start;
    let swiped = false;
    stage.addEventListener("pointerdown", event => {
      swiped = false;
      if (event.pointerType !== "touch" || !event.isPrimary) return;
      start = event;
      stage.setPointerCapture(event.pointerId);
    });
    stage.addEventListener("pointercancel", () => { start = null; });
    stage.addEventListener("pointerup", event => {
      if (start?.pointerId !== event.pointerId) return;
      const dx = event.clientX - start.clientX;
      const dy = event.clientY - start.clientY;
      start = null;
      if (Math.abs(dx) < Math.max(36, Math.abs(dy) * 1.3)) return;
      swiped = true;
      select((current - Math.sign(dx) + mainProjects.length) % mainProjects.length);
    });
    stage.addEventListener("click", event => {
      if (swiped && event.detail) event.preventDefault();
    });
    select(Math.max(0, mainProjects.findIndex(p => p.id === activeId)));
    return browser;
  }

  const iconPaths = {
    volume: "M3 9h4l5-4v14l-5-4H3z M16 9a5 5 0 0 1 0 6 M19 6a9 9 0 0 1 0 12",
    muted: "M3 9h4l5-4v14l-5-4H3z M16 9l6 6m0-6-6 6",
  };
  function toolIcon(entry) {
    const icon = element("span", "tool-icon");
    icon.setAttribute("aria-hidden", "true");
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    const path = document.createElementNS(ns, "path");
    svg.setAttribute("viewBox", "0 0 24 24");
    path.setAttribute("d", iconPaths[entry.id]);
    svg.append(path);
    icon.append(svg);
    return icon;
  }

  function experimentLink(entry) {
    const row = element("article", "project");
    row.id = "feed-" + entry.id;
    const main = link(detailUrl(entry.id), "", "project-link");
    main.id = "open-" + entry.id;
    const copy = element("div", "project-copy");
    copy.append(element("h3", "", pick(entry.cardTitle ?? entry.title)),
      element("p", "", pick(entry.caption)));
    main.append(copy);
    row.append(main);
    return row;
  }

  function resourceIndex() {
    const nav = element("nav", "resource-index");
    nav.id = "comfy-resources";
    nav.setAttribute("aria-labelledby", "resource-index-heading");
    const heading = element("h3", "", pick(tr("ComfyUI 配套资源", "ComfyUI Resources")));
    heading.id = "resource-index-heading";
    nav.append(heading);
    const categories = [
      ["downloads", "整合包下载", "Get bundle"],
      ["models-download", "模型库", "Models"],
      ["workflow-download", "工作流", "Workflows"],
      ["prompts", "提示词", "Prompts"],
      ["platform-mirrors", "云端镜像", "Cloud Images"]
    ];
    for (const [id, zh, en] of categories) {
      const item = link("resources.html#" + id, tr(zh, en), "resource-link");
      if (id === "downloads") item.id = "download-bundle";
      nav.append(item);
    }
    return nav;
  }

  let stopSample;
  function voiceSample(slide) {
    const button = element("button", "listen-sample");
    button.type = "button";
    const label = element("span");
    const wave = element("span", "sample-wave");
    wave.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 5; i++) wave.append(element("i"));
    button.append(wave, label);
    const clip = element("audio", "sample-audio");
    clip.preload = "none";
    clip.setAttribute("aria-label", pick(tr("桃夭的声音", "Taoyao’s voice")));
    const line = element("span", "sample-line");
    const speak = [
      tr("有句话一直想告诉你。", "I’ve been meaning to tell you…"),
      tr("今天最想分享的好事……", "The best part of today…"),
      tr("就是遇见你。", "was meeting you.")
    ].map(pick);
    clip.addEventListener("timeupdate", () => {
      const text = speak[clip.currentTime < 2.78 ? 0 : clip.currentTime < 4.53 ? 1 : 2];
      if (line.textContent !== text) line.textContent = text;
    });
    const controls = element("div", "voice-preview");
    controls.append(clip, line, button);
    function setPlaying(on) {
      slide.classList.toggle("is-listening", on);
      button.setAttribute("aria-pressed", String(on));
      label.textContent = pick(on ? tr("停止试听", "Stop") : tr("试听桃夭", "Hear Taoyao"));
      rotation?.sync();
    }
    function stop() {
      clip.pause();
      setPlaying(false);
    }
    stopSample = stop;
    setPlaying(false);
    button.addEventListener("click", () => {
      if (slide.classList.contains("is-listening")) return stop();
      if (demoAudible) {
        demoAudible = false;
        const demo = document.querySelector("#covers video");
        if (demo) demo.muted = true;
      }
      if (!clip.src) clip.src = "assets/demos/taoyao.m4a";
      clip.currentTime = 0;
      line.textContent = speak[0];
      setPlaying(true);
      clip.play().catch(error => {
        if (error.name === "AbortError") return;
        stop();
        label.textContent = pick(tr("重新试听", "Retry"));
      });
    });
    clip.addEventListener("ended", stop);
    clip.addEventListener("error", stop);
    return controls;
  }

  let rotation;
  function appShelf() {
    const shelf = element("section", "app-shelf");
    shelf.id = "apps";
    shelf.setAttribute("aria-labelledby", "apps-heading");
    const head = element("div", "project-head");
    const title = element("h2", "", pick(tr("我做的APP", "Apps I Made")));
    title.id = "apps-heading";
    const choices = element("div", "app-choices");
    choices.setAttribute("role", "group");
    choices.setAttribute("aria-labelledby", title.id);
    const display = element("div", "app-slides");
    display.id = "app-display";
    head.append(title, choices);
    shelf.append(head, display);
    const controls = apps.map(product => {
      const anchor = element("span", "app-anchor");
      anchor.id = "feed-" + product.id;
      shelf.prepend(anchor);
      const button = element("button", "app-choice");
      button.type = "button";
      button.setAttribute("aria-controls", display.id);
      const name = product === app ? tr("叫我起床", "Wake Me Up") : product.title;
      const label = element("span", "", pick(name));
      button.append(image(product.icon), label);
      button.addEventListener("click", () => {
        show(product);
        rotation?.sync();
      });
      choices.append(button);
      return button;
    });
    const slides = apps.map(product => {
      const slide = element("div", "app-display");
      slide.setAttribute("role", "group");
      slide.setAttribute("aria-label", [pick(product.title), pick(product.purpose)].filter(Boolean).join(" · "));
      const preview = element("div", "app-screens");
      if (product.image) preview.append(image(product.image, "app-portrait"));
      for (const screen of product.screens) {
        if (screen.lightPreview) {
          const phone = element("span", "app-phone light-preview");
          phone.append(image(pick(screen)));
          preview.append(phone);
        } else {
          preview.append(image(pick(screen), "app-phone"));
        }
      }
      const copy = element("div", "app-copy");
      const heading = element("h3", "", pick(product.headline));
      const actions = element("div", "app-links");
      if (product === app) {
        const details = link(detailUrl(product.id), tr("兑换永久权益", "Lifetime access"), "app-details");
        details.id = "open-app";
        preview.append(voiceSample(slide));
        actions.append(details);
      }
      const store = link(product.links.find(item => item.primary).url,
        tr("App Store", "App Store (China)"), "app-store");
      if (product !== app) store.id = "open-" + product.id;
      if (product === app) actions.insertBefore(store, actions.lastChild);
      else actions.prepend(store);
      copy.append(heading, element("p", "", pick(product.summary)), actions);
      slide.append(copy, preview);
      display.append(slide);
      return slide;
    });
    function show(product) {
      if (product !== selectedApp) stopSample?.();
      selectedApp = product;
      slides.forEach((slide, i) => {
        slide.inert = product !== apps[i];
        controls[i].setAttribute("aria-pressed", String(!slide.inert));
      });
    }
    let touchStart;
    display.addEventListener("pointerdown", event => {
      if (event.pointerType !== "touch" || !event.isPrimary || !event.target.closest(".app-screens")) return;
      if (event.target.closest(".voice-preview")) return;
      touchStart = event;
      display.setPointerCapture(event.pointerId);
    });
    display.addEventListener("pointercancel", () => { touchStart = null; });
    display.addEventListener("pointerup", event => {
      if (touchStart?.pointerId !== event.pointerId) return;
      const dx = event.clientX - touchStart.clientX;
      touchStart = null;
      if (Math.abs(dx) < 42) return;
      show(apps[(apps.indexOf(selectedApp) - Math.sign(dx) + apps.length) % apps.length]);
      rotation?.sync();
    });
    show(selectedApp);
    const stopAway = () => { if (document.hidden) stopSample?.(); };
    const sampleObserver = new IntersectionObserver(([change]) => {
      if (!change.isIntersecting) stopSample?.();
    });
    sampleObserver.observe(display);
    document.addEventListener("visibilitychange", stopAway);
    function disposeSample() {
      sampleObserver.disconnect();
      document.removeEventListener("visibilitychange", stopAway);
      stopSample?.();
      stopSample = null;
    }
    if (still.matches || apps.length < 2) {
      display.setAttribute("aria-live", "polite");
      rotation = {sync() {}, dispose: disposeSample};
      return shelf;
    }

    let timer;
    let visible = false;
    let hovering = false;
    function syncRotation() {
      clearTimeout(timer);
      const paused = !visible || hovering || document.hidden || shelf.matches(":focus-within") || shelf.querySelector(".is-listening");
      display.setAttribute("aria-live", paused ? "polite" : "off");
      if (paused) return;
      timer = setTimeout(() => {
        show(apps[(apps.indexOf(selectedApp) + 1) % apps.length]);
        syncRotation();
      }, 12000);
    }
    display.addEventListener("pointerenter", event => {
      if (event.pointerType === "mouse") {
        hovering = true;
        syncRotation();
      }
    });
    display.addEventListener("pointerleave", () => {
      hovering = false;
      syncRotation();
    });
    shelf.addEventListener("focusin", syncRotation);
    shelf.addEventListener("focusout", () => queueMicrotask(syncRotation));
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.5;
      syncRotation();
    }, {threshold: 0.5});
    observer.observe(display);
    document.addEventListener("visibilitychange", syncRotation);
    rotation = {
      sync: syncRotation,
      dispose() {
        disposeSample();
        clearTimeout(timer);
        observer.disconnect();
        document.removeEventListener("visibilitychange", syncRotation);
      }
    };
    syncRotation();
    return shelf;
  }

  function projectIndex() {
    const root = document.createDocumentFragment();
    const head = element("div", "project-head");
    const title = element("h2", "", pick(tr("我的 AI 教程与工具", "My AI Tutorials & Tools")));
    head.append(title);
    const projects = element("section");
    title.id = "projects-heading";
    projects.setAttribute("aria-labelledby", title.id);
    projects.append(head, projectBrowser(head), resourceIndex());
    const labHead = element("div", "project-head");
    const labTitle = element("h2", "", pick(tr("创作实验", "Creative Lab")));
    labTitle.id = "lab-heading";
    labHead.append(labTitle, element("small", "", pick(tr("工具自用中 · 可看演示", "Personal tools · Demos available"))));
    lab.replaceChildren(labHead);
    root.append(projects, appShelf());
    const block = element("div", "project-grid");
    for (const entry of entries.filter(item => item.group === "experiments")) block.append(experimentLink(entry));
    lab.append(block);
    return root;
  }

  const description = document.querySelector('meta[name="description"]');
  const homepageDescription = tr(description.content, "AI video tutorials, ComfyUI tools and resources, and two iOS apps by SweetValberry: PurrTime and Wake Me Up.");
  const detailUrl = id => document.documentElement.hasAttribute("data-static")
    ? encodeURIComponent(id) + "/"
    : "index.html?view=" + encodeURIComponent(id);
  for (const item of SHOWCASE_ITEMS) {
    if (item.recipeId) Object.defineProperty(item, "recipeUrl", {get: () => detailUrl(item.recipeId)});
  }

  function actions(links) {
    const group = element("div", "entry-actions");
    for (const item of links) {
      const node = link(item.url, item.label, item.primary ? "btn-ink" : "btn-soft");
      if (item.download) node.download = pick(item.download);
      group.append(node);
    }
    return group;
  }

  function section(title, className = "") {
    const block = element("section", className);
    block.append(element("h2", "", pick(title)));
    return block;
  }

  function list(title, rows, headLink = null) {
    const group = element("section", "entry-list");
    if (headLink) {
      const head = element("div", "entry-list-head");
      head.append(element("h2", "", pick(title)), link(headLink.url, headLink.label, "entry-list-more"));
      group.append(head);
    } else {
      group.append(element("h2", "", pick(title)));
    }
    const items = element("div", "index-list");
    for (const row of rows) {
      const item = link(row.url, "", "index-row");
      const copy = element("div", "row-main");
      copy.append(element("strong", "row-title", pick(row.title)),
        element("span", "row-desc", pick(row.desc)));
      item.append(copy);
      if (row.published) {
        const date = element("time", "row-date", row.published);
        date.dateTime = row.published;
        item.append(date);
      } else if (row.source) {
        item.append(element("span", "row-source", pick(row.source)));
      }
      items.append(item);
    }
    group.append(items);
    return group;
  }

  function player(file, poster, title) {
    const video = element("video", "entry-clip");
    video.controls = video.playsInline = true;
    video.preload = "none";
    video.setAttribute("aria-label", pick(title));
    if (poster) video.poster = "assets/" + poster;
    else video.preload = "metadata";
    video.src = "assets/" + file;
    video.addEventListener("play", () => {
      if (video.closest(".is-comparing")) return;
      for (const other of detail.querySelectorAll("video")) if (other !== video) other.pause();
    });
    return video;
  }

  let activeFlow = history.state?.topicFlow, editTimer;
  // Reuse the static page's images when wiring up the interactive examples.
  const topicPhotos = new Map();
  function topicPhoto(path) {
    return topicPhotos.get("assets/" + path) || image(path);
  }

  function renderTopic(container, entry) {
    const head = document.querySelector(".entry-head");
    head.querySelectorAll(".topic-tools,.topic-cover").forEach(node => node.remove());
    const lesson = guide.tutorial;
    const editions = tutorialEditions[language];
    const editionFor = part => editions.find(item => item.id === pick(part.video));
    const episodeFor = flow => entry.series.find(part => part.id === flow.id) || entry.series.at(-1);
    if (!activeFlow) activeFlow = params.get("mode");
    if (entry.series && !entry.flows.some(flow => flow.id === activeFlow)) activeFlow = entry.series.at(-1).id;
    const initial = entry.flows.find(flow => flow.id === activeFlow) || entry.flows[0];
    const edition = entry.series ? editionFor(episodeFor(initial)) : editions.find(item => item.url === pick(lesson.url));
    const watch = element("span", "topic-watch", pick(tr("在 B 站观看完整教程", "Watch the full tutorial on YouTube")));
    watch.prepend(element("span", "topic-play"));
    const poster = link(edition.url, "", "topic-cover");
    const cover = topicPhoto(edition.cover);
    cover.loading = "eager";
    cover.alt = edition.title;
    poster.append(cover, watch);
    const tools = element("div", "topic-tools");
    head.append(tools, poster);
    const shelf = element("div", "topic-shelf");
    shelf.hidden = true;
    const setup = topicNotes(entry.setup);
    setup.id = "topic-setup";
    const models = element("div", "topic-models");
    models.id = "topic-models";
    function syncLesson(flow) {
      const profile = flow.models ? {...guide, models:flow.models} : guide;
      if (profile.models.length) models.replaceChildren(...modelTable(profile).querySelectorAll("table,.recipe-model-footer"));
      if (!entry.series) return;
      const episode = episodeFor(flow);
      const lesson = editionFor(episode);
      if (cover.getAttribute("src") !== "assets/" + lesson.cover) cover.src = "assets/" + lesson.cover;
      cover.alt = lesson.title;
      poster.href = lesson.url;
      const part = entry.series.indexOf(episode) + 1;
      watch.lastChild.textContent = pick(tr("第 " + part + " 期 · 在 B 站观看完整教程", "Part " + part + " · Watch on YouTube"));
      document.querySelector("#entry-back").href = detailUrl("tutorials") + "#lesson-tela-" + episode.id;
    }
    const panels = [[models, "models", entry.series ? tr("模型清单", "Models") : tr("示例所需模型", "Models")],
      [setup, "plugins", entry.install ? tr("安装说明","Setup") : entry.series ? tr("插件安装", "Setup") : tr("版本与插件", "Requirements")]];
    if (entry.install) {
      const install = link(entry.install.url, entry.install.label, "topic-action");
      install.prepend(recipeIcon("download"));
      tools.append(install);
      panels.shift();
    }
    if (entry.series) {
      head.querySelector(".entry-title").append(element("span", "series-status", pick(tr("持续更新", "Ongoing"))));
      const list = element("nav", "series-list");
      list.id = "topic-series";
      list.setAttribute("aria-label", pick(tr("系列教程","Video tutorials")));
      entry.series.forEach((part, i) => {
        const row = link(editionFor(part).url, "", "series-row");
        row.append(element("span", "", pick(tr("第 " + (i + 1) + " 期", "Part " + (i + 1)))),
          element("strong", "", pick(part.name)),
          element("span", "", pick(tr("去 B 站观看 ↗", "YouTube ↗"))));
        list.prepend(row);
      });
      const count = entry.series.length;
      panels.unshift([list, "episodes", tr("全部 " + count + " 期", "All " + count + " videos")]);
    }
    for (const [panel, icon, label] of panels) {
      panel.hidden = true;
      const button = element("button", "topic-tool");
      button.type = "button";
      button.setAttribute("aria-controls", panel.id);
      button.setAttribute("aria-expanded", "false");
      button.append(recipeIcon(icon), pick(label), element("span", "topic-chevron"));
      tools.append(button);
      shelf.append(panel);
      button.addEventListener("click", () => {
        const open = panel.hidden;
        for (const other of tools.querySelectorAll("button")) other.setAttribute("aria-expanded", String(open && other === button));
        for (const other of shelf.children) other.hidden = !open || other !== panel;
        shelf.hidden = !open;
      });
    }
    const extra = entry === motionTopic && entries.find(item => item.id === "scail-jade")?.clip;
    const tips = section(tr("使用注意事项", "Usage notes"), "topic-tips");
    tips.append(topicNotes(entry.notes));
    if (entry.series) setup.querySelector("dd").append(" ", link(classroom.plugins[0].url, tr("获取插件 ↗","Get the plugin ↗"),"film-link"));
    if (entry === longTopic) setup.querySelector("dd").append(" ", link(storyGuide.plugins[0].url, tr("获取插件 ↗","Get the plugin ↗"),"film-link"));
    container.append(shelf, topicFlows(entry, syncLesson), tips);
    const examples = (extra ? [...guide.clips, extra] : guide.clips)
      .filter(clip => !entry.flows.some(flow => flow.recipe === clip.pageId));
    if (examples.length) container.append(topicPrints(examples));
  }

  let pauseMotion;
  if (detailEntry === motionTopic) {
    window.addEventListener("pagehide", () => pauseMotion?.());
    document.addEventListener("visibilitychange", () => { if (document.hidden) pauseMotion?.(); });
  }

  function workflowDownloads(files, path = "", prefix = "") {
    const controls = element("div", "topic-controls");
    for (const [file, label, filename] of files) {
      const action = link("assets/" + path + file, label, "topic-action");
      action.download = filename || prefix + file;
      action.prepend(recipeIcon("download"));
      controls.append(action);
    }
    return controls;
  }

  function zoomCaption(media, label, beforeOpen) {
    const caption = element("figcaption");
    const open = element("button", "flow-zoom", label);
    open.type = "button";
    open.title = pick(tr("放大查看", "View larger"));
    open.setAttribute("aria-label", open.title + " · " + label);
    open.append(recipeIcon("expand"));
    open.addEventListener("click", () => {
      beforeOpen?.();
      viewMedia(media, label);
    });
    caption.append(open);
    return caption;
  }

  function viewMedia(media, label) {
    pauseMotion?.();
    if (media.tagName === "IMG") {
      const frame = element("span", "recipe-shot-frame topic-photo");
      frame.style.setProperty("--photo-ratio", media.naturalWidth / media.naturalHeight || 1);
      const full = media.cloneNode();
      if (media.dataset.full) full.src = media.dataset.full;
      frame.append(full);
      enlargeShot(frame, label);
      return;
    }
    const clip = element("video", "topic-clip");
    clip.muted = clip.controls = clip.playsInline = true;
    clip.loop = true;
    clip.poster = "assets/" + media.dataset.poster;
    clip.src = media.dataset.clip;
    const viewer = openViewer(label, clip);
    viewer.addEventListener("close", () => {
      clip.pause();
      clip.removeAttribute("src");
      clip.load();
    }, {once: true});
    clip.play().catch(() => {}); // Native controls remain available.
  }

  function motionPlayer() {
    const stage = element("div", "motion-stage");
    const row = element("div", "flow-demo motion-row");
    const bar = element("div", "motion-bar");
    const frames = new Map();
    function frame(media, zh, en) {
      const tile = element("figure");
      tile.append(media, zoomCaption(media, pick(tr(zh, en))));
      return tile;
    }
    function symbol(name) {
      const sign = element("span", "flow-" + name);
      sign.setAttribute("aria-hidden", "true");
      return sign;
    }
    function preview(id, poster) {
      if (frames.has(id)) return frames.get(id);
      const video = element("video");
      video.muted = video.playsInline = true;
      video.preload = "none";
      video.dataset.poster = poster;
      video.dataset.clip = "assets/tutorials/scail-2/" + id + ".mp4";
      video.setAttribute("aria-hidden", "true");
      video.addEventListener("error", () => {
        if (active && (video === driver || video === output)) stop(true);
      });
      video.addEventListener("ended", () => {
        if (active && video.ended && (video === driver || video === output)) { progress(); stop(); }
      });
      frames.set(id, video);
      return video;
    }
    // A reused video keeps its last decoded frame instead of showing its poster.
    function screenFor(video) {
      const screen = element("div", "motion-screen");
      screen.append(topicPhoto(video.dataset.poster), video);
      return screen;
    }
    let driver;
    const driving = element("figure");
    const result = element("figure");
    row.append(element("figure"), symbol("plus"),
      driving, symbol("arrow"), result);
    const play = element("button", "topic-action motion-play");
    play.type = "button";
    const timeline = element("input", "motion-scrub");
    timeline.type = "range";
    timeline.min = timeline.value = "0";
    timeline.step = "0.01";
    timeline.setAttribute("aria-label", pick(tr("同步播放进度", "Playback position")));
    const timer = element("span", "motion-clock");
    const message = element("div", "motion-message");
    message.setAttribute("role", "status");
    bar.append(play, timeline, timer);
    let output, active = false, playbackId = 0, raf;
    const start = tr("同步播放", "Play both");
    const pause = tr("暂停", "Pause");
    function progress() {
      timeline.value = driver.currentTime;
      timer.textContent = driver.currentTime.toFixed(1) + " / " + Number(timeline.max).toFixed(1) + " s";
      timeline.setAttribute("aria-valuetext", timer.textContent);
    }
    function stop(error = false) {
      playbackId++;
      cancelAnimationFrame(raf);
      active = false;
      driver?.pause();
      output?.pause();
      play.textContent = pick(start);
      play.classList.remove("is-playing");
      message.textContent = error ? pick(tr("预览加载失败，请点播放重试。", "Preview unavailable. Press play to retry.")) : "";
    }
    function tick() {
      if (!stage.isConnected || document.hidden) return stop();
      const drift = output.currentTime - driver.currentTime;
      if (!output.seeking && !driver.seeking && Math.abs(drift) > 0.09) {
        const ahead = drift > 0 ? output : driver;
        ahead.currentTime = Math.min(driver.currentTime, output.currentTime);
      }
      progress();
      if (driver.ended || output.ended) return stop();
      raf = requestAnimationFrame(tick);
    }
    async function toggle() {
      if (active) return stop();
      active = true;
      const action = ++playbackId;
      play.classList.add("is-playing");
      play.textContent = pick(pause);
      const at = driver.ended || output.ended ? 0 : driver.currentTime;
      const pair = [driver, output];
      message.textContent = "";
      const slow = setTimeout(() => {
        if (action === playbackId) message.textContent = pick(tr("正在加载两段预览…", "Loading both previews…"));
      }, 450);
      try {
        for (const video of pair) {
          if (!video.hasAttribute("src") || video.error) video.src = video.dataset.clip;
          if (video.readyState) video.currentTime = at;
        }
        // Start both requests on the gesture. Hold the faster clip at its first frame.
        await Promise.all(pair.map(async video => {
          await video.play();
          if (action === playbackId && pair.some(v => v.readyState < 3)) video.pause();
        }));
        if (action !== playbackId) return;
        if (pair.some(video => video.paused)) {
          await Promise.all(pair.filter(video => video.paused).map(video => video.play()));
        }
        if (action !== playbackId) return;
        message.textContent = "";
        timeline.max = String(driver.duration);
        timeline.disabled = false;
        row.classList.remove("is-still");
        tick();
      } catch {
        if (action === playbackId) stop(true);
      } finally { clearTimeout(slow); }
    }
    play.addEventListener("click", toggle);
    timeline.addEventListener("input", () => {
      row.classList.remove("is-still");
      driver.currentTime = output.currentTime = timeline.valueAsNumber;
      progress();
    });
    const folder = "tutorials/scail-2/";
    stage.append(row, bar, message);
    pauseMotion = stop;
    return flow => {
      stop();
      const photo = topicPhoto(flow.ref);
      photo.alt = pick(flow.title);
      row.firstElementChild.replaceWith(frame(photo, "角色参考图", "Character"));
      const previous = [driver, output];
      driver = preview(flow.driver, folder + flow.driver + ".webp");
      output = preview(flow.result, folder + flow.result + ".webp");
      for (const video of previous) {
        if (video && video !== driver && video !== output && video.networkState === video.NETWORK_LOADING) {
          video.removeAttribute("src");
          video.load();
        }
      }
      row.classList.add("is-still");
      driving.replaceChildren(screenFor(driver), zoomCaption(driver, pick(tr("驱动视频", "Motion"))));
      const caption = flow.id === "replace" ? tr("替换结果", "Result") : tr("迁移结果", "Result");
      result.replaceChildren(screenFor(output), zoomCaption(output, pick(caption)));
      for (const video of [driver, output]) if (video.readyState) video.currentTime = 0;
      timeline.max = String(81 / 30);
      timeline.disabled = !output.readyState || !driver.readyState;
      progress();
      return stage;
    };
  }

  function editCarousel(demo, slides, photo, instruction, options = {}) {
    const frame = element("figure");
    const stack = button("edit-stack", "", () => {
      playing = !playing;
      refresh();
    });
    let caption = element("figcaption");
    const line = element("span");
    let copy = element("button");
    let shown;
    if (!options.onChange) instruction.append(line, copy);
    instruction.addEventListener("click", () => {
      playing = false;
      refresh();
    });
    const controls = element("div", "edit-nav");
    controls.setAttribute("role", "group");
    controls.setAttribute("aria-label", pick(tr("编辑效果轮播", "Edit slideshow")));
    const dots = element("div", "edit-dots");
    const start = slides.findIndex(([id]) => id === options.effect);
    let current = Math.max(0, start);
    let playing = start < 0 && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    function button(className, label, click) {
      const control = element("button", className);
      control.type = "button";
      control.setAttribute("aria-label", pick(label));
      control.addEventListener("click", click);
      return control;
    }
    function advance() {
      if (!demo.isConnected) return;
      const box = stack.getBoundingClientRect();
      const upcoming = (current + 1) % slides.length;
      if (!document.hidden && !instruction.contains(document.activeElement) && !caption.contains(document.activeElement)
          && !options.actions?.querySelector("a:hover, a:focus")
          && box.bottom > 0 && box.top < innerHeight && stack.children[upcoming].naturalWidth) {
        current = upcoming;
        refresh();
      } else editTimer = setTimeout(advance, 1000);
    }
    function choose(index) {
      playing = false;
      current = (index + slides.length) % slides.length;
      refresh();
    }
    slides.forEach(([id, label], index) => {
      const image = photo(id, pick(label));
      stack.append(image);
      dots.append(button("edit-dot", label, () => choose(index)));
    });
    const previous = button("edit-prev", tr("上一张", "Previous edit"), () => choose(current - 1));
    const next = button("edit-next", tr("下一张", "Next edit"), () => choose(current + 1));
    controls.append(previous, dots, next);
    function refresh() {
      clearTimeout(editTimer);
      const [id, label, prompt] = slides[current];
      if (shown !== id) {
        shown = id;
        if (options.onChange) options.onChange(id);
        else {
          line.textContent = pick(prompt);
          const nextCopy = copyButton(line.textContent, tr("复制指令", "Copy prompt"));
          copy.replaceWith(nextCopy);
          copy = nextCopy;
        }
        const nextCaption = zoomCaption(stack.children[current], pick(label), () => choose(current));
        caption.replaceWith(nextCaption);
        caption = nextCaption;
      }
      stack.title = pick(playing ? tr("点击暂停轮播", "Click to pause") : tr("点击继续轮播", "Click to resume"));
      stack.setAttribute("aria-label", caption.textContent + " · " + stack.title);
      frame.setAttribute("aria-live", playing ? "off" : "polite");
      slides.forEach((_, index) => {
        stack.children[index].setAttribute("aria-hidden", String(index !== current));
        dots.children[index].setAttribute("aria-pressed", String(index === current));
      });
      if (playing) editTimer = setTimeout(advance, 4000);
    }
    frame.append(stack, caption);
    demo.append(frame, controls);
    refresh();
  }

  function filmDemo(flow) {
    const demo = element("div", "flow-demo film-demo" + (flow.tall ? " film-tall" : ""));
    if (flow.inputs) {
      const refs = element("div", "film-inputs");
      for (const [source, caption] of flow.inputs) {
        const frame = element("figure");
        const img = topicPhoto(source + ".webp");
        img.alt = pick(caption);
        const pause = flow.endings ? () => demo.querySelector("video")?.pause() : undefined;
        frame.append(img, zoomCaption(img, img.alt, pause));
        refs.append(frame);
      }
      demo.append(refs);
    }
    const frame = element("figure", "topic-film-frame");
    const start = element("button", "film-start");
    const poster = topicPhoto(pick(flow.film) + ".webp");
    start.type = "button";
    start.setAttribute("aria-label", pick(tr("播放示例","Play example")) + " · " + pick(flow.title));
    start.append(poster, element("span", "topic-play"));
    start.addEventListener("click", () => {
      const video = element("video");
      video.controls = video.playsInline = video.loop = true;
      video.setAttribute("aria-label", pick(flow.title));
      video.muted = !flow.sound;
      video.src = "assets/" + pick(flow.preview || flow.film) + ".mp4";
      if (flow.cues) video.addEventListener("timeupdate", () => {
        const current = flow.cues.findLastIndex(([at]) => video.currentTime >= (at[language] ?? at));
        frame.querySelectorAll(".shot-links button").forEach((button,i) =>
          button.setAttribute("aria-pressed", String(i === current)));
      });
      start.replaceWith(video);
      video.addEventListener("error", () => {
        video.replaceWith(start);
        start.title = pick(tr("加载失败，点击重试","Unable to load. Click to retry."));
      }, {once:true});
      video.play().catch(() => {});
    });
    frame.append(start);
    if (flow.tall) frame.append(element("figcaption", "", pick(tr("生成结果","Result"))));
    demo.append(frame);
    return demo;
  }

  function shotLinks(flow, demo) {
    const row = element("figcaption", "shot-links");
    for (const [at, title] of flow.cues) {
      const seconds = at[language] ?? at;
      const button = element("button", "", pick(title));
      button.type = "button";
      button.prepend(element("span", "", "0:" + String(Math.round(seconds)).padStart(2, "0")));
      button.addEventListener("click", () => {
        demo.querySelector(".film-start")?.click();
        const video = demo.querySelector("video");
        video.currentTime = seconds;
        video.play().catch(() => video.focus());
      });
      row.append(button);
    }
    return row;
  }

  function samplingChoices(flow, demo, onSelect) {
    const row = element("figcaption", "shot-links");
    const choices = flow.baseline ? [
      [speedPath+"base", tr("原版 20 步","Original 20 steps"), flow.baseline],
      [flow.film, flow.label]
    ] : [
      [speedPath+"pika",tr("一采 · 864 × 480","First · 864 × 480"), speedTopic.flows.find(test => test.id === "pika")],
      [flow.film,tr("二采 · 1280 × 704","Second · 1280 × 704")]
    ];
    for (const [film,label,test = flow] of choices) {
      const button = element("button", "", pick(label));
      button.type = "button";
      button.setAttribute("aria-pressed",String(flow.film === film));
      button.addEventListener("click", () => {
        if (button.getAttribute("aria-pressed") === "true") return;
        const current = demo.querySelector("video");
        const resume = current && !current.paused;
        current?.pause();
        const start = filmDemo({film, title:label, sound:true}).querySelector(".film-start");
        row.previousElementSibling.replaceWith(start);
        onSelect(test);
        for (const item of row.children) item.setAttribute("aria-pressed",String(item === button));
        if (resume) start.click();
      });
      row.append(button);
    }
    return row;
  }

  function upscaleDemo(flow) {
    const demo = element("div", "flow-demo film-demo");
    const frame = element("figure");
    const scene = element("div", "upscale-crop");
    const slider = element("input");
    slider.type = "range";
    slider.value = "50";
    slider.setAttribute("aria-label", pick(tr("拖动对比原片和放大结果","Compare original and upscaled frame")));
    slider.addEventListener("input", () => scene.style.setProperty("--split", slider.value + "%"));
    const handle = element("span", "upscale-handle", "‹  ›");
    handle.setAttribute("aria-hidden","true");
    scene.append(topicPhoto("tutorials/relayvsr/source.webp"), topicPhoto(flow.film + ".webp"), slider, handle);
    const bar = element("figcaption", "upscale-bar");
    const play = element("button", "film-link", pick(tr("播放成片","Play result")));
    play.type = "button";
    play.prepend(element("span", "topic-play"));
    play.addEventListener("click", () => {
      const clip = element("video", "upscale-video");
      clip.controls = clip.playsInline = clip.loop = true;
      clip.muted = true;
      clip.src = "assets/" + flow.film + ".mp4";
      openViewer(flow.title,clip).addEventListener("close", () => clip.pause(), {once:true});
      clip.play().catch(() => clip.focus());
    });
    bar.append(element("span","",pick(tr("原片局部","Original"))),play,element("span","",pick(flow.label)));
    frame.append(scene,bar);
    demo.append(frame);
    return demo;
  }

  function endingPicker(flow, demo, downloads) {
    const picker = element("figcaption", "film-endings");
    picker.setAttribute("role", "group");
    const label = pick(tr("切换结局", "Ending"));
    picker.setAttribute("aria-label", label);
    picker.append(element("span", "", label));
    const action = downloads.querySelector('[href$="tela-refmod.json"]');
    for (const [file, name] of flow.endings) {
      const button = element("button", "", pick(name));
      button.type = "button";
      button.setAttribute("aria-pressed", String(flow.film.endsWith("/" + file)));
      button.addEventListener("click", () => {
        if (button.getAttribute("aria-pressed") === "true") return;
        demo.querySelector("video")?.pause();
        for (const item of picker.querySelectorAll("button")) item.setAttribute("aria-pressed", String(item === button));
        const next = filmDemo({...flow, inputs:null, film:"tutorials/tela/" + file, title:name});
        demo.querySelector(".topic-film-frame > :first-child").replaceWith(next.querySelector(".film-start"));
        action.download = "tela-" + file + ".json";
        action.href = "assets/tutorials/tela/" + action.download;
      });
      picker.append(button);
    }
    return picker;
  }

  // The recorded CreateBoundingBoxes node stores coordinates on a 1024-unit grid.
  function boxPlan(source) {
    const canvas = element("div", source ? "box-photo" : "box-plan");
    if (source) canvas.append(source);
    const boxes = source ? [[32,320,192,256], [736,352,256,448]] : [
      [128,32,768,160,"WILD & SMALL"], [96,448,288,544,tr("小猫","Cat")],
      [416,608,320,384,tr("红蘑菇","Mush\u00adroom")], [768,768,256,224,tr("雏菊","Daisy")]
    ];
    const pct = v => v / 1024 * 100 + "%";
    for (const [x,y,w,h,label] of boxes) {
      const box = element("span", "", label ? pick(label) : "");
      Object.assign(box.style, {left:pct(x), top:pct(y), width:pct(w), height:pct(h)});
      canvas.append(box);
    }
    return canvas;
  }


  function examplePrompts({pictures, prompts}, initial) {
    const panel = element("details", "example-prompts");
    const summary = element("summary", "", pick(tr("查看提示词", "View prompt")));
    summary.append(element("span", "topic-chevron"));
    const header = element("div", "example-prompt-head");
    const choices = element("div", "example-prompt-choices");
    const text = element("div", "example-prompt-text");
    const label = tr("提示词", "Prompt");
    function setPrompt(value) {
      text.textContent = value;
      header.lastElementChild.replaceWith(copyButton(value, tr("复制提示词", "Copy prompt")));
    }
    function select(index) {
      for (const [i, button] of Array.from(choices.children).entries()) {
        button.setAttribute("aria-pressed", String(i === index));
      }
      setPrompt(prompts[index]);
    }
    if (prompts) {
      choices.setAttribute("role", "group");
      choices.setAttribute("aria-label", pick(label));
      pictures.forEach(([, title], index) => {
        const button = element("button", "", pick(title));
        button.type = "button";
        button.addEventListener("click", () => select(index));
        choices.append(button);
      });
    }
    header.append(choices, element("span"));
    panel.append(summary, header, text);
    if (prompts) select(0);
    else setPrompt(initial);
    return {panel, setPrompt};
  }

  function alphaBackground(images) {
    const picker = element("div", "alpha-picker");
    const title = pick(tr("预览底色", "Preview background"));
    picker.setAttribute("role", "group");
    picker.setAttribute("aria-label", title);
    picker.append(element("span", "", title));
    const choices = [["grid", tr("棋盘格", "Checkerboard")], ["light", tr("白色", "White")], ["dark", tr("深色", "Dark")]];
    function select(value) {
      for (const img of images) img.dataset.backdrop = value;
      for (const button of picker.querySelectorAll("button")) {
        button.setAttribute("aria-pressed", String(button.dataset.backdrop === value));
      }
    }
    for (const [value, label] of choices) {
      const button = element("button");
      button.type = "button";
      button.dataset.backdrop = value;
      button.title = pick(label);
      button.setAttribute("aria-label", button.title);
      button.addEventListener("click", () => select(value));
      picker.append(button);
    }
    select(images[0].dataset.backdrop || "grid");
    return picker;
  }

  function topicFlows(entry, syncLesson) {
    const block = section(entry.flowTitle || tr("教程配套工作流", "Tutorial workflows"), "topic-flows");
    if (entry.film) block.classList.add("film-flows");
    const tabs = element("div", "flow-modes");
    tabs.setAttribute("role", "group");
    tabs.setAttribute("aria-label", block.firstChild.textContent);
    const stage = element("div", "flow-example");
    stage.setAttribute("aria-live", "polite");
    stage.id = "topic-example";
    const renderMotion = entry === motionTopic ? motionPlayer() : null;
    const path = "tutorials/" + entry.id + "/";
    const photo = (id, alt) => {
      const small = [kleinTopic, qwenTopic, kreaTopic].includes(entry) && !id.endsWith("-source");
      const img = topicPhoto(path + id + (small ? "-small.webp" : ".webp"));
      if (small) img.dataset.full = "assets/" + path + id + ".webp";
      img.alt = alt;
      return img;
    };

    const flowKey = "tutorial-flow:" + entry.id;
    if (!activeFlow && params.has("work")) {
      try { activeFlow = sessionStorage.getItem(flowKey); } catch { /* Storage is optional. */ }
    }
    function show(flow) {
      clearTimeout(editTimer);
      activeFlow = flow.id;
      try { sessionStorage.setItem(flowKey, activeFlow); } catch { /* Private browsing. */ }
      for (const button of tabs.children) button.setAttribute("aria-pressed", String(button.value === flow.id));
      syncLesson(flow);
      if (flow.examples) {
        stage.replaceChildren(...flow.examples.map(example => {
          const row = element("div", "flow-example");
          renderExample(example, row);
          return row;
        }));
      } else renderExample(flow, stage);
    }
    function renderExample(flow, stage) {
      const copy = element("div", "flow-copy");
      copy.append(element("h3", "", pick(flow.title)));
      if (flow.film) {
        stage.querySelector("video")?.pause();
        const demo = flow.compare ? upscaleDemo(flow) : filmDemo(flow);
        if (flow.cues) demo.querySelector("figure").append(shotLinks(flow, demo));
        copy.append(element("p", "", pick(flow.body)));
        if (flow.refs) {
          const captions = element("figcaption", "swap-labels");
          captions.append(element("span","",pick(tr("原视频","Original"))),
            element("span","",pick(tr("替换后","Result"))));
          demo.querySelector("figure").append(captions);
          const refs = element("div", "flow-demo swap-refs");
          for (const [id, label] of flow.refs) {
            const frame = element("figure"), img = photo(id, pick(label));
            frame.append(img, zoomCaption(img, pick(label)));
            refs.append(frame);
          }
          copy.append(refs);
          stage.replaceChildren(demo, copy);
          return;
        }
        const downloads = workflowDownloads(Array.isArray(flow.files) ? flow.files : pick(flow.files));
        if (flow.benchmark) {
          demo.querySelector("figure").append(samplingChoices(flow, demo, test => {
            downloads.firstElementChild.replaceWith(workflowDownloads([test.files[0]]).firstElementChild);
            syncLesson(test);
          }));
          copy.append(element("p", "motion-setup", pick(tr(
            "将配套素材解压到 ComfyUI/custom_nodes/comfyui_mienodes/，重启后拖入 V3 工作流运行。",
            "Extract the ZIP into ComfyUI/custom_nodes/comfyui_mienodes/, restart ComfyUI and run the V3 workflow."))));
        }
        if (flow.endings) {
          demo.classList.add("film-pair");
          demo.querySelector(".topic-film-frame").append(endingPicker(flow, demo, downloads));
        }
        copy.append(downloads);
        if (flow.recipe) copy.append(link(detailUrl(flow.recipe), tr("查看完整复刻步骤 →","Full recreation guide →"), "topic-return"));
        stage.replaceChildren(demo, copy);
        return;
      }
      if (renderMotion) {
        const setup = element("p", "motion-setup", pick(tr(
          "把原图和驱动视频放入 ComfyUI/input，再将工作流拖入 ComfyUI 运行。",
          "Save the image and video to ComfyUI/input, then drag the workflow into ComfyUI and run it.")));
        copy.append(element("p", "", pick(flow.body)), setup, workflowDownloads(flow.files));
        copy.append(element("small", "flow-scope", pick(tr(
          "两份单人示例默认生成 81 帧（2.7 秒）。多人动作迁移和长视频制作见完整教程。",
          "Both solo examples generate 81 frames (2.7 seconds). The full tutorial also covers groups and longer videos."))));
        stage.replaceChildren(renderMotion(flow), copy);
        return;
      }
      const demo = element("div", "flow-demo flow-" + flow.id);
      if (flow.id === "layout") {
        const plan = element("figure");
        plan.append(boxPlan(), element("figcaption", "", pick(tr("选框布局", "Box layout"))));
        demo.append(plan);
      }
      if (flow.id === "reference") {
        const inputs = [["cat", tr("角色","Character")], ["dress", tr("服装","Dress")],
          ["tea", tr("饮料","Drink")], ["room", tr("场景","Room")]];
        for (const [id, label] of inputs) {
          const frame = element("figure");
          const media = topicPhoto("tutorials/image-reference/" + id + ".webp");
          media.alt = pick(label);
          frame.append(media, zoomCaption(media, pick(label)));
          demo.append(frame);
        }
      }
      const transparent = [];
      for (const [id, label, alpha] of flow.pictures) {
        const frame = element("figure");
        const media = flow.editWorkflows && !flow.source ? topicPhoto("tutorials/qwen-image-21/cutout-source.webp") : photo(id, pick(label));
        media.alt = pick(label);
        if (alpha) transparent.push(media);
        frame.append(id === "fan-source" ? boxPlan(media) : media, zoomCaption(media, pick(label)));
        demo.append(frame);
      }
      copy.append(element("p", "", pick(flow.body)));
      if (transparent.length) {
        demo.classList.add("flow-alpha");
        demo.append(alphaBackground(transparent));
      }
      const controls = workflowDownloads(flow.files, path, entry.id + "-");
      if (flow.editWorkflows) {
        const original = [[flow.source || "cutout-source.png", tr("下载原图", "Source image"), flow.source || "white-dress.png"]];
        controls.append(workflowDownloads(original, flow.source ? path : "tutorials/qwen-image-21/").firstElementChild);
      }
      if (flow.id === "reference") {
        const files = [["cat-room.zip", tr("下载参考图", "Source images")]];
        controls.append(workflowDownloads(files, "tutorials/image-reference/").firstElementChild);
      }
      const prompt = recipePrompts[path + flow.files[0][0]];
      const disclosure = prompt && examplePrompts(flow, prompt);
      if (flow.slides) {
        const instruction = disclosure?.panel || element("div", "edit-instruction");
        editCarousel(demo, flow.slides, photo, instruction, flow.editWorkflows ? {
          actions: copy, effect: params.get("effect"),
          onChange(id) {
            disclosure.setPrompt(recipePrompts[path + id + ".json"]);
            const workflow = controls.firstElementChild;
            workflow.href = "assets/" + path + id + ".json";
            workflow.download = entry.id + "-" + id + ".json";
          }
        } : undefined);
        if (!disclosure) copy.append(instruction);
      }
      copy.append(controls);
      if (disclosure) copy.append(disclosure.panel);
      if (flow.garments) {
        const sheet = element("div", "flow-sheet");
        const clothing = element("figure", "flow-clothing");
        clothing.append(sheet, element("figcaption", "", pick(tr("指定服装", "Selected clothing"))));
        const plus = element("span", "flow-plus");
        const arrow = element("span", "flow-arrow");
        plus.setAttribute("aria-hidden", "true");
        arrow.setAttribute("aria-hidden", "true");
        pick(flow.garments).forEach((item, i) => {
          const garment = photo(flow.id + "-" + (i + 2), item);
          const zoom = element("button");
          zoom.type = "button";
          zoom.setAttribute("aria-label", pick(tr("放大查看", "View larger")) + " · " + item);
          zoom.addEventListener("click", () => viewMedia(garment, item));
          zoom.append(garment);
          sheet.append(zoom);
        });
        demo.lastElementChild.before(plus, clothing, arrow);
      }
      stage.replaceChildren(demo, copy);
    }
    for (const flow of entry.flows) {
      const tab = element("button", "", pick(flow.label));
      tab.type = "button";
      tab.value = flow.id;
      tab.setAttribute("aria-controls", stage.id);
      tab.addEventListener("click", () => {
        show(flow);
        const url = new URL(location.href);
        if (entry.film || [kleinTopic,qwenTopic,kreaTopic].includes(entry)) url.searchParams.set("mode", flow.id);
        history.replaceState({...history.state, topicFlow: flow.id}, "", url);
      });
      tabs.append(tab);
    }
    show(entry.flows.find(flow => flow.id === activeFlow) || entry.flows[0]);
    block.append(tabs, stage);
    return block;
  }

  let printObserver;
  function topicPrints(clips) {
    printObserver?.disconnect();
    printObserver = new IntersectionObserver((changes, observer) => {
      for (const {target, isIntersecting} of changes) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        target.src = target.dataset.thumb;
      }
    }, {rootMargin: "360px 0px"});
    const gallery = section(tr("更多效果展示", "More examples"), "topic-prints");
    const options = element("div", "topic-options");
    const prints = clips.map(clip => {
      const size = clip.video ? clip.ratio || guide.ratio || "512 / 896" : clip.example?.size || clip.ratio;
      const [width, height] = size.split(/[×/]/).map(Number);
      return {clip, width, height, wide: width > height};
    });
    for (const {clip, width, height, wide} of prints.sort((a, b) => a.wide - b.wide)) {
      const title = pick(clip.workTitle);
      const page = link(detailUrl(clip.pageId), "", "topic-thumb");
      page.classList.toggle("is-wide", wide);
      page.style.setProperty("--print-ratio", width / height);
      page.setAttribute("aria-label", pick(tr("复刻《" + title + "》", "Recreate " + title)));
      page.dataset.hint = pick(tr("查看复刻", "View recipe"));
      if (clip.pageId === params.get("work")) page.classList.add("is-source");
      const thumb = element("img");
      thumb.alt = "";
      thumb.decoding = "async";
      const folder = wide && clip.example?.group === "h3-image" ? "tutorials/h3-image/" : "thumbs/";
      thumb.dataset.thumb = "assets/" + (clip.video ? clip.poster : folder + clip.pageId + ".webp");
      printObserver.observe(thumb);
      thumb.width = width;
      thumb.height = height;
      if (!clip.video) thumb.addEventListener("error", () => { thumb.src = "assets/" + clip.poster; }, {once: true});
      page.append(thumb);
      options.append(page);
    }
    const hint = element("span", "topic-gallery-hint", pick(tr(
      "点击作品查看完整效果和复刻步骤", "Open a work for the full result and steps to recreate it")));
    gallery.append(hint, options);
    return gallery;
  }

  function topicNotes(rows) {
    const notes = element("dl", "topic-notes");
    for (const [title, text, url] of rows) {
      const body = element("dd", "", pick(text));
      if (url) body.append(" ", link(url, tr("获取插件 ↗", "Get plugin ↗"), "film-link"));
      notes.append(element("dt", "", pick(title)), body);
    }
    return notes;
  }

  let tutorialTopic = "all";
  function tutorialIndex(container) {
    const channel = link(portfolio.channels, tr("去 B 站看全部视频", "All videos on YouTube"), "project-more tutorial-channel-cta");
    const head = document.querySelector("#entry-title");
    head.parentNode.querySelector(".tutorial-channel-cta")?.remove();
    head.after(channel);

    const topics = {
      all: tr("全部", "All"),
      video: tr("视频生成", "Video"),
      image: tr("图像生成", "Images"),
      practice: tr("创作实战", "Hands-on projects"),
      tools: tr("工具与插件", "Tools & plugins"),
      start: tr("新手入门", "Getting started")
    };
    const compact = {video: tr("视频", "Video"), image: tr("图像", "Images"),
      practice: tr("实战", "Projects"), tools: tr("工具", "Tools"), start: tr("入门", "Basics")};
    const filters = element("div", "tutorial-filters");
    filters.setAttribute("role", "group");
    filters.setAttribute("aria-label", pick(tr("按主题筛选教程", "Filter tutorials by topic")));
    const grid = element("div", "tutorial-grid");
    container.append(filters, grid);

    const episodes = tutorialEditions[language];
    const cards = episodes.map((item, index) => {
      const card = link(item.url, "", "tutorial-card");
      card.title = item.title;
      const cover = image(item.cover);
      if (index < 6) cover.loading = "eager";
      const text = element("div", "tutorial-copy");
      const title = (item.shortTitle || item.title).replaceAll(" · ", "\u00a0· ");
      text.append(element("h2", "", title));
      if (!index) card.append(element("span", "tutorial-sticker", pick(tr("最新", "Latest"))));
      card.append(cover, text);
      const episode = telaTopic.series.find(part => pick(part.video) === item.id);
      const topic = episode ? telaTopic : lessonTopics.find(entry => item.url === pick(entry.guide.tutorial.url));
      if (topic) {
        const pair = element("div", "topic-pair");
        pair.id = "lesson-" + topic.id + (episode ? "-" + episode.id : "");
        const base = detailUrl(topic.id);
        const target = episode ? base + (base.includes("?") ? "&" : "?") + "mode=" + episode.id : base;
        const topicLink = link(target, tr("查看专题", "View guide"), "topic-tag");
        topicLink.setAttribute("aria-label", topicLink.textContent + " · " + title);
        pair.append(card, topicLink);
        grid.append(pair);
        return pair;
      }
      grid.append(card);
      return card;
    });

    function display() {
      for (const button of filters.children) {
        button.setAttribute("aria-pressed", String(button.dataset.topic === tutorialTopic));
      }
      cards.forEach((card, i) => {
        card.hidden = tutorialTopic !== "all" && !episodes[i].topics?.includes(tutorialTopic);
      });
    }
    for (const [key, label] of Object.entries(topics)) {
      const button = element("button");
      button.type = "button";
      button.dataset.topic = key;
      button.setAttribute("aria-label", pick(label));
      button.append(element("span", "topic-full", pick(label)), element("span", "topic-small", pick(compact[key] || label)));
      button.addEventListener("click", () => {
        if (tutorialTopic === key) return;
        tutorialTopic = key;
        display();
      });
      filters.append(button);
    }
    display();
  }

  function pluginDirectory(container) {
    const featured = ["ComfyUI-MieNodes", "ComfyUI-CaptionThis", "ComfyUI-Mie-Tela"];
    const rows = featured
      .map(name => comfy.plugins.find(([title]) => title === name))
      .filter(Boolean)
      .map(([title, desc]) => ({title, desc, url: portfolio.repo + title, source: "GitHub ↗"}));
    container.append(list(tr("热门插件", "Popular plugins"), rows));
  }

  function catalogWorks() {
    const recipes = portfolio.recipeSets.flatMap(set => set.clips.filter(clip => !set.fromShowcase && clip.showInWorks !== false).map(clip => ({
      type: clip.video ? "video" : "image", ratio: clip.ratio || set.ratio || "512 / 896",
      image: "assets/" + clip.poster, previewVideo: clip.video && "assets/" + (clip.preview || clip.video),
      recipeId: clip.pageId, recipeUrl: detailUrl(clip.pageId),
      zh: {title: clip.workTitle.zh, sub: set.status.zh},
      en: {title: clip.workTitle.en, sub: set.status.en}
    })));
    // Keep direct recipe links usable for pieces removed from both galleries.
    const unlisted = new Set(["h3-ink"]);
    return [...SHOWCASE_ITEMS, ...recipes].filter(item => !unlisted.has(item.recipeId));
  }

  function workDirectory(container) {
    const controls = element("div", "work-filters");
    const grid = element("div", "work-grid");
    const filters = [["all", tr("全部", "All")], ["recipe", tr("复刻", "Recreate")],
      ["video", tr("视频", "Video")], ["image", tr("图像", "Images")]];
    const initial = params.get("type");
    const works = catalogWorks();
    if (works.every(item => item.recipeUrl)) filters.splice(1, 1);
    const itemsFor = type => type === "all" ? works
      : works.filter(item => type === "recipe" ? item.recipeUrl : item.type === type);
    function select(type) {
      for (const btn of controls.children) btn.setAttribute("aria-pressed", String(btn.dataset.type === type));
      const items = itemsFor(type);
      grid.replaceChildren(...items.map(item => buildWorkCard(item, false, {showRecipeLabel: false})));
    }
    for (const [type, name] of filters) {
      const button = element("button", "", pick(name));
      button.type = "button";
      button.dataset.type = type;
      const count = itemsFor(type).length;
      button.append(element("span", "", String(count)));
      button.addEventListener("click", () => {
        select(type);
        params.set("type", type);
        const url = new URL(location.href);
        url.search = params.toString();
        history.replaceState(null, "", url);
      });
      controls.append(button);
    }
    select(filters.some(([key]) => key === initial) ? initial : "all");
    container.append(controls, grid);
  }

  function example(title, text) {
    const block = section(title, "example-note");
    block.append(element("p", "", pick(text)));
    return block;
  }

  function skillGuide(container, entry) {
    const sample = example(tr("试着这样说", "Example request"),
      tr("“用文生图工作流画一张傍晚的天台。白床单被风吹起，远处是粉紫色的天空。”",
        "“Use the text-to-image workflow to show a rooftop at dusk, with white sheets billowing against a pink and violet sky.”"));
    const setup = section(tr("运行前的准备", "Before you start"), "skill-setup");
    setup.append(element("p", "", pick(tr("先启动本地或自托管的 ComfyUI，确认工作流需要的模型和节点已经装好。Agent 只会调用已注册的工作流。", "Start a local or self-hosted ComfyUI server and install the models and nodes your workflow needs. The agent runs registered workflows only."))),
      element("code", "", "pipx install comfyui-agent-skill-mie"));
    const demo = element("figure", "skill-demo");
    demo.append(player(entry.demo, entry.image, entry.title),
      element("figcaption", "", pick(tr("英文演示 · 1 分 08 秒。看 Agent 生成和编辑图片，再制作视频、语音和音乐。", "English demo · 1 min 08 sec. Generate and edit an image, then create video, speech and music."))));
    container.append(demo, actions([...entry.links].reverse()), setup, sample);
  }

  function comparison(container, entry) {
    const canvas = artwork(entry);
    const range = element("input");
    range.type = "range";
    range.value = 51;
    const label = element("label", "entry-slider", pick(tr("拖动滑块，对比同一张图的灰度版和彩色版。", "Drag the slider to compare grayscale and color versions of the same photo.")));
    canvas.firstChild.alt = pick(tr("天台落日与白床单", "White sheets on a rooftop at dusk"));
    range.addEventListener("input", () => canvas.style.setProperty("--split", range.value + "%"));
    label.prepend(range);
    container.append(canvas, label);
  }

  function videoStudy(container) {
    const study = element("div", "video-study");
    const row = element("div", "recipe-trio recipe-pair");
    const original = tr("原视频", "Original video");
    const generated = tr("生成结果", "Generated video");
    const driver = recipeVideo("recipe-input-video", "follow-video-original.mp4", "follow-video-original.webp", original);
    const result = recipeVideo("recipe-result-video", "follow-video-result.mp4", "follow-video-result.webp", generated);
    row.append(playableTile(driver, original), element("span", "recipe-operator", "→"), playableTile(result, generated));
    const tools = element("div", "recipe-tools");
    tools.append(comparisonControls(row, result, driver));
    study.append(row, tools);
    container.append(study);
  }

  function imageStudy(container) {
    const pair = element("div", "portrait-pair");
    const photos = [
      ["original", 720, tr("原图", "Original"), tr("穿粉色开衫的女孩把纸袋递向镜头", "A woman in a pink cardigan offers a paper bag to the camera")],
      ["result", 832, tr("生成结果", "Generated image"), tr("女孩双手捧着纸袋，身后是红色出租车", "She holds the bag against her chest with a red taxi behind her")]
    ];
    for (const [key, width, label, alt] of photos) {
      const photo = image("follow-image-" + key + ".webp");
      photo.alt = pick(alt);
      photo.width = width;
      photo.height = 1280;
      photo.loading = "eager";
      const frame = element("span", "recipe-shot-frame");
      frame.append(photo);
      const button = element("button", "portrait-print");
      button.type = "button";
      button.title = pick(tr("点击放大", "Click to enlarge"));
      button.append(frame, element("span", "portrait-label", pick(label)));
      button.addEventListener("click", () => enlargeShot(frame, label));
      pair.append(button);
    }
    container.append(pair);
  }

  function interfacePreview(src, alt) {
    const preview = link("assets/" + src, "", "interface-preview");
    preview.target = "_blank";
    preview.rel = "noopener";
    const screenshot = image(src);
    screenshot.alt = pick(alt);
    preview.append(screenshot, element("span", "", pick(tr("放大查看界面截图", "Open full-size screenshot"))));
    return preview;
  }

  function templatePreview(container, entry) {
    const preview = interfacePreview(entry.image, tr("视频模板库中的景深卡片穿行转场", "A card transition in the video template library"));
    container.append(preview, example(tr("片头转场 · 景深卡片穿行", "Opening transition · Passing cards"),
      tr("这个 2.5 秒的转场让卡片从镜头前依次掠过，适合放在片头，或用来分隔教程章节。", "Cards pass the camera one by one in this 2.5-second transition, designed for intros and chapter breaks.")));
  }

  // The page and its downloads use the same work-specific configuration.
  let guide = detailEntry?.guide;
  const isZh = () => language === "zh";

  function breakableCode(value) {
    const code = element("code");
    for (const part of value.split(/(?=_|\.safetensors$)/)) {
      if (code.firstChild) code.append(element("wbr"));
      code.append(part);
    }
    return code;
  }

  function kvLine(label, value, display = value) {
    const line = element("div", "recipe-kv");
    line.append(element("span", "recipe-kv-label", pick(label)));
    const v = element("span", "recipe-kv-value");
    v.append(breakableCode(display), copyButton(value));
    line.append(v);
    return line;
  }

  function recipeVideo(className, file, poster, label) {
    const video = player(file, poster, label);
    video.className = className;
    return video;
  }

  async function copyText(text) {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {}
    }
    const field = element("textarea", "", text);
    field.setAttribute("readonly", "");
    field.style.cssText = "position:fixed;opacity:0;pointer-events:none";
    document.body.append(field);
    field.select();
    let copied = false;
    try { copied = document.execCommand("copy"); } catch {}
    field.remove();
    return copied;
  }

  function copyButton(text, label = tr("复制", "Copy"), iconOnly = false) {
    const idle = pick(label);
    const button = element("button", "recipe-copy", iconOnly ? "" : idle);
    if (iconOnly) {
      button.append(recipeIcon("copy"));
      button.title = idle;
    }
    button.type = "button";
    button.setAttribute("aria-label", iconOnly ? idle : pick(tr("复制 ", "Copy ")) + text);
    let timer = 0;
    button.addEventListener("click", async () => {
      const copied = await copyText(text);
      clearTimeout(timer);
      const feedback = pick(copied ? tr("已复制", "Copied") : tr("请手动复制", "Copy manually"));
      if (iconOnly) {
        button.replaceChildren(recipeIcon(copied ? "check" : "copy"));
        button.title = feedback;
        button.setAttribute("aria-label", feedback);
      } else button.textContent = feedback;
      button.classList.toggle("is-copied", copied);
      timer = setTimeout(() => {
        if (iconOnly) {
          button.replaceChildren(recipeIcon("copy"));
          button.title = idle;
          button.setAttribute("aria-label", idle);
        } else button.textContent = idle;
        button.classList.remove("is-copied");
      }, 1600);
    });
    return button;
  }

  // A card: white, rounded, with a soft shadow.
  function card(className = "") {
    return element("div", "recipe-card " + className);
  }

  // A disclosure row that opens and closes.
  function disclosure(title, body, className = "recipe-fold") {
    const wrap = element("details", className);
    const summary = element("summary", "recipe-fold-summary");
    summary.append(element("span", "recipe-fold-marker", "▸"), element("span", "recipe-fold-title", pick(title)));
    const content = element("div", "recipe-fold-body");
    if (typeof body === "string") content.append(element("p", "", body));
    else content.append(...body);
    wrap.append(summary, content);
    return wrap;
  }

  const stages = [
    guide?.environment?.length && "setup",
    (detailEntry?.clip?.files?.length || guide?.models?.length) && "downloads",
    guide?.plugins?.length && "plugins",
    guide?.steps?.length && "run"
  ].filter(Boolean);
  const numberOf = id => stages.indexOf(id) + 1;
  const setupKey = "recipe-setup:" + guide?.id;
  let setupId;
  if (guide?.id) {
    try { setupId = sessionStorage.getItem(setupKey); } catch {}
  }

  function guideSection(title, chapter) {
    const block = section(title, "recipe-block");
    const stamp = pick(guide.tutorial?.chapters?.[chapter]);
    if (!stamp) return block;
    const [minutes, seconds] = stamp.split(":").map(Number);
    const target = new URL(pick(guide.tutorial.url));
    target.searchParams.set("t", String(minutes * 60 + seconds));
    const label = pick(guide.tutorial.chapterLabels?.[chapter] || tr("看演示", "Watch"));
    const jump = link(target.href, label, "recipe-chapter");
    jump.setAttribute("aria-label", pick(title) + " · " + label);
    block.querySelector("h2").append(jump);
    return block;
  }

  function openRecipeTarget(target) {
    for (let el = target; el; el = el.parentElement) {
      if (el.matches("details")) el.open = true;
    }
  }

  function jumpTo(id, label, style = "recipe-source") {
    const node = link(detailUrl(detailEntry.id) + "#" + id, label, style);
    node.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      openRecipeTarget(target);
      const issues = node.closest(".recipe-run-warning");
      if (issues) {
        // Resolve against this work, even when the exported page has a site-wide <base>.
        const url = new URL(location.href);
        url.hash = issues.id;
        history.replaceState(history.state, "", url.href);
        url.hash = id;
        history.pushState({returnTo: issues.id}, "", url.href);
        revealRecipeAnchor();
      } else {
        location.hash = id;
      }
      target.scrollIntoView({block: "start"});
      target.tabIndex = -1;
      target.focus({preventScroll: true});
    });
    return node;
  }

  function updateSetup(container) {
    const option = guide.environment?.find(item => item.id && item.id === setupId);
    const placement = container.querySelector("#downloads .recipe-input-placement");
    if (placement) {
      placement.textContent = pick(option?.inputPlacement || guide.inputPlacement);
      placement.hidden = !placement.textContent;
    }
  }

  function bundlePicker(bundle) {
    const box = element("div", "recipe-bundle");
    const table = element("table", "recipe-versions");
    const head = table.createTHead().insertRow();
    for (const text of [tr("你的显卡", "Your GPU"), tr("下载版本", "Download")]) {
      const th = element("th", "", pick(text));
      th.scope = "col";
      head.append(th);
    }
    const rows = table.createTBody();
    for (const {gpu, version, url} of bundle.versions) {
      const row = rows.insertRow();
      row.insertCell().textContent = pick(gpu);
      const button = link(url || bundle.url, version, "recipe-res-button");
      button.prepend(recipeIcon("download"));
      button.setAttribute("aria-label", pick(tr("下载 ", "Download ")) + version);
      row.insertCell().append(button);
    }
    box.append(table);
    const note = element("p", "recipe-bundle-note", pick(bundle.note));
    if (bundle.demo) note.append(link(bundle.demo.url, bundle.demo.label, "recipe-source"));
    box.append(note);
    if (bundle.executable) {
      const launch = element("p", "", pick(tr("下载后解压，运行 ", "Extract the download and run ")));
      launch.append(element("code", "", bundle.executable), isZh() ? "。" : ".");
      box.append(launch);
    }
    return box;
  }

  function choiceSection() {
    const block = section(guide.setupTitle || tr("打开 ComfyUI", "Open ComfyUI"), "recipe-block");
    block.id = "setup";
    const grid = element("div", "recipe-choice");
    const install = element("div", "recipe-install-options recipe-surface");
    if (guide.installGroup) {
      const heading = element("h3", "recipe-install-heading");
      heading.append(recipeIcon("setup"), pick(guide.installGroup));
      install.append(heading);
    }
    const next = stages[1];
    for (const option of guide.environment) {
      const direct = option.direct && next;
      const row = direct ? jumpTo(next, "", "recipe-choice-row recipe-surface") : element("details", "recipe-choice-row");
      row.dataset.option = option.id || "";
      const head = direct ? row : element("summary");
      const label = element("span", "recipe-choice-label");
      label.append(element("strong", "", pick(option.title)));
      if (option.summary) label.append(element("span", "", pick(option.summary)));
      head.append(label);
      const choose = () => {
        for (const peer of grid.querySelectorAll(".recipe-choice-row[open]")) {
          if (peer !== row) peer.open = false;
        }
        setupId = option.id;
        if (guide.id && setupId) {
          try { sessionStorage.setItem(setupKey, setupId); } catch {}
        }
        updateSetup(block.parentElement);
      };
      (direct ? grid : install).append(row);
      if (direct) {
        label.prepend(recipeIcon("installed"));
        head.append(element("span", "recipe-source", pick(tr("启动后进入第 " + numberOf(next) + " 步 ↓", "Start, then go to step " + numberOf(next) + " ↓"))));
        head.addEventListener("click", choose, {capture:true});
        continue;
      }
      head.addEventListener("click", () => { if (!row.open) choose(); });
      row.addEventListener("toggle", () => {
        if (row.open && head.getBoundingClientRect().top < 0) head.scrollIntoView({block:"start"});
      });
      const body = element("div", "recipe-choice-body");
      if (option.bundle?.versions?.length) body.append(bundlePicker(option.bundle));
      for (const line of [option.text, option.more]) {
        if (pick(line)) body.append(element("p", "", pick(line)));
      }
      const links = element("div", "entry-actions");
      for (const action of option.actions || []) {
        const style = links.childElementCount ? "recipe-source" : "btn-soft";
        links.append(action.target ? jumpTo(action.target, action.label, style) : link(action.url, action.label, style));
      }
      if (links.childElementCount) body.append(links);
      if (option.shot) body.append(screenshot(option.shot, option.caption || option.title));
      const topics = option.guides || (option.help ? [{title:option.help, body:option.detail}] : []);
      for (const topic of topics) {
        const content = [element("p", "", pick(topic.body))];
        if (topic.shot) content.push(screenshot(topic.shot, topic.caption || topic.title));
        body.append(disclosure(topic.title, content));
      }
      row.append(head, body);
    }
    if (install.querySelector("details")) grid.append(install);
    block.append(grid);
    return block;
  }

  function recipeIcon(kind) {
    const paths = {
      copy: "M8 8h12v13H8z M15 5V3H3v13h2",
      expand: "M9 4H4v5 M15 4h5v5 M20 15v5h-5 M4 15v5h5",
      check: "m4 12 5 5L20 6",
      installed: "M4 4h16v13H4z M8 21h8 M12 17v4 M8 10l3 3 5-6",
      setup: "M12 3v12m-5-5 5 5 5-5 M4 16v4h16v-4",
      workflow: "M4 3h6v5H4z M14 16h6v5h-6z M7 8v7a3 3 0 0 0 3 3h4 M14 5h6 M17 2v6",
      models: "M12 2 2 7l10 5 10-5z M2 12l10 5 10-5 M2 17l10 5 10-5",
      episodes: "M3 4h18v16H3z M10 8l6 4-6 4z",
      plugins: "M8 3v5m8-5v5M5 8h14v3a7 7 0 0 1-14 0z M12 18v4",
      download: "M12 3v12m-5-5 5 5 5-5 M4 16v4h16v-4",
      folder: "M2 6a1 1 0 0 1 1-1h6l2 2h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z"
    };
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns,"svg");
    const path = document.createElementNS(ns,"path");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("viewBox", "0 0 24 24");
    path.setAttribute("d", paths[kind] || paths.folder);
    svg.append(path);
    return svg;
  }

  function resourceName(title, detail) {
    const name = element("span", "recipe-res-copy");
    name.append(element("span", "recipe-res-name", pick(title)));
    if (detail) name.append(element("span", "recipe-res-detail", detail));
    return name;
  }

  function formatBytes(bytes) {
    const gb = bytes >= 2 ** 30;
    return (bytes / (gb ? 2 ** 30 : 2 ** 20)).toFixed(1) + (gb ? " GiB" : " MiB");
  }

  function modelTotal(models) {
    if (models.every(model => Number.isFinite(model.bytes))) {
      const bytes = models.reduce((sum, model) => sum + model.bytes, 0);
      return pick(tr(" · 约 ", " · ~")) + formatBytes(bytes);
    }
    // Quark uses 1024 M per G. Hugging Face uses decimal MB and GB.
    const sizes = models.map(model => pick(model.size).trim().match(/^([0-9.]+)\s*(G|M|GB|MB)$/i));
    if (!sizes.length || sizes.some(size => !size)) return "";
    const total = sizes.reduce((sum, [, value, unit]) => {
      const divisor = {GB:1, G:1, MB:1000, M:1024}[unit.toUpperCase()];
      return sum + Number(value) / divisor;
    }, 0);
    const suffix = sizes.every(size => size[2].length === 1) ? "G" : " GB";
    return pick(tr(" · 约 ", " · ~")) + total.toFixed(1) + suffix;
  }

  function modelDownload(model, label = tr("下载", "Download")) {
    const root = guide.drives?.models?.quark;
    const folder = root && root + (model.folderId ? "#/list/share/" + model.folderId : "");
    const source = isZh() ? model.quarkUrl || folder : model.url;
    if (!source) return document.createDocumentFragment();
    const url = new URL(source, document.baseURI);
    if (url.hostname === "huggingface.co" && url.pathname.includes("/resolve/")) url.searchParams.set("download", "true");
    if (isZh() && !model.folderId && !model.quarkUrl) label = "模型库";
    if (!isZh() && model.search) label = "Search";
    const download = link(url.href, label, "recipe-res-button");
    download.setAttribute("aria-label", download.textContent + " " + model.name);
    return download;
  }

  function modelList() {
    return modelTable(guide);
  }

  function modelTable(guide) {
    const panel = element("details", "recipe-models");
    panel.id = "models";
    const title = tr("模型", "Models");
    const header = element("summary", "recipe-models-head");
    const count = guide.models.length + pick(tr(" 个文件", " files")) + modelTotal(guide.models);
    const icon = element("span", "recipe-file-icon");
    icon.append(recipeIcon("models"));
    const toggle = element("span", "recipe-model-toggle recipe-res-button");
    toggle.append(element("span", "", pick(tr("查看模型", "View models"))),
      element("span", "", pick(tr("收起模型", "Hide models"))));
    const copy = resourceName(title, count);
    copy.querySelector(".recipe-res-name").append(element("span", "recipe-reuse-note",
      pick(tr("已有的可跳过", "Skip models you have"))));
    header.append(icon, copy, toggle);
    const table = element("table", "recipe-model-table");
    table.setAttribute("aria-label", pick(title));
    const columns = [tr("模型类型", "Model type"), tr("模型名称", "Model name"),
      tr("模型位置", "Model folder"), tr("点击下载", "Download")];
    const titles = table.createTHead().insertRow();
    for (const label of columns) {
      const cell = element("th", "", pick(label));
      cell.scope = "col";
      titles.append(cell);
    }
    const body = table.createTBody();
    for (const model of guide.models) {
      const row = body.insertRow();
      const role = row.insertCell();
      role.append(element("strong", "", pick(model.role)));
      const size = Number.isFinite(model.bytes) ? formatBytes(model.bytes) : pick(model.size);
      if (size) role.append(element("small", "", size));
      const name = row.insertCell();
      name.append(breakableCode(model.name));
      if (pick(model.note)) name.append(element("small", "recipe-model-note", pick(model.note)));
      const path = model.path.replaceAll("\\", "/").split("/").filter(Boolean);
      if (path[0] === "ComfyUI") path.shift();
      const folderName = path[0] === "models" ? path[1] : path[0];
      const location = element("code", "recipe-model-path");
      location.append(element("span", "recipe-path-root", "ComfyUI\\models\\"), element("wbr"), folderName || "");
      const subfolder = guide.modelFolders?.[model.name];
      if (subfolder) location.append("\\", element("wbr"), subfolder);
      row.insertCell().append(location);
      row.insertCell().append(modelDownload(model));
    }
    const tip = tr("放好模型后刷新 ComfyUI。已有模型位于其他子文件夹时，在对应节点重新选择即可。",
      "Refresh ComfyUI after adding models. For models in other subfolders, reselect them in the corresponding nodes.");
    const footer = element("div", "recipe-model-footer");
    footer.append(element("p", "recipe-model-tip", pick(tip)));
    if (guide.modelNote) footer.append(element("p", "recipe-model-tip", pick(guide.modelNote)));
    panel.append(header, table, footer);
    return panel;
  }

  function openViewer(caption, viewport, scale) {
    const dialog = element("dialog", "recipe-viewer");
    dialog.setAttribute("aria-label", pick(caption));
    const bar = element("div", "recipe-viewer-bar");
    const close = element("button", "recipe-res-button", pick(tr("关闭", "Close")));
    bar.append(element("span", "", pick(caption)));
    if (scale) bar.append(scale);
    bar.append(close);
    dialog.append(bar, viewport);
    close.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener("close", () => dialog.remove(), {once: true});
    document.body.append(dialog);
    dialog.showModal();
    return dialog;
  }

  function enlargeShot(frame, caption) {
    const scale = element("button", "recipe-res-button", pick(tr("放大", "Zoom in")));
    const viewport = element("div", "recipe-viewport");
    const copy = frame.cloneNode(true);
    const picture = copy.querySelector("img");
    picture.loading = "eager";
    viewport.append(copy);
    openViewer(caption, viewport, scale);
    scale.addEventListener("click", () => {
      const large = viewport.classList.toggle("is-large");
      scale.textContent = pick(large ? tr("适应", "Fit") : tr("放大", "Zoom in"));
      copy.style.width = large ? Math.max(picture.naturalWidth, viewport.clientWidth * 1.5) + "px" : "";
      const mark = copy.querySelector(".recipe-mark");
      if (large && mark) mark.scrollIntoView({block:"center", inline:"center", behavior:"instant"});
      else viewport.scrollTo(0, 0);
    });
  }

  function screenshot(key, caption, focusNodes) {
    const source = pick(detailEntry.clip.shots?.[key] || guide.shots?.[key]);
    if (!source) return document.createDocumentFragment();
    const zoom = link("assets/" + source, "", "recipe-shot");
    zoom.target = "_blank";
    zoom.rel = "noopener";
    const frame = element("span", "recipe-shot-frame");
    const picture = image(source);
    picture.alt = pick(caption);
    frame.append(picture);
    const areas = detailEntry.clip.nodeAreas || guide.nodeAreas || {};
    const highlights = focusNodes
      ? focusNodes.flatMap((ids, index) => ids.filter(id => areas[id]).map(id => [...areas[id], index + 1]))
      : guide.highlights?.[key] || [];
    for (const [x,y,w,h,step] of highlights) {
      const mark = element("span", "recipe-mark");
      if (step) mark.dataset.step = step;
      mark.setAttribute("aria-hidden", "true");
      Object.assign(mark.style, {left:x+"%", top:y+"%", width:w+"%", height:h+"%"});
      frame.append(mark);
    }
    zoom.dataset.shot = key;
    const crop = detailEntry.clip.shotCrops?.[key] || guide.shotCrops?.[key];
    if (crop) {
      const [x, y, width, height] = crop;
      const window = element("span", "recipe-shot-crop");
      window.style.setProperty("--shot-width", 10000 / width + "%");
      window.style.setProperty("--shot-offset", "translate(" + -x + "%, " + -y + "%)");
      picture.addEventListener("load", () => {
        window.style.aspectRatio = (picture.naturalWidth * width) / (picture.naturalHeight * height);
      }, {once:true});
      window.append(frame);
      zoom.append(window);
    } else zoom.append(frame);
    zoom.append(element("span", "recipe-shot-caption", pick(caption) + pick(tr(" · 查看大图", " · Enlarge"))));
    zoom.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      enlargeShot(frame, caption);
    });
    return zoom;
  }

  function pluginList() {
    const panel = element("div", "recipe-res-panel");
    const group = element("section", "recipe-surface recipe-plugin-group");
    const label = element("h3", "recipe-plugin-label", pick(tr("工作流中使用到的插件", "Plugins used in this workflow")));
    label.id = "recipe-plugin-label";
    const list = element("ul", "recipe-plugins");
    list.setAttribute("aria-labelledby", label.id);
    const intro = element("div", "recipe-plugin-intro");
    intro.append(label, element("span", "recipe-reuse-note", pick(tr("已有的可跳过", "Skip items you have"))));
    group.append(intro, list);
    for (const plugin of guide.plugins) {
      const row = element("li", "recipe-plugin");
      const name = plugin.url ? link(plugin.url, plugin.name, "recipe-plugin-name")
        : element("span", "recipe-plugin-name", plugin.name);
      if (plugin.url) {
        name.title = plugin.name + pick(tr(" 插件主页", " homepage"));
        name.setAttribute("aria-label", name.title);
      }
      row.append(name, copyButton(plugin.name, tr("复制名称 " + plugin.name, "Copy name " + plugin.name), true));
      list.append(row);
    }
    const launcherSteps = [element("p", "", pick(tr(
      "启动器 → 插件管理 → 搜索安装，按上方插件名称搜索并安装。",
      "In the launcher, open Plugin Management → Search & Install. Search for the names above and install the plugins.")))];
    launcherSteps.push(link(launcher.links[0].url, tr("下载启动器", "Download launcher"), "recipe-res-button"),
      screenshot("launcher", tr("① 插件管理　② 搜索安装", "① Plugin Management　② Search & Install")));
    const methods = element("section", "recipe-surface recipe-plugin-methods");
    const title = element("h3", "recipe-plugin-label", pick(tr("安装方式", "Installation method")));
    title.append(element("span", "", pick(tr("任选一种即可", "Choose one"))));
    methods.append(title, disclosure(tr("使用启动器安装（推荐）", "Launcher (recommended)"), launcherSteps),
      disclosure(tr("使用 ComfyUI Manager 安装", "ComfyUI Manager"), [
        element("p", "", pick(tr("Manager → Custom Nodes Manager，按上方插件名称搜索并安装。",
          "Open Manager → Custom Nodes Manager. Search for the names above and install the plugins."))),
        screenshot("manager", tr("插件管理器入口与节点搜索", "Manager and Custom Nodes Manager"))
      ]));
    for (const method of methods.querySelectorAll("details")) {
      method.setAttribute("name", "recipe-plugin-method");
    }
    methods.append(element("p", "recipe-restart", pick(tr("安装完成后，重启 ComfyUI 并刷新画布。",
      "After installation, restart ComfyUI and refresh the canvas."))));
    panel.append(group, methods);
    const block = guideSection(tr("安装插件", "Install plugins"), "plugins");
    block.id = "plugins";
    block.append(panel);
    return block;
  }

  function fileLink(path, url, filename, label, style) {
    const button = link(url || "assets/" + path, label, style);
    if (!url) button.download = filename;
    return button;
  }

  function folderGuide() {
    const tree = element("div", "recipe-tree");
    tree.append(element("strong", "", "ComfyUI/"));
    for (const [name, note] of guide.directory) {
      const row = element("div");
      row.append(element("code", "", name + "/"), element("span", "", pick(note)));
      tree.append(row);
    }
    return disclosure(tr("这些文件夹在哪里？", "Where are these folders?"),
      [element("p", "", pick(guide.folderHint)), tree]);
  }

  function resourceGrid(clip) {
    const title = guide.models?.length
      ? (clip.files?.length ? tr("下载工作流、素材和模型", "Download workflow, inputs and models") : tr("下载模型", "Download models"))
      : tr("下载工作流和素材", "Download the workflow and inputs");
    const block = guideSection(guide.downloadTitle || title, guide.models?.length ? "models" : "downloads");
    const heading = block.querySelector("h2");
    heading.firstChild.replaceWith(element("span", "recipe-download-title", pick(guide.downloadTitle || title)));
    block.id = "downloads";

    const files = element("div", "recipe-file-list");
    const localized = (clip.files || []).filter(file => !file.lang || file.lang === language);
    for (const {label, path, filename, url, hint, preview, location, locationLabel} of localized) {
      const row = element("div", "recipe-res");
      const format = filename.split(".").pop().toUpperCase();
      const thumb = element("span", "recipe-file-icon");
      thumb.append(preview ? image(preview) : recipeIcon(format === "JSON" ? "workflow" : "folder"));
      const button = fileLink(path, url, filename, pick(tr("下载 ", "Get ")) + format, "recipe-res-button");
      button.setAttribute("aria-label", button.textContent + " · " + pick(label));
      if (!url) button.prepend(recipeIcon("download"));
      row.append(thumb, resourceName(label));
      if (pick(location) || pick(hint)) {
        const extra = element("span", "recipe-file-hint");
        if (pick(location)) {
          extra.append(element("span", "", pick(locationLabel || tr("放入", "Save in"))),
            element("code", "", pick(location)));
        }
        if (pick(hint)) extra.append(element("span", "", pick(hint)));
        row.append(extra);
      }
      row.append(button);
      files.append(row);
    }
    if (files.childElementCount) block.append(files);
    if (guide.workflowPlacement) {
      const note = pick(guide.workflowPlacement).replace("{run}", numberOf("run"));
      block.append(element("p", "recipe-workflow-note", note));
    }
    if (guide.inputPlacement || guide.environment?.some(item => item.inputPlacement)) block.append(element("p", "recipe-placement recipe-input-placement"));
    if (guide.inputPath) block.append(kvLine(tr("素材目录", "Input folder"), guide.inputPath));
    if (guide.directory) block.append(folderGuide());
    else if (guide.folderHint || clip.shots?.inputFolder) {
      const title = tr("找不到素材目录？看放置示例", "Where do the inputs go?");
      block.append(disclosure(title, [element("p", "", pick(guide.folderHint)),
        screenshot("inputFolder", tr("素材目录示例", "Example input folder"))]));
    }
    if (guide.models?.length) block.append(modelList());
    return block;
  }

  function appendLibraries(related) {
    const drives = guide.drives || {};
    const style = "related-link recipe-download-link";
    const add = (url, label) => { if (url) related.append(link(url, label, style)); };
    const host = isZh() ? "quark" : "gdrive";
    add(drives.workflows?.[host], tr("通用工作流集", "Workflow collection"));
    add(drives.assets?.[host], tr("素材库", "Input material library"));
    if (isZh()) add(drives.models?.quark, "模型库");
    else if (guide.models?.length) related.append(jumpTo("models", "Model downloads", style));
    if (drives.bundle) add(comfy.bundle.links[0].url, drives.bundle.label);
  }

  function runWarnings(warnings, index) {
    const content = warnings.intro ? [element("p", "", pick(warnings.intro))] : [];
    if (warnings.shot) content.push(screenshot(warnings.shot, warnings.caption || warnings.title));
    const list = element("ul", "recipe-issues");
    for (const issue of warnings.items) {
      const row = element("li");
      const heading = element("strong", "", pick(issue.title || issue.code));
      if (issue.title && pick(issue.title) !== pick(issue.code)) {
        heading.append(element("small", "", pick(issue.code)));
      }
      row.append(heading);
      if (issue.target) row.append(jumpTo(issue.target, "↑ " + pick(issue.label)));
      row.append(element("span", "", pick(issue.body)));
      list.append(row);
    }
    const fold = disclosure(warnings.title, [...content, list], "recipe-fold recipe-run-warning");
    fold.id = index ? "run-issues-" + index : "run-issues";
    return fold;
  }

  function runSection(clip) {
    const block = guideSection(guide.runTitle || tr("运行并保存成片", "Run and save the result"), "loop");
    block.id = "run";
    const steps = card("recipe-run");
    guide.steps.forEach((step, index) => {
      const item = element("div", "recipe-run-step");
      if (step.anchor) item.id = step.anchor;
      const body = element("div", "recipe-run-body");
      const heading = element("h3", "recipe-run-title");
      if (guide.steps.length > 1) {
        heading.append(element("span", "recipe-substep", numberOf("run") + "." + (index + 1)));
      }
      heading.append(pick(step.title));
      body.append(heading);
      if (pick(step.body)) body.append(element("p", "recipe-run-text", pick(step.body)));
      if (step.settings) body.append(element("p", "recipe-run-settings", pick(step.settings)));
      if (step.warnings?.items?.length) body.append(runWarnings(step.warnings, index));
      if (guide.output && (step.kind === "output" || (step.kind === "settings" && !guide.steps.some(s => s.kind === "output")))) {
        body.append(kvLine(guide.outputLabel || tr("成片目录", "Output folder"), pick(guide.output)));
      }
      if (step.shot) {
        const shot = screenshot(step.shot, step.caption || step.title);
        if (shot.classList) shot.classList.add("recipe-step-shot");
        body.append(shot);
      }
      item.append(body);
      steps.append(item);
    });
    if (!guide.steps.some(s => s.shot === "overview")) steps.append(screenshot("overview", guide.overviewCaption || tr("上方点击运行，右侧查看输出", "Run at the top, output on the right")));
    block.append(steps);
    return block;
  }

  function tweakSection(clip) {
    const block = guideSection(guide.tweakTitle || tr("跑通后，换素材", "Use your own material"), "motion");
    for (const item of guide.tweaks) {
      const body = [];
      if (item.body) body.push(element("p", "", pick(item.body)));
      if (item.actions?.length) {
        const actions = element("ol", "recipe-edits");
        for (const {task, node} of item.actions) {
          const step = element("li");
          for (const part of pick(task).split(/(`[^`]+`)/g)) {
            step.append(part.startsWith("`") ? element("code", "", part.slice(1, -1)) : part);
          }
          if (node) step.append(" ", element("code", "", pick(node)));
          actions.append(step);
        }
        body.push(actions);
      }
      if (item.shot) body.push(screenshot(item.shot, item.name, item.focusNodes));
      if (item.prompts) {
        body.push(promptList(clip));
        if (guide.settings) body.push(element("p", "", pick(guide.spec) + " · " + guide.settings));
      }
      const fold = disclosure(item.name, body);
      if (item.focusNodes) fold.classList.add("recipe-node-guide");
      if (item.anchor) fold.id = item.anchor;
      block.append(fold);
    }
    return block;
  }

  function troubleSection() {
    const block = section(tr("常见问题", "Troubleshooting"), "recipe-block");
    block.id = "faq";
    const labels = {downloads: tr("下载文件", "Files"), models: tr("模型", "Models"),
      plugins: tr("插件安装", "Plugins"), setup: tr("运行环境", "Setup"), run: guide.runTitle || tr("运行并保存成片", "Run and save")};
    for (const {title, body, target, shot, caption, solutions} of guide.faq) {
      const content = [element("p", "", pick(body))];
      if (solutions?.length) {
        const list = element("ul", "recipe-solutions");
        for (const solution of solutions) {
          const li = element("li");
          li.append(solution.target ? jumpTo(solution.target, solution.label) : pick(solution.label));
          if (solution.model) {
            const model = guide.models?.find(item => item.id === solution.model);
            if (model) li.append(modelDownload(model, solution.downloadLabel));
          }
          list.append(li);
        }
        content.push(list);
      }
      if (shot) content.push(screenshot(shot, caption || title));
      if (target) content.push(jumpTo(target, "↑ " + pick(labels[target])));
      block.append(disclosure(title, content));
    }
    return block;
  }

  // The three prompts, each with a copy button.
  function promptList(clip) {
    const labels = guide.prompts;
    const list = element("div", "recipe-prompts");
    for (const [key, value] of [[labels.positive, clip.prompt], [labels.imageSubject, clip.mask],
      [labels.videoSubject, guide.drive?.videoMask]]) {
      if (!key || !value) continue;
      const row = element("div", "recipe-prompt");
      row.append(element("span", "recipe-prompt-key", pick(key)), element("code", "", value), copyButton(value));
      list.append(row);
    }
    return list;
  }

  // --- section six: the video ------------------------------------------------
  function videoSection() {
    const v = guide.tutorial;
    const block = section(v.title, "recipe-block");
    const wrap = card("recipe-video");
    const cover = image(pick(v.cover), "recipe-video-cover");
    cover.alt = pick(v.heading);
    const coverLink = link(v.url, "", "recipe-video-cover-link");
    coverLink.append(cover);
    const heading = element("h3", "recipe-video-title");
    heading.append(link(v.url, v.heading, "recipe-video-link"));
    wrap.append(coverLink, heading);
    block.append(wrap);
    return block;
  }

  // Each recipe supplies its own media, aspect ratio and captions.
  function tileCaption(label) {
    const caption = element("figcaption");
    caption.append(element("span", "recipe-tile-label", pick(label)));
    return caption;
  }

  function stillTile(src, label, alt) {
    const tile = element("figure", "recipe-tile");
    const picture = image(src, "recipe-input-media");
    picture.alt = pick(alt);
    picture.loading = "eager";
    tile.append(picture, tileCaption(label));
    return tile;
  }

  function playableTile(video, label) {
    const tile = element("figure", "recipe-tile");
    const frame = element("div", "recipe-frame");
    const play = element("button", "recipe-play", "▶");
    play.type = "button";
    play.setAttribute("aria-label", pick(tr("播放", "Play ")) + pick(label));
    video.controls = false;
    play.addEventListener("click", () => {
      video.controls = true;
      video.play().catch(() => { video.focus(); });
    });
    video.addEventListener("play", () => {
      if (!tile.closest(".is-comparing")) video.controls = true;
    });
    frame.append(video, play);
    tile.append(frame, tileCaption(label));
    return tile;
  }

  function comparisonControls(row, result, driver) {
    const button = element("button", "recipe-sync");
    button.type = "button";
    const start = pick(tr("同步对比", "Play together"));
    const stop = pick(tr("暂停对比", "Pause both"));
    button.textContent = start;
    let savedMute;
    let resumeAt = 0;
    function finish() {
      if (!row.classList.contains("is-comparing")) return;
      row.classList.remove("is-comparing");
      resumeAt = result.ended || driver.ended ? 0 : result.currentTime;
      result.pause();
      driver.pause();
      driver.muted = savedMute;
      driver.controls = true;
      button.textContent = start;
    }
    button.addEventListener("click", async () => {
      if (row.classList.contains("is-comparing")) return finish();
      savedMute = driver.muted;
      driver.muted = true;
      driver.controls = false;
      row.classList.add("is-comparing");
      button.textContent = stop;
      result.controls = true;
      result.currentTime = driver.currentTime = resumeAt;
      resumeAt = 0;
      try {
        await Promise.all([result.play(), driver.play()]);
      } catch {
        finish();
      }
    });
    for (const video of [result, driver]) {
      video.addEventListener("pause", () => { if (video.paused) finish(); });
    }
    result.addEventListener("timeupdate", () => {
      if (row.classList.contains("is-comparing") && Math.abs(result.currentTime - driver.currentTime) > 0.1) {
        driver.currentTime = result.currentTime;
      }
    });
    return button;
  }

  function promptNote(text) {
    const note = element("section", "recipe-prompt-note");
    const header = element("div", "recipe-prompt-header");
    const heading = element("h2", "", pick(tr("提示词", "Prompt")));
    const copy = copyButton(text, tr("复制提示词", "Copy prompt"));
    copy.removeAttribute("aria-label");
    copy.setAttribute("aria-live", "polite");
    header.append(heading, copy);
    const body = element("div", "recipe-prompt-text", text);
    body.id = "work-prompt";
    body.dir = "auto";
    note.append(header, body);
    const toggle = element("button", "recipe-prompt-toggle");
    toggle.type = "button";
    toggle.setAttribute("aria-controls", body.id);
    const setOpen = open => {
      toggle.setAttribute("aria-expanded", String(open));
      note.classList.toggle("is-open", open);
      toggle.textContent = pick(open ? tr("收起", "Show less") : tr("展开全文", "Show full prompt"));
    };
    setOpen(false);
    toggle.addEventListener("click", () => {
      const collapse = note.classList.contains("is-open");
      setOpen(!collapse);
      if (collapse && note.getBoundingClientRect().top < 0) note.scrollIntoView({block:"center"});
    });
    note.append(toggle);
    const observer = new ResizeObserver(() => {
      if (!note.isConnected) return observer.disconnect();
      if (!note.classList.contains("is-open")) toggle.hidden = body.scrollHeight <= body.clientHeight + 1;
    });
    observer.observe(body);
    return note;
  }

  function exampleStrip(clip) {
    const nav = element("nav", "example-strip");
    const caption = pick(tr("切换作品", "Choose an example"));
    nav.setAttribute("aria-label", caption);
    nav.append(element("span", "example-label", caption));
    const total = guide.clips.length;
    nav.style.setProperty("--example-columns", total > 5 ? Math.ceil(total / 2) : total);
    for (const work of guide.clips) {
      const tile = link(detailUrl(work.pageId), "", "example-tile");
      tile.title = pick(work.workTitle);
      tile.setAttribute("aria-label", tile.title);
      if (work === clip) tile.setAttribute("aria-current", "page");
      const thumb = image(work.thumbnail || work.poster);
      if (work.thumbPosition) thumb.style.objectPosition = work.thumbPosition;
      tile.append(thumb, element("span", "", tile.title));
      tile.addEventListener("click", event => {
        if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (work === clip) return;
        history.pushState(null, "", tile.href);
        selectExample(work.pageId);
      });
      nav.append(tile);
    }
    return nav;
  }

  // All examples in this guide use the same stages and setup selection.
  function selectExample(id, restoring = false) {
    if (id === detailEntry.id || !guide.clips.some(work => work.pageId === id)) return;
    detailEntry = entries.find(entry => entry.id === id);
    guide = detailEntry.guide;
    if (document.documentElement.hasAttribute("data-static")) document.documentElement.dataset.view = id;
    renderDetail(detailEntry);
    if (!restoring) {
      document.querySelector(".example-tile[aria-current]").focus({preventScroll: true});
      if (document.querySelector("#entry-title").getBoundingClientRect().top < 0) {
        document.querySelector(".entry-head").scrollIntoView({block: "start", behavior: "instant"});
      }
    }
  }

  function syncExampleMetadata(id) {
    const canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical || !document.querySelector('meta[property="og:url"]')) return;
    const url = new URL("../" + id + "/", canonical.href);
    const cover = new URL("../assets/share/" + id + ".jpg", url);
    canonical.href = url.href;
    const tags = {url: url.href, image: cover.href, title: document.title, description: description.content};
    for (const [name, value] of Object.entries(tags)) {
      document.querySelector('meta[property="og:' + name + '"]').content = value;
    }
    const schema = document.querySelector('script[type="application/ld+json"]');
    if (schema) {
      const page = JSON.parse(schema.textContent);
      schema.textContent = JSON.stringify({...page, name: tags.title, description: tags.description,
        url: tags.url, image: tags.image, inLanguage: document.documentElement.lang});
    }
  }

  function exampleDetails(clip) {
    const info = element("div", "example-details");
    const {size: dimensions, seconds, count} = clip.example;
    const spec = count ? dimensions + " · " + count + pick(tr(" 段分镜", " shots"))
      : seconds ? dimensions + " · " + seconds + pick(tr(" 秒", " s"))
      : pick(tr("原图尺寸 ", "Image size ")) + dimensions;
    const size = element("div", "example-spec", spec);
    if (clip.firstFrame) {
      const first = element("figure", "example-first-frame");
      const label = pick(clip.files[1].label);
      const thumb = image(clip.firstFrame);
      thumb.alt = "";
      first.append(thumb, element("figcaption", "", label));
      info.append(first);
    }
    info.append(promptNote(pick(clip.heroPrompt)), size);
    return info;
  }

  function recipeHero(clip) {
    const drive = guide.drive;
    const copy = guide.hero;
    const hero = element("section", "recipe-hero");
    if (guide.intro) hero.append(element("p", "recipe-intro", pick(guide.intro)));
    if (!copy || !(drive?.video || clip.reference)) {
      const media = clip.video ? recipeVideo("recipe-single", pick(clip.video), clip.poster, clip.pageTitle)
        : image(clip.poster, "recipe-single");
      if (clip.video) media.controls = true;
      else media.alt = pick(clip.workTitle);
      const frame = element("figure", "recipe-solo");
      if (clip.example && !clip.video) {
        const zoom = element("button", "example-zoom");
        zoom.type = "button";
        zoom.title = pick(tr("查看大图", "View larger image"));
        zoom.setAttribute("aria-label", zoom.title + " · " + media.alt);
        media.loading = "eager";
        const print = element("span", "recipe-shot-frame");
        print.append(media);
        zoom.append(print);
        zoom.addEventListener("click", () => enlargeShot(print, clip.workTitle));
        frame.append(zoom);
      } else frame.append(media);
      hero.append(frame);
      return hero;
    }
    const row = element("div", "recipe-trio");
    if (clip.ratio || guide.ratio) row.style.setProperty("--recipe-ratio", clip.ratio || guide.ratio);
    const video = clip.video && recipeVideo("recipe-result-video", clip.video, clip.poster, clip.pageTitle);
    const input = drive?.video && recipeVideo("recipe-input-video", drive.video, drive.poster, copy.driving);
    const inputs = [];
    if (clip.reference) inputs.push(stillTile(clip.reference, copy.reference, clip.workTitle));
    if (input) inputs.push(playableTile(input, copy.driving));
    if (inputs.length === 1) row.classList.add("recipe-pair");
    inputs.forEach((tile, i) => {
      if (i) row.append(element("span", "recipe-operator", "+"));
      row.append(tile);
    });
    row.append(element("span", "recipe-operator", "→"),
      video ? playableTile(video, copy.result) : stillTile(clip.poster, copy.result, clip.workTitle));

    const controls = element("div", "recipe-tools");
    if (guide.switchLabel && guide.clips.length > 1) {
      const variants = element("nav", "recipe-variants");
      variants.setAttribute("aria-label", pick(guide.switchLabel));
      variants.append(element("span", "", pick(guide.switchLabel)));
      for (const variant of guide.clips) {
        const item = link(detailUrl(variant.pageId), "", "recipe-variant");
        const thumb = image(variant.reference || variant.poster);
        thumb.alt = item.title = pick(variant.title);
        if (variant.pageId === clip.pageId) item.setAttribute("aria-current", "page");
        item.append(thumb);
        variants.append(item);
      }
      controls.append(variants);
    }
    if (input && video) controls.append(comparisonControls(row, video, input));
    hero.append(row);
    if (controls.childElementCount) hero.append(controls);
    return hero;
  }

  function recipeHub(container) {
    // Only the three cards: the title and intro above them said the same thing twice.
    const block = element("section", "recipe-hub");
    const grid = element("div", "recipe-hub-grid");
    for (const clip of guide.clips) {
      const tile = element("article", "recipe-hub-card");
      if (clip.video) tile.append(recipeVideo("recipe-hub-video", clip.video, clip.poster, clip.pageTitle));
      else tile.append(image(clip.poster, "recipe-hub-video"));
      const copy = element("div", "recipe-hub-copy");
      copy.append(element("h3", "", pick(clip.title)), element("span", "recipe-hub-tag", pick(clip.subject)));
      tile.append(copy, link(detailUrl(clip.pageId), guide.hub.action, "btn-ink"));
      grid.append(tile);
    }
    block.append(grid);
    container.append(block);
  }

  // The recipe page: see it, pick where to run, get the files, run it, change it, fix it, watch it.
  function recipePage(container, entry) {
    const clip = entry.clip;
    const hero = recipeHero(clip);
    if (pick(clip.heroPrompt)) {
      const [width, height] = (clip.ratio || "1/1").split("/").map(Number);
      hero.classList.add("recipe-text-hero");
      hero.dataset.format = width > height ? "landscape" : width < height ? "portrait" : "square";
      if (clip.example) {
        hero.classList.add("example-hero");
        if (guide.clips.length > 1) hero.append(exampleStrip(clip));
        hero.append(exampleDetails(clip));
      } else hero.append(promptNote(pick(clip.heroPrompt)));
    }
    container.append(hero);
    const workflow = element("div", "recipe-workflow");
    if (stages.length) {
      const entryPoint = jumpTo(stages[0], tr("开始复刻", "Start here"), "recipe-start");
      const arrow = element("span", "", "↓");
      arrow.setAttribute("aria-hidden", "true");
      entryPoint.prepend(arrow);
      workflow.append(entryPoint);
      container.append(workflow);
    }
    const sections = {setup: choiceSection, downloads: resourceGrid, plugins: pluginList, run: runSection};
    for (const id of stages) {
      const block = sections[id](clip);
      const heading = block.querySelector("h2");
      heading.prepend(element("span", "recipe-stage", String(numberOf(id))));
      if (id === "downloads" || id === "run") {
        const surface = element("div", "recipe-surface");
        while (heading.nextSibling) surface.append(heading.nextSibling);
        block.append(surface);
      }
      block.classList.add("recipe-main-step");
      workflow.append(block);
    }
    updateSetup(container);
    const extension = element("div", "recipe-extension");
    container.append(extension);
    if (guide.faq?.length) extension.append(troubleSection());
    if (guide.tweaks?.length) extension.append(tweakSection(clip));
    if (guide.tutorial) extension.append(videoSection());
    if (!guide.siblings || guide.clips.length < 2) return;
    const more = section(guide.siblings.title, "recipe-block");
    const grid = element("div", "recipe-sibling-grid");
    for (const other of guide.clips.filter(item => item.pageId !== entry.id)) {
      const tile = link(detailUrl(other.pageId), "", "recipe-sibling");
      const poster = image(other.poster, "recipe-sibling-poster");
      poster.alt = pick(other.pageTitle);
      const copy = element("span", "recipe-sibling-copy");
      copy.append(element("span", "recipe-sibling-title", pick(other.title)),
        element("span", "recipe-sibling-note", pick(other.siblingNote)),
        element("span", "btn-ink recipe-sibling-action", pick(guide.hub.action)));
      tile.append(poster, copy);
      grid.append(tile);
    }
    if (guide.reuse) more.append(element("p", "recipe-placement", pick(guide.reuse)));
    more.append(grid);
    extension.append(more);
  }

  let activeVoiceAudio = null;
  let activeVoiceBtn = null;
  function stopActiveVoice() {
    if (activeVoiceAudio) {
      activeVoiceAudio.pause();
      activeVoiceAudio.currentTime = 0;
      activeVoiceAudio = null;
    }
    if (activeVoiceBtn) {
      activeVoiceBtn.classList.remove("is-playing");
      activeVoiceBtn.setAttribute("aria-pressed", "false");
      const label = activeVoiceBtn.querySelector(".voice-label");
      if (label) label.textContent = pick(tr("试听语音", "Voice sample"));
      activeVoiceBtn = null;
    }
  }

  function appPreview(container, entry) {
    stopActiveVoice();
    const preview = section(tr("角色与声线", "Characters & voices"), "wake-preview");
    const portraits = element("div", "wake-portraits");
    const characters = [
      {
        file: "taoyao",
        name: tr("桃夭", "Taoyao"),
        tone: tr("软糯甜妹 · 暖甜声线", "Sweet & affectionate"),
        line: tr("“如果今天是一块小蛋糕，我想把最甜的那一口留给你。”", "“If today were a little cake, I’d save the sweetest bite for you.”"),
        audio: "assets/audio/wake-taoyao.m4a"
      },
      {
        file: "qichi",
        name: tr("栖迟", "Qichi"),
        tone: tr("慵懒御姐 · 轻柔低语", "Sultry & unhurried"),
        line: tr("“我是特意来找你的。……这点偏心，你收着就好。”", "“I came specifically for you… just keep this bit of favoritism.”"),
        audio: "assets/audio/wake-qichi.m4a"
      },
      {
        file: "jinyue",
        name: tr("镜雪", "Jingxue"),
        tone: tr("清冷守护者 · 空灵声线", "Cool & ethereal"),
        line: tr("“我话不多，但答应过的事，都记得。你不必反复确认。”", "“I’m not one for many words, but every promise I make, I keep.”"),
        audio: "assets/audio/wake-jinyue.m4a"
      }
    ];
    for (const ch of characters) {
      const card = element("figure", "wake-card");
      const portrait = image("wake-" + ch.file + ".webp");
      portrait.width = 667;
      portrait.height = 1000;
      portrait.alt = pick(tr("放大查看" + ch.name.zh + "的立绘", "View full portrait of " + ch.name.en));
      const full = link(portrait.src, "", "wake-portrait");
      full.target = "_blank";
      full.rel = "noopener";
      full.append(portrait, element("span", "wake-zoom", "↗"));

      const foot = element("figcaption", "wake-card-foot");
      const nameRow = element("div", "wake-name-row");
      nameRow.append(
        element("strong", "wake-name", pick(ch.name)),
        element("span", "wake-tone", pick(ch.tone))
      );
      const quote = element("p", "wake-quote", pick(ch.line));

      const voiceBtn = element("button", "wake-voice-btn");
      voiceBtn.type = "button";
      voiceBtn.setAttribute("aria-pressed", "false");
      voiceBtn.innerHTML =
        `<span class="voice-icon" aria-hidden="true"><i></i><i></i><i></i></span>` +
        `<span class="voice-label">${pick(tr("试听语音", "Voice sample"))}</span>`;

      let fallbackTimer = 0;
      voiceBtn.addEventListener("click", () => {
        clearTimeout(fallbackTimer);
        if (activeVoiceBtn === voiceBtn) {
          stopActiveVoice();
          return;
        }
        stopActiveVoice();
        const audio = new Audio(ch.audio);
        activeVoiceAudio = audio;
        activeVoiceBtn = voiceBtn;
        const label = voiceBtn.querySelector(".voice-label");
        voiceBtn.classList.add("is-playing");
        voiceBtn.setAttribute("aria-pressed", "true");
        if (label) label.textContent = pick(tr("播放中…", "Playing…"));

        audio.addEventListener("ended", stopActiveVoice, { once: true });
        audio.addEventListener("error", () => {
          if (activeVoiceBtn !== voiceBtn) return;
          stopActiveVoice();
          if (label) label.textContent = pick(tr("音频待上传", "Audio coming soon"));
          voiceBtn.classList.add("is-pending");
          fallbackTimer = setTimeout(() => {
            voiceBtn.classList.remove("is-pending");
            if (label) label.textContent = pick(tr("试听语音", "Voice sample"));
          }, 2200);
        }, { once: true });

        audio.play().catch(() => {
          if (activeVoiceBtn === voiceBtn) audio.dispatchEvent(new Event("error"));
        });
      });

      foot.append(nameRow, quote, voiceBtn);
      card.append(full, foot);
      portraits.append(card);
    }
    preview.append(portraits);
    const [store, ...links] = entry.links;
    container.prepend(actions([{...store, label: tr("在 App Store 下载", "Get on the App Store (China)")}, ...links]), preview);
    const offer = entry.lifetimeOffer;
    if (!offer?.url) return;
    const redemption = element("section", "example-note lifetime-offer");
    const details = element("div", "lifetime-offer-details");
    details.append(element("h2", "", pick(tr("永久权益兑换码", "Lifetime access redemption code"))),
      element("p", "", pick(tr("在 App Store 兑换后，打开「叫我起床」即可永久使用全部角色和装扮。", "After redeeming in the App Store, open Wake Me Up for permanent access to all characters and outfits."))),
      element("p", "", pick(offer.terms)));
    redemption.append(details,
      link(offer.url, tr("前往 App Store 兑换", "Redeem on the App Store"), "btn-ink"));
    preview.before(redemption);
  }

  function bundlePage(container, entry) {
    const overview = element("div", "pack-overview");
    const demo = element("video", "pack-video");
    demo.controls = demo.playsInline = true;
    demo.preload = "none";
    const source = "assets/" + pick(entry.homeDemo);
    demo.src = source + ".mp4";
    demo.poster = source + ".webp";
    demo.setAttribute("aria-label", pick(tr("整合包内容演示", "Bundle tour")));
    const versions = section(tr("我该选哪个版本？", "Which build should I use?"), "pack-versions");
    for (const [name, note] of [
      ["CU130", tr("NVIDIA GTX 16 系列、RTX 20 至 50 系列。", "NVIDIA GTX 16 or RTX 20 through 50 series.")],
      ["CU126", tr("更早的 NVIDIA 显卡，选兼容版 Base。", "For older NVIDIA cards, choose the Base build.")],
    ]) {
      const row = element("p");
      row.append(element("strong", "", name), pick(note));
      versions.append(row);
    }
    versions.append(element("p", "pack-models", pick(tr(
      "已有模型就选 Base（不含模型）。想直接试用预装工作流，选含模型的 CU130 Large。",
      "Choose Base if you have your own models. CU130 Large includes models for the ready-to-run workflows."
    ))));
    overview.append(demo, versions);
    const download = section(tr("下载整合包 V9", "Download the V9 bundle"), "pack-download");
    download.append(element("p", "", pick(tr("任选一个网盘，下载对应版本的压缩包。仅供学习使用。", "Choose either drive and download your build. For learning purposes only."))),
      actions(entry.downloads));
    const launch = section(tr("第一次启动", "First launch"), "pack-launch");
    const steps = element("ol");
    const extract = element("li");
    extract.append(pick(tr("完整解压压缩包，双击包内的 ", "Extract the entire archive and double-click ")),
      element("code", "", "ComfyUI启动器.exe"), pick(tr("。", ".")));
    steps.append(extract, element("li", "", pick(tr(
      "在启动器的「启动与更新」页，点击右侧的启动按钮。看到「正常运行」后，打开 ComfyUI。",
      "In 启动与更新 (Launch & update), click the start button on the right. Open ComfyUI when the status reads 正常运行 (Running)."
    ))));
    const workflow = element("li");
    workflow.append(pick(tr("Large 版可在 ComfyUI 侧栏的「开箱即用」中打开工作流，点击「运行」。Base 版请先按", "On Large, open a workflow under 开箱即用 in the ComfyUI sidebar and click Run. On Base, use the ")),
      link(entry.modelList, tr("模型清单", "model checklist"), "pack-link"),
      pick(tr("备齐所需模型。", " to add the required models first.")));
    steps.append(workflow);
    launch.append(steps, actions([
      {url: entry.setupVideo, label: tr("看安装演示", "Watch setup")},
      {url: entry.troubleshooting, label: tr("启动问题排查", "Troubleshooting")},
      {url: "resources.html#bundle-ready", label: tr("查看预装工作流", "Included workflows")}
    ]));
    container.append(overview, download, launch);
  }

  function renderContent(container, entry) {
    if (entry.kind === "recipe") return recipeHub(container);
    if (entry.kind === "recipe-page") return recipePage(container, entry);
    switch (entry.id) {
      case "tutorials": return tutorialIndex(container);
      case "skill": return skillGuide(container, entry);
      case "plugins": return pluginDirectory(container);
      case "works": return workDirectory(container);
      case "compare": return comparison(container, entry);
      case "follow-image": return imageStudy(container);
      case "follow-video": return videoStudy(container);

      case "templates": return templatePreview(container, entry);
      case "launcher":
        container.append(actions(entry.links),
          example(tr("第一次启动", "First launch"),
            tr("下载独立启动器后，在「当前环境」里核对 ComfyUI 根目录和 Python 路径。使用 V9 整合包时，可以直接用包内的启动器。", "Check the ComfyUI root folder and Python path under Current environment. The V9 bundle already includes the launcher.")),
          interfacePreview("launcher-home.png", tr("启动器 v1.1.2 的当前环境、启动选项和快捷目录", "Launcher v1.1.2 showing environment, launch options and folder shortcuts")));
        return;
      case "bundle": return bundlePage(container, entry);
      case "app":
        if (previewClaims) {
          const demo = example(tr("本地领码演示", "Local redemption demo"),
            tr("月卡和永久权益各可领取一次。演示使用虚构码，不能在 App Store 兑换。",
              "Try one monthly and one lifetime code per account. Demo codes cannot be redeemed."));
          demo.append(link("/offer/?lang=" + language, tr("体验领取流程", "Try a demo claim"), "related-link"));
          container.append(demo);
        }
        appPreview(container, entry);
        return;
    }
  }

  const relatedIds = {
    tutorials: ["skill", "bundle", "app"],
    works: ["tutorials", "compare", "templates"],
    launcher: ["bundle", "plugins"],
    bundle: ["launcher", "plugins"],
    plugins: ["launcher", "skill", "bundle"],
    skill: ["plugins", "launcher"],
    compare: ["follow-image", "follow-video"],
    "follow-image": ["follow-video", "compare"],
    "follow-video": ["follow-image", "templates"],
    templates: ["compare", "tutorials"],
    app: ["tutorials", "launcher"],
  };

  function renderDetail(entry) {
    const back = document.querySelector("#entry-back");
    const status = document.querySelector("#entry-status");
    const content = document.querySelector("#entry-content");
    const related = document.querySelector("#entry-related");
    document.querySelector("#entry-body").dataset.entry = entry.id;
    const recipe = entry.kind === "recipe-page";
    const toWorks = recipe || entry.kind === "recipe";
    document.querySelector("#entry-body").classList.toggle("recipe-detail", recipe);
    document.querySelector("#entry-body").classList.toggle("lesson-detail", entry.kind === "topic");
    back.textContent = pick(toWorks ? tr("全部作品", "All works") : tr("返回首页", "Back to home"));
    back.href = toWorks ? detailUrl("works") : entry === worksPage
      ? "index.html#showcase" : "index.html#feed-" + (entry.parentId ?? entry.id);
    document.querySelector(".brand").href = "index.html";
    document.querySelector("#entry-title").textContent = pick(recipe ? entry.clip.workTitle : entry.title);
    document.querySelector("#entry-intro").textContent = pick(entry.desc);
    status.textContent = toWorks ? "" : pick(entry.status);
    status.hidden = !status.textContent;
    pauseMotion?.();
    for (const video of content.querySelectorAll("video")) video.pause();
    if (entry.kind === "topic") {
      for (const img of detail.querySelectorAll(".topic-cover img, .flow-demo img")) {
        topicPhotos.set(img.getAttribute("src"), img);
      }
    }
    content.replaceChildren();
    if (entry.kind === "topic") {
      back.textContent = pick(tr("全部教程", "All tutorials"));
      back.href = detailUrl("tutorials") + "#lesson-" + entry.id;
      renderTopic(content, entry);
      topicPhotos.clear();
    } else renderContent(content, entry);

    const relatedLabel = pick(recipe ? tr("更多资源", "More resources") : tr("其他项目", "More projects"));
    related.setAttribute("aria-label", relatedLabel);
    related.replaceChildren(element("span", "", relatedLabel));
    if (recipe) appendLibraries(related);
    const suggestions = recipe ? [] : relatedIds[entry.id] ?? [];
    for (const id of suggestions) {
      const target = entries.find(item => item.id === id);
      const url = id === "bundle" ? comfy.bundle.links[0].url : detailUrl(id);
      related.append(link(url, pick(target.navTitle ?? (target.id === "app" ? target.cardTitle : target.title)), "related-link"));
    }
    related.hidden = related.childElementCount === 1;
    document.title = pick(entry.title) + " · SweetValberry";
    description.content = pick(entry.desc);
    if (entry.clip?.example) syncExampleMetadata(entry.id);
  }

  function revealRecipeAnchor() {
    const id = location.hash.slice(1);
    const target = id === "dependencies"
      ? document.getElementById("models") || document.getElementById("plugins")
      : document.getElementById(id);
    document.querySelector(".recipe-return")?.remove();
    if (!target?.matches(".recipe-models, .recipe-block, .recipe-fold, .recipe-run-step")) return;
    const origin = document.getElementById(history.state?.returnTo);
    if (origin?.matches(".recipe-run-warning") && target !== origin) {
      const label = tr("已检查，返回第 " + numberOf("run") + " 步继续运行 ↓", "Back to step " + numberOf("run") + " ↓");
      const panel = target.querySelector(":scope > .recipe-surface") || target;
      const back = jumpTo(origin.id, label, "recipe-source recipe-return");
      if (target.id === "downloads" && panel.querySelector(".recipe-file-list")) {
        panel.querySelector(".recipe-file-list").after(back);
      } else panel.append(back);
    }
    openRecipeTarget(target);
    target.scrollIntoView({block: "start", behavior: "instant"});
  }

  function render() {
    if (detailEntry) {
      detail.hidden = false;
      renderDetail(detailEntry);
      if (guide && location.hash) revealRecipeAnchor();
    } else {
      renderGallery(catalogWorks());
      description.content = pick(homepageDescription);
      videoObserver.disconnect();
      for (const video of feed.querySelectorAll("video")) video.pause();
      rotation?.dispose();
      rotation = null;
      feed.replaceChildren(projectIndex());
    }
  }

  render();
  if (guide) {
    window.addEventListener("hashchange", revealRecipeAnchor);
    window.addEventListener("popstate", () => {
      if (detailEntry.clip?.example) {
        const current = new URL(location.href);
        selectExample(current.searchParams.get("view") || current.pathname.split("/").filter(Boolean).pop(), true);
      }
      requestAnimationFrame(revealRecipeAnchor);
    });
    // A reload can restore a scroll offset measured with other panels expanded.
    window.addEventListener("pageshow", event => {
      if (!event.persisted && location.hash) requestAnimationFrame(revealRecipeAnchor);
    });
  }
  if (!detailEntry) {
    still.addEventListener("change", render);
    window.addEventListener("hashchange", () => {
      const match = mainProjects.find(p => location.hash === "#feed-" + p.id);
      const product = apps.find(item => location.hash === "#feed-" + item.id);
      if (product) selectedApp = product;
      if (match) activeId = match.id;
      if (match || product) render();
    });
    if (focusEntry && location.hash === "#content") {
      document.getElementById("open-" + focusEntry)?.focus({preventScroll: true});
      document.getElementById("feed-" + focusEntry)?.scrollIntoView({block: "center", behavior: "instant"});
    }
  }
  new MutationObserver(render).observe(document.documentElement, {attributes: true, attributeFilter: ["lang"]});
})();
