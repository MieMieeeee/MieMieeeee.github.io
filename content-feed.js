(() => {
  const feed = document.querySelector("#content");
  const lab = document.querySelector("#experiments");
  const detail = document.querySelector("#entry-page");
  const params = new URLSearchParams(location.search);
  const view = document.documentElement.dataset.view || params.get("view");
  const requested = ["minimax-h3", "scail-2"].includes(view) ? "tutorials" : view;
  const focusEntry = params.get("focus");
  const feedNavType = performance.getEntriesByType?.("navigation")?.[0]?.type;
  const skipFeedIntro = Boolean(focusEntry || (location.hash && location.hash !== "#top" && feedNavType !== "reload"));
  feed.classList.toggle("skip-intro", skipFeedIntro);
  if (lab) lab.classList.toggle("skip-intro", skipFeedIntro);
  const pick = value => typeof value === "string" ? value : value?.[language] ?? "";
  const tr = (zh, en) => ({zh, en});
  const sections = new Map(portfolio.sections.map(section => [section.id, section]));
  const tutorials = sections.get("tutorials");
  const { worksPage } = portfolio;
  const comfy = sections.get("comfyui");
  const launcher = comfy.feature;
  const app = sections.get("apps").projects[0];
  // Only the isolated loopback server supplies this marker. Static pages keep the product link.
  const previewClaims = location.origin === "http://127.0.0.1:47831"
    && document.querySelector('meta[name="demo-claim"]')?.content === "/offer/";
  const skill = sections.get("skills").projects[0];
  const templates = sections.get("templates").projects[0];
  const creative = new Map(sections.get("creative").projects.map(item => [item.visual, item]));
  const still = matchMedia("(prefers-reduced-motion: reduce)");

  const entries = [
    {
      id: "tutorials", title: tr("AI 视频教程", "AI video tutorials"), image: "works/h3-cats.webp",
      short: tr("教程", "Videos"), preview: "works/h3-cats-preview.mp4",
      desc: tr("在 B 站看我的视频制作、动作迁移和图像模型教程。","Watch tutorials on video production, motion transfer and image models on YouTube."),
      caption: tr("长视频、动作迁移与图像模型百科", "Long videos, motion and image models"),
      links: [{url: portfolio.channels, label: tr("在 B 站查看全部视频", "All videos on YouTube"), primary: true}]
    },
    {
      id: "app", short: tr("闹钟", "Alarm"), kind: "app", ...app,
      cardTitle: tr(app.title.zh + " · 闹钟 App", "Wake Me Up · Alarm App"),
      caption: tr("挑个喜欢的声音，叫你起床 · iOS", "An iOS alarm with character voices")
    },
    {
      id: "launcher", ...launcher, image: "launcher-home.png", thumb: "launcher-icon.webp",
      short: tr("启动器", "Launch"),
      caption: tr("在 Windows 上切换环境、管理插件和模型目录", "Switch environments and manage plugins and models on Windows")
    },
    {
      id: "skill", ...skill, short: "Agent", preview: "agent-preview.mp4",
      caption: tr("用自然语言运行 ComfyUI 工作流", "Run ComfyUI workflows with natural language")
    },
    {
      id: "bundle", short: tr("整合包", "Bundle"), kind: "pack", ...comfy.bundle,
      cardTitle: tr("ComfyUI整合包V9.0", "ComfyUI Bundle V9.0"),
      image: "comfyui-v9-cover.jpg", thumb: "bundle-icon.svg",
      caption: tr("版本选择、安装教程、模型库与工作流", "Editions, installation, models and workflows")
    },
    {
      id: "plugins", short: tr("插件", "Nodes"), image: "plugin-workflow.png", title: tr("ComfyUI 插件", "ComfyUI custom nodes"),
      desc: tr("点击插件名，在 GitHub 查看安装说明和使用示例。", "Open a plugin on GitHub for installation and usage instructions."),
      caption: tr("批量处理、图像打标与视频生成节点", "Custom nodes for batches, captioning and video generation")
    },
    {
      id: "compare", group: "experiments", kind: "compare", ...creative.get("compare"), image: "works/h3-rooftop.webp",
      caption: tr("对比图片和视频", "Compare images and videos")
    },
    {
      id: "follow-image", group: "experiments", kind: "image-flow", ...creative.get("image-flow"),
      caption: tr("参考图复刻", "Recreate an image")
    },
    {
      id: "follow-video", group: "experiments", kind: "video-flow", ...creative.get("video-flow"),
      caption: tr("参考视频复刻", "Recreate a video")
    },
    {
      id: "templates", group: "experiments", ...templates, caption: tr("我的常用镜头", "My reusable shots")
    }
  ];
  const detailEntry = [worksPage, ...entries].find(entry => entry.id === requested);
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

  const mainProjects = entries.filter(item => item.group !== "experiments");
  let activeId = mainProjects.find(p => location.hash === "#feed-" + p.id)?.id
    ?? (location.hash === "#content" ? focusEntry : null) ?? "tutorials";
  const videoObserver = new IntersectionObserver(changes => {
    for (const {target, isIntersecting} of changes) {
      if (target.isConnected && isIntersecting && !still.matches && !motionPaused) target.play().catch(() => {});
      else target.pause();
    }
  });

  function projectBrowser() {
    const browser = element("div", "project-browser");
    const stage = link("#", "", "project-stage");
    const media = element("div", "project-media");
    media.id = "covers";
    media.setAttribute("aria-hidden", "true");
    // Stack the captions in one grid cell so changing projects never moves the rail.
    const captions = mainProjects.map(entry => {
      const copy = element("div", "project-copy");
      copy.append(element("h3", "", pick(entry.cardTitle ?? entry.title)),
        element("p", "", pick(entry.caption)));
      return copy;
    });
    const more = element("span", "project-more", pick(tr("查看项目", "View project")));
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
      const cover = artwork(entry);
      cover.classList.add("cover-" + entry.id);
      if (entry.id === "app") cover.querySelector(".feed-icon").replaceWith(image("wake-alarms.jpg", "alarm-screen"));
      media.append(cover);
      return cover;
    });
    function select(index) {
      clearTimeout(timer);
      if (index === current || (current !== -1 && !browser.isConnected)) return;
      const entry = mainProjects[index];
      const item = rail.children[index];
      const oldVideo = media.querySelector("video");
      if (oldVideo) {
        videoObserver.unobserve(oldVideo);
        oldVideo.pause();
        oldVideo.remove();
      }
      if (current !== -1) {
        covers[current].classList.remove("visible");
        rail.children[current].removeAttribute("aria-current");
      }
      current = index;
      activeId = entry.id;
      item.setAttribute("aria-current", "true");
      const cover = covers[index];
      cover.classList.add("visible");
      cover.firstChild.loading = "eager";
      stage.setAttribute("href", item.getAttribute("href"));
      captions.forEach((copy, i) => copy.classList.toggle("visible", i === index));
      if (entry.preview && !still.matches) {
        const clip = element("video");
        clip.muted = clip.defaultMuted = clip.loop = clip.playsInline = true;
        clip.preload = "none";
        clip.poster = "assets/" + entry.image;
        clip.src = "assets/" + entry.preview;
        cover.append(clip);
        videoObserver.observe(clip);
      }
      if (rail.scrollWidth > rail.clientWidth) {
        rail.scrollLeft = item.offsetLeft + (item.offsetWidth - rail.clientWidth) / 2;
      }
    }

    mainProjects.forEach((entry, index) => {
      // Return links always bring the whole preview into view, including on phones.
      const anchor = element("span", "project-anchor");
      anchor.id = "feed-" + entry.id;
      browser.prepend(anchor);
      const direct = entry.links?.find(link => link.directFromCard);
      const item = link(direct?.url ?? detailUrl(entry.id), "", "project-option");
      item.id = "open-" + entry.id;
      const label = pick(entry.cardTitle ?? entry.title);
      item.setAttribute("aria-label", label);
      const thumb = element("span", "project-thumb thumb-" + entry.id);
      thumb.append(image(entry.thumb ?? entry.icon ?? entry.image));
      item.append(thumb, element("span", "full-name", label), element("span", "short-name", pick(entry.short)));
      rail.append(item);
      item.addEventListener("pointerenter", event => {
        if (event.pointerType === "mouse") timer = setTimeout(() => select(index), 75);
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
    compare: "M12 2v20M9 5H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h4M15 5h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-4M3 16l4-4 2 2M15 12l2-2 4 4",
    "follow-image": "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM3 17l5-5 4 4 4-5 5 6M11 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0",
    "follow-video": "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM10 8l6 4-6 4z",
    templates: "M3 4h18v6H3zM3 14h6v6H3zM13 14h8v6h-8z"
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
    main.append(toolIcon(entry));
    const copy = element("div", "project-copy");
    const heading = element("h3", "", pick(entry.cardTitle ?? entry.title));
    copy.append(heading, element("p", "", pick(entry.caption)));
    main.append(copy);
    row.append(main);
    return row;
  }

  function projectIndex() {
    const root = document.createDocumentFragment();
    const head = element("div", "project-head");
    const title = element("h2", "", pick(tr("我的项目", "My projects")));
    head.append(title);
    if (!still.matches) {
      const toggle = element("button", "motion-control");
      toggle.type = "button";
      function updateLabel() {
        toggle.textContent = pick(motionPaused ? tr("继续播放", "Resume motion") : tr("暂停动态", "Pause motion"));
        document.documentElement.classList.toggle("motion-paused", motionPaused);
      }
      toggle.addEventListener("click", () => {
        motionPaused = !motionPaused;
        updateLabel();
        const clip = feed.querySelector("#covers video");
        if (motionPaused) clip?.pause();
        else clip?.play().catch(() => {});
      });
      updateLabel();
      head.append(toggle);
    }
    const projects = element("section");
    title.id = "projects-heading";
    projects.setAttribute("aria-labelledby", title.id);
    projects.append(head, projectBrowser());
    const labHead = element("div", "project-head");
    const labTitle = element("h2", "", pick(tr("创作实验", "Creative lab")));
    labTitle.id = "lab-heading";
    labHead.append(labTitle, element("small", "", pick(tr("自用中 · 暂未公开", "Personal use · Unreleased"))));
    lab.replaceChildren(labHead);
    root.append(projects);
    const block = element("div", "project-grid");
    for (const entry of entries.filter(item => item.group === "experiments")) block.append(experimentLink(entry));
    lab.append(block);
    return root;
  }

  const description = document.querySelector('meta[name="description"]');
  const homepageDescription = tr(description.content, "AI video tutorials, the Wake Me Up iOS voice alarm, ComfyUI tools and creative experiments by SweetValberry.");
  const detailUrl = id => document.documentElement.hasAttribute("data-static")
    ? encodeURIComponent(id) + "/"
    : "index.html?view=" + encodeURIComponent(id);

  function actions(links) {
    const group = element("div", "entry-actions");
    for (const item of links) {
      group.append(link(item.url, item.label, item.primary ? "btn-ink" : "btn-soft"));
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
    video.poster = "assets/" + poster;
    video.src = "assets/" + file;
    video.addEventListener("play", () => {
      for (const other of detail.querySelectorAll("video")) if (other !== video) other.pause();
    });
    return video;
  }

  function clipPlayer() {
    return player("works/" + pick(portfolio.heroMedia), "works/h3-cats.webp", portfolio.labels.heroTitle);
  }

  function tutorialIndex(container, entry) {
    const highlights = section(tr("精选教程", "Featured tutorials"), "tutorial-grid");
    const featured = [
      {
        src: "works/h3-cats.webp",
        title: tr("MiniMax H3 长视频制作", "Long videos with MiniMax H3"),
        pos: "45%",
        url: { zh: "https://www.bilibili.com/video/BV1YKhb6SEqt/", en: "https://www.youtube.com/watch?v=jBM7JPZhyqQ" }
      },
      {
        src: "works/scail-gesture.webp",
        title: tr("SCAIL-2 动作迁移", "Motion transfer with SCAIL-2"),
        pos: "26%",
        url: { zh: "https://www.bilibili.com/video/BV1eGM36VEKd/", en: "https://www.youtube.com/watch?v=Ir4pcDIuXWQ" }
      },
      {
        src: "works/qwen-window.webp",
        title: tr("Qwen Image 2.1 百科", "Qwen Image 2.1 guide"),
        pos: "28%",
        url: { zh: "https://www.bilibili.com/video/BV1shaz6TEQh", en: "https://www.youtube.com/watch?v=ZJp6h5nKSy0" }
      },
      {
        src: "works/flux3-bookstore.webp",
        title: tr("FLUX.3 Klein 百科", "FLUX.3 Klein guide"),
        pos: "18%",
        url: { zh: "https://www.bilibili.com/video/BV1ncnZ6nEvZ", en: "https://www.youtube.com/watch?v=mmKyhpA_3kA" }
      },
      {
        src: "works/h3-rooftop.webp",
        title: tr("MiniMax H3 Image 百科", "MiniMax H3 Image guide"),
        pos: "45%",
        url: { zh: "https://www.bilibili.com/video/BV1xty6zHEtA", en: "https://www.youtube.com/watch?v=61b_Es9ToqQ" }
      },
      {
        src: "works/h3-speed-pika.webp",
        title: tr("Pika 6 步加速实测", "Pika 6-step LoRA test"),
        pos: "42%",
        url: { zh: "https://www.bilibili.com/video/BV1AsxD6JEJJ", en: "https://www.youtube.com/watch?v=NgwWu4gIXeo" }
      },
      {
        src: "works/relayvsr-2x.webp",
        title: tr("RelayVSR 视频放大横评", "RelayVSR video upscaling"),
        pos: "24%",
        url: { zh: "https://www.bilibili.com/video/BV1sDWu6YEY3", en: "https://www.youtube.com/watch?v=jglJJOo88kc" }
      },
      {
        src: "works/h3-desk.webp",
        title: tr("MiniMax H3 百科全书", "MiniMax H3 encyclopedia"),
        pos: "50%",
        url: { zh: "https://www.bilibili.com/video/BV19K8F6PEzN/", en: "https://www.youtube.com/watch?v=67XyWWkt0Bs" }
      },
      {
        src: "comfyui-v9-cover.jpg",
        title: tr("ComfyUI V9 整合包安装与使用", "ComfyUI V9 bundle setup"),
        pos: "40%",
        url: { zh: "https://www.bilibili.com/video/BV1TFM96HEQR/", en: "https://www.youtube.com/watch?v=FapN4rPN0kA" }
      }
    ];
    for (const item of featured) {
      const card = link(item.url, "", "tutorial-card");
      const cover = image(item.src);
      cover.loading = "eager";
      cover.style.objectPosition = "50% " + item.pos;
      card.append(cover, element("h3", "", pick(item.title)));
      highlights.append(card);
    }

    const ctaCard = link(portfolio.channels, "", "tutorial-channel-cta");
    const ctaCopy = element("div", "tutorial-cta-copy");
    ctaCopy.append(
      element("span", "tutorial-cta-kicker", pick(tr("BILIBILI · 完整教程频道", "YOUTUBE · FULL TUTORIALS"))),
      element("strong", "", pick(tr("去 B 站查看全部教程", "Browse all tutorials on YouTube"))),
      element("p", "", pick(tr("持续更新 ComfyUI 工作流、视频生成实测与长视频制作拆解。", "More ComfyUI workflows, model tests, and step-by-step filmmaking breakdowns.")))
    );
    const ctaBtn = element("span", "tutorial-cta-pill", pick(tr("前往 B 站频道 ↗", "Open YouTube ↗")));
    ctaCard.append(ctaCopy, ctaBtn);

    container.append(highlights, ctaCard);
  }

  function pluginDirectory(container) {
    const featured = ["ComfyUI-MieNodes", "ComfyUI-CaptionThis", "ComfyUI-Mie-Tela"];
    const rows = featured
      .map(name => comfy.plugins.find(([title]) => title === name))
      .filter(Boolean)
      .map(([title, desc]) => ({title, desc, url: portfolio.repo + title, source: "GitHub ↗"}));
    container.append(list(tr("热门插件", "Popular plugins"), rows));
  }

  function workDirectory(container) {
    const controls = element("div", "work-filters");
    const grid = element("div", "work-grid");
    const filters = [["all", tr("全部", "All")], ["video", tr("视频", "Video")], ["image", tr("图像", "Images")]];
    const initial = params.get("type");
    function select(type) {
      for (const btn of controls.children) btn.setAttribute("aria-pressed", String(btn.dataset.type === type));
      const items = SHOWCASE_ITEMS.filter(item => type === "all" || item.type === type);
      grid.replaceChildren(...items.map(item => buildWorkCard(item, false)));
    }
    for (const [type, name] of filters) {
      const button = element("button", "", pick(name));
      button.type = "button";
      button.dataset.type = type;
      const count = SHOWCASE_ITEMS.filter(item => type === "all" || item.type === type).length;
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

  function referenceStudy(container, isVideo) {
    const figure = element("figure", "reference-study");
    const note = element("figcaption", "", pick(tr("参考示例选自我的 MiniMax H3 作品，仅用于讲解。", "A reference from my portfolio, shown here to illustrate what to look for.")));
    if (isVideo) {
      figure.append(clipPlayer(), note);
      container.append(figure,
        example(tr("先看动作，再看节奏", "Read the movement"),
          tr("把进度条拉回开头，留意两只猫的视线和手部动作。再看第二遍，试着找出动作停顿和镜头切换的时刻。", "Start with the cats’ eyes and paws. Replay the clip and mark the pauses and cuts.")),
        actions([{label: tr("看《职场双猫》制作流程", "Making Office Cats"), url: portfolio.cats, primary: true}]));
      return;
    }
    const work = SHOWCASE_ITEMS.find(item => item.image === "assets/works/h3-rooftop.webp");
    const stillImage = image("works/h3-rooftop.webp");
    stillImage.alt = pick(tr("白床单之间，夕阳落在远处的楼顶上方", "The setting sun framed by two white sheets above the city"));
    figure.append(stillImage, note);
    container.append(figure,
      example(tr("先看位置，再看光线", "Read the composition"),
        tr("左边的大块床单和右边的人物把视线引向中间的落日。再看背光下的白布，靠近太阳的边缘透着暖色，阴影里则偏蓝。", "The sheet on the left and the figure on the right frame the sun. Notice the warm backlight along the fabric and the cool blue shadows.")));
    if (work) {
      const prompt = element("button", "btn-ink", pick(tr("查看原图与提示词", "View image and prompt")));
      prompt.type = "button";
      prompt.addEventListener("click", () => openWorkModal(work));
      container.append(prompt);
    }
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

  function renderContent(container, entry) {
    switch (entry.id) {
      case "tutorials": return tutorialIndex(container, entry);
      case "skill": return skillGuide(container, entry);
      case "plugins": return pluginDirectory(container);
      case "works": return workDirectory(container);
      case "compare": return comparison(container, entry);
      case "follow-image": return referenceStudy(container, false);
      case "follow-video": return referenceStudy(container, true);
      case "templates": return templatePreview(container, entry);
      case "launcher":
        container.append(actions(entry.links),
          example(tr("第一次启动", "First launch"),
            tr("下载独立启动器后，在「当前环境」里核对 ComfyUI 根目录和 Python 路径。使用 V9 整合包时，可以直接用包内的启动器。", "Check the ComfyUI root folder and Python path under Current environment. The V9 bundle already includes the launcher.")),
          interfacePreview("launcher-home.png", tr("启动器 v1.1.2 的当前环境、启动选项和快捷目录", "Launcher v1.1.2 showing environment, launch options and folder shortcuts")));
        return;
      case "bundle":
      case "app":
        if (entry.id === "app" && previewClaims) {
          const demo = example(tr("本地领码演示", "Local redemption demo"),
            tr("月卡和永久权益各可领取一次。演示使用虚构码，不能在 App Store 兑换。",
              "Try one monthly and one lifetime code per account. Demo codes cannot be redeemed."));
          demo.append(link("/offer/?lang=" + language, tr("体验领取流程", "Try a demo claim"), "related-link"));
          container.append(demo);
        }
        if (entry.id === "app") appPreview(container, entry);
        else container.append(actions(entry.links), artwork(entry));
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
    app: ["tutorials", "launcher"]
  };

  function renderDetail(entry) {
    const back = document.querySelector("#entry-back");
    const status = document.querySelector("#entry-status");
    const content = document.querySelector("#entry-content");
    const related = document.querySelector("#entry-related");
    document.querySelector("#entry-body").dataset.entry = entry.id;
    back.textContent = pick(tr("返回首页", "Back to home"));
    back.href = entry === worksPage ? "index.html#showcase" : "index.html#feed-" + entry.id;
    document.querySelector(".brand").href = "index.html";
    document.querySelector("#entry-title").textContent = pick(entry.title);
    document.querySelector("#entry-intro").textContent = pick(entry.desc);
    status.textContent = pick(entry.status);
    status.hidden = !status.textContent;
    content.replaceChildren();
    renderContent(content, entry);

    const relatedLabel = pick(tr("其他项目", "More projects"));
    related.setAttribute("aria-label", relatedLabel);
    related.replaceChildren(element("span", "", relatedLabel));
    for (const id of relatedIds[entry.id] ?? []) {
      const target = entries.find(item => item.id === id);
      const url = id === "bundle" ? comfy.bundle.links[0].url : detailUrl(id);
      related.append(link(url, target.id === "app" ? target.cardTitle : target.title, "related-link"));
    }
    document.title = pick(entry.title) + " · SweetValberry";
    description.content = pick(entry.desc);
  }

  function render() {
    if (detailEntry) {
      detail.hidden = false;
      renderDetail(detailEntry);
    } else {
      renderGallery();
      description.content = pick(homepageDescription);
      videoObserver.disconnect();
      for (const video of feed.querySelectorAll("video")) video.pause();
      feed.replaceChildren(projectIndex());
    }
  }

  render();
  if (!detailEntry) {
    still.addEventListener("change", render);
    window.addEventListener("hashchange", () => {
      const match = mainProjects.find(p => location.hash === "#feed-" + p.id);
      if (match) {
        activeId = match.id;
        render();
      }
    });
    if (focusEntry && location.hash === "#content") {
      document.getElementById("open-" + focusEntry)?.focus({preventScroll: true});
      document.getElementById("feed-" + focusEntry)?.scrollIntoView({block: "center", behavior: "instant"});
    }
  }
  new MutationObserver(render).observe(document.documentElement, {attributes: true, attributeFilter: ["lang"]});
})();
