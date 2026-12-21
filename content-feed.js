(() => {
  const feed = document.querySelector("#content");
  const lab = document.querySelector("#experiments");
  const detail = document.querySelector("#entry-page");
  const params = new URLSearchParams(location.search);
  const view = document.documentElement.dataset.view || params.get("view");
  const requested = ["minimax-h3"].includes(view) ? "tutorials" : view;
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
    ...portfolio.recipeSets.flatMap(guide => [
      ...(guide.hub ? [{ ...guide, guide, kind: "recipe", hidden: true, navTitle: guide.title }] : []),
      ...guide.clips.map(clip => ({
        id: clip.pageId, guide, clip, hidden: true, parentId: guide.id, kind: "recipe-page",
        title: clip.pageTitle, desc: clip.desc, status: guide.status, navTitle: clip.workTitle
      }))
    ]),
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

  const mainProjects = entries.filter(item => !item.group && !item.hidden);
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
    templates: "M3 4h18v6H3zM3 14h6v6H3zM13 14h8v6h-8z",
    "scail-2": "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM10 8l6 4-6 4zM3 20h18"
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

  function catalogWorks() {
    const recipes = portfolio.recipeSets.flatMap(set => set.clips.filter(clip => !set.fromShowcase && clip.showInWorks !== false).map(clip => ({
      type: clip.video ? "video" : "image", ratio: clip.ratio || set.ratio || "512 / 896",
      image: "assets/" + clip.poster, previewVideo: clip.video && "assets/" + (clip.preview || clip.video),
      recipeId: clip.pageId, recipeUrl: detailUrl(clip.pageId),
      zh: {title: clip.workTitle.zh, sub: set.status.zh},
      en: {title: clip.workTitle.en, sub: set.status.en}
    })));
    return [...recipes, ...SHOWCASE_ITEMS];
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
      grid.replaceChildren(...items.map(item => buildWorkCard(item, false)));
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

  // The page and its downloads use the same work-specific configuration.
  const guide = detailEntry?.guide;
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
      check: "m4 12 5 5L20 6",
      installed: "M4 4h16v13H4z M8 21h8 M12 17v4 M8 10l3 3 5-6",
      setup: "M12 3v12m-5-5 5 5 5-5 M4 16v4h16v-4",
      workflow: "M4 3h6v5H4z M14 16h6v5h-6z M7 8v7a3 3 0 0 0 3 3h4 M14 5h6 M17 2v6",
      models: "M12 2 2 7l10 5 10-5z M2 12l10 5 10-5 M2 17l10 5 10-5",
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

  function enlargeShot(frame, caption) {
    const dialog = element("dialog", "recipe-viewer");
    dialog.setAttribute("aria-label", pick(caption));
    const bar = element("div", "recipe-viewer-bar");
    const scale = element("button", "recipe-res-button", pick(tr("放大", "Zoom in")));
    const close = element("button", "recipe-res-button", pick(tr("关闭", "Close")));
    const viewport = element("div", "recipe-viewport");
    const copy = frame.cloneNode(true);
    const picture = copy.querySelector("img");
    picture.loading = "eager";
    bar.append(element("span", "", pick(caption)), scale, close);
    viewport.append(copy);
    dialog.append(bar, viewport);
    scale.addEventListener("click", () => {
      const large = viewport.classList.toggle("is-large");
      scale.textContent = pick(large ? tr("适应", "Fit") : tr("放大", "Zoom in"));
      copy.style.width = large ? Math.max(picture.naturalWidth, viewport.clientWidth * 1.5) + "px" : "";
      const mark = copy.querySelector(".recipe-mark");
      if (large && mark) mark.scrollIntoView({block:"center", inline:"center", behavior:"instant"});
      else viewport.scrollTo(0, 0);
    });
    close.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener("close", () => dialog.remove(), {once: true});
    document.body.append(dialog);
    dialog.showModal();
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
      frame.append(media);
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
      hero.append(promptNote(pick(clip.heroPrompt)));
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

  function renderContent(container, entry) {
    if (entry.kind === "recipe") return recipeHub(container);
    if (entry.kind === "recipe-page") return recipePage(container, entry);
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
    app: ["tutorials", "launcher"],
    "scail-2": ["tutorials", "bundle"]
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
    back.textContent = pick(toWorks ? tr("全部作品", "All works") : tr("返回首页", "Back to home"));
    back.href = toWorks ? detailUrl("works") : entry === worksPage
      ? "index.html#showcase" : "index.html#feed-" + (entry.parentId ?? entry.id);
    document.querySelector(".brand").href = "index.html";
    document.querySelector("#entry-title").textContent = pick(recipe ? entry.clip.workTitle : entry.title);
    document.querySelector("#entry-intro").textContent = pick(entry.desc);
    status.textContent = toWorks ? "" : pick(entry.status);
    status.hidden = !status.textContent;
    for (const video of content.querySelectorAll("video")) video.pause();
    content.replaceChildren();
    renderContent(content, entry);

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
      feed.replaceChildren(projectIndex());
    }
  }

  render();
  if (guide) {
    window.addEventListener("hashchange", revealRecipeAnchor);
    window.addEventListener("popstate", () => requestAnimationFrame(revealRecipeAnchor));
    // A reload can restore a scroll offset measured with other panels expanded.
    window.addEventListener("pageshow", event => {
      if (!event.persisted && location.hash) requestAnimationFrame(revealRecipeAnchor);
    });
  }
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
