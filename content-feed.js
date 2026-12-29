(() => {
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

  const entries = [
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
      ...(guide.hub ? [{ ...guide, guide, kind: "recipe", hidden: true, navTitle: guide.title }] : []),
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
      const cover = artwork(entry.homeDemo ? {...entry, image: pick(entry.homeDemo) + ".webp"} : entry);
      cover.classList.add("cover-" + entry.id);
      cover.firstChild.loading = "eager";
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
        clip.src = "assets/" + preview;
        posters[index].replaceWith(clip);
        videoObserver.observe(clip);
      }
      if (rail.scrollWidth > rail.clientWidth) {
        rail.scrollLeft = item.offsetLeft + (item.offsetWidth - rail.clientWidth) / 2;
      }
    }

    const stills = {
      tutorials: pick(latestTutorial.demo) + ".webp", bundle: "demos/bundle-print.webp",
      launcher: pick(journalDemo("launcher")) + ".webp",
      skill: "agent-poster.webp", plugins: pick(journalDemo("plugins")) + ".webp"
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
      const thumb = image(work.poster);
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
