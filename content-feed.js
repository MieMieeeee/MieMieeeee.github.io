(() => {
  const feed = document.querySelector("#content");
  const detail = document.querySelector("#entry-page");
  const params = new URLSearchParams(location.search);
  const requested = params.get("view");
  const focusEntry = params.get("focus");
  feed.classList.toggle("skip-intro", Boolean(focusEntry || location.hash));
  const pick = value => typeof value === "string" ? value : value?.[language] ?? "";
  const tr = (zh, en) => ({zh, en});
  const sections = new Map(portfolio.sections.map(section => [section.id, section]));
  const tutorials = sections.get("tutorials");
  const comfy = sections.get("comfyui");
  const launcher = comfy.feature;
  const app = sections.get("apps").projects[0];
  const skill = sections.get("skills").projects[0];
  const templates = sections.get("templates").projects[0];
  const creative = new Map(sections.get("creative").projects.map(item => [item.visual, item]));
  const hover = matchMedia("(hover: hover) and (pointer: fine)");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const previewStates = new Map();
  let railResize;
  const onPreviewScreen = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) previewStates.get(target)?.(isIntersecting);
  }, {threshold: 0.2});

  const entries = [
    {
      id: "tutorials", title: tr("AI 视频教程", "AI video tutorials"), image: "works/h3-cats.webp",
      desc: tr("在 B 站和 YouTube 分享 AI 图像与视频制作教程，涵盖模型实测、ComfyUI 工作流搭建、角色与声音一致性，以及从创意到成片的全过程。",
        "I share AI image and video tutorials on Bilibili and YouTube, covering model tests, ComfyUI workflows, character and voice consistency, and the process from idea to finished video."),
      action: tr("看近期教程", "Watch recent tutorials"),
      links: [{url: portfolio.channels, label: tr("查看全部视频", "Browse all videos"), primary: true}]
    },
    {
      id: "bundle", kind: "pack", ...comfy.bundle, image: "comfyui-v9-cover.jpg",
      action: tr("去资源库下载", "Downloads and setup")
    },
    {
      id: "launcher", kind: "logo", ...launcher, image: "launcher.png",
      action: tr("启动器 GitHub", "Launcher on GitHub")
    },
    {
      id: "app", kind: "app", ...app,
      action: tr("打开 App 官网", "Open app website")
    },
    {
      id: "compare", kind: "compare", ...creative.get("compare"), image: "works/h3-rooftop.webp",
      action: tr("看对比示意", "See comparison demo")
    },
    {
      id: "follow-image", kind: "image-flow", ...creative.get("image-flow"), title: "Follow This Image",
      action: tr("了解图片复刻", "See image recreation")
    },
    {
      id: "follow-video", kind: "video-flow", ...creative.get("video-flow"), title: "Follow This Video",
      action: tr("了解视频复刻", "See video recreation")
    },
    {
      id: "skill", secondary: true, ...skill, action: tr("看演示与安装", "Demo and installation")
    },
    {
      id: "templates", secondary: true, ...templates, action: tr("了解模板库", "Explore the library")
    },
    {
      id: "plugins", kind: "plugins", secondary: true, title: tr("ComfyUI 插件", "ComfyUI custom nodes"),
      desc: tr("用于循环、批处理、图像描述和 MinIO 文件操作的节点。", "Nodes for loops, batching, image captioning, and MinIO file operations."),
      action: tr("浏览插件", "Browse custom nodes")
    }
  ];
  const detailEntry = entries.find(entry => entry.id === requested);
  document.documentElement.classList.toggle("detail-view", Boolean(detailEntry));
  document.getElementById("resource-styles").media = detailEntry ? "all" : "not all";
  let currentEntry = Math.max(0, entries.findIndex(entry => entry.id === focusEntry || location.hash === "#feed-" + entry.id));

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

  function artwork(entry, destination) {
    const className = "feed-cover" + (entry.kind ? " cover-" + entry.kind : "");
    const cover = destination ? link(destination, "", className) : element("div", className);
    if (destination) {
      cover.setAttribute("aria-label", pick(entry.title));
      cover.tabIndex = -1;
      cover.draggable = false;
    }
    if (entry.image) {
      cover.append(image(entry.image));
      if (entry.kind === "compare") {
        cover.append(image(entry.image), element("span", "feed-cover-note", pick(tr("对比示意", "Sample comparison"))));
      } else if (entry.icon) {
        cover.append(image(entry.icon, "feed-icon"));
      }
    } else {
      const workflow = element("div", "feed-workflow");
      if (entry.kind === "plugins") {
        workflow.append(element("span", "", pick(tr("批处理", "Batching"))), element("span", "", "MinIO"),
          element("span", "", pick(tr("图像描述", "Captioning"))));
      } else {
        const input = entry.kind === "video-flow" ? portfolio.labels.inputVideo : portfolio.labels.inputImage;
        const arrow = element("b", "", "→");
        arrow.setAttribute("aria-hidden", "true");
        workflow.append(element("span", "", pick(input)), arrow, element("span", "", pick(portfolio.labels.output)));
        cover.append(element("span", "feed-cover-note", pick(tr("流程示意", "Workflow sketch"))));
      }
      cover.append(workflow);
    }
    return cover;
  }

  function accordion(items) {
    const shell = element("div", "accordion-rail");
    const viewport = element("div", "accordion-viewport");
    viewport.id = "content-rail";
    viewport.tabIndex = 0;
    viewport.setAttribute("aria-label", pick(tr("横向内容列表", "Scrollable content")));
    const group = element("div", "feed-accordion");
    const controls = element("div", "accordion-controls");
    const position = element("span", "accordion-position");
    const hintText = hover.matches
      ? tr("滚轮或拖动查看更多", "Scroll or drag for more")
      : tr("左右滑动查看更多", "Swipe to see more");
    const hint = element("span", "accordion-hint", pick(hintText));
    hint.id = "content-rail-hint";
    viewport.setAttribute("aria-describedby", hint.id);

    const previous = element("button", "gal-btn", "←");
    const next = element("button", "gal-btn", "→");
    for (const [button, label] of [[previous, tr("上一张", "Previous card")], [next, tr("下一张", "Next card")]]) {
      button.type = "button";
      button.setAttribute("aria-label", pick(label));
      button.setAttribute("aria-controls", viewport.id);
    }
    controls.append(hint, position, previous, next);
    viewport.append(group);
    shell.append(viewport, controls);

    let inView = false;
    let geometry;
    let pointer = null;
    let lastMousePosition = "";
    let suppressClickUntil = 0;
    const panels = items.map((entry, index) => {
      const destination = entry.links?.find(item => item.directFromCard)?.url ?? ("index.html?view=" + entry.id);
      const article = element("article", "accordion-card");
      article.id = "feed-" + entry.id;
      article.dataset.feedIndex = String(index);
      const heading = element("h2", "accordion-heading");
      const titleLink = link(destination, entry.title, "accordion-toggle");
      heading.append(titleLink);

      const cover = artwork(entry, destination);
      cover.classList.add("accordion-cover");
      const video = entry.id === "tutorials" ? element("video", "accordion-video") : null;
      if (video) {
        video.src = "assets/works/" + pick(portfolio.heroMedia);
        video.poster = "assets/works/h3-cats.webp";
        video.muted = video.defaultMuted = video.loop = video.playsInline = true;
        video.preload = "none";
        video.setAttribute("aria-hidden", "true");
        cover.append(video);
      }

      const copy = element("div", "accordion-copy");
      copy.append(heading, element("p", "accordion-summary", pick(entry.desc)));
      const action = link(destination, entry.action, "tutorial-tag-btn accordion-action");
      action.id = "open-" + entry.id;
      action.draggable = false;
      titleLink.draggable = false;
      if (entry.status) copy.append(element("small", "accordion-status", pick(entry.status)));
      copy.append(action);
      article.append(cover, copy);
      group.append(article);
      return {article, titleLink, action, video};
    });

    function updateVideo() {
      for (const [index, {video}] of panels.entries()) {
        if (!video) continue;
        if (index === currentEntry && inView && !still.matches) video.play().catch(() => {});
        else video.pause();
      }
    }

    function reveal(index, instant = false) {
      if (!geometry) return;
      const {width, closed, expanded, gap, peek} = geometry;
      // Only the selected card is wide, so every card before it uses the folded width.
      const left = index * (closed + gap);
      const right = left + expanded + (index < panels.length - 1 ? gap + peek : 0);
      const start = viewport.scrollLeft;
      const target = left < start ? left : Math.max(start, right - width);
      if (Math.abs(target - start) > 1) {
        viewport.scrollTo({left: target, behavior: instant || still.matches ? "instant" : "smooth"});
      }
    }

    function measure() {
      const width = viewport.clientWidth;
      if (!width || geometry?.width === width) return;
      const gap = Number.parseFloat(getComputedStyle(group).columnGap);
      const narrow = width < 540;
      const peek = narrow ? Math.min(30, Math.round(width * .12)) : 36;
      const closed = narrow ? 112 : Math.min(124, Math.round(width * .176));
      const expanded = narrow ? Math.round(width * .83) : width - 2 * closed - 3 * gap - peek;
      geometry = {width, closed, expanded, gap, peek};
      group.classList.add("is-measuring");
      group.style.setProperty("--closed-width", closed + "px");
      group.style.setProperty("--expanded-width", expanded + "px");
      group.getBoundingClientRect();
      reveal(currentEntry, true);
      group.classList.remove("is-measuring");
      updateEdge();
    }

    function updateEdge() {
      const remaining = viewport.scrollWidth - viewport.clientWidth - viewport.scrollLeft;
      viewport.classList.toggle("has-more", remaining > 5);
    }

    function select(index) {
      currentEntry = index;
      for (const [i, panel] of panels.entries()) {
        const expanded = i === index;
        panel.article.classList.toggle("is-expanded", expanded);
        panel.action.tabIndex = expanded ? 0 : -1;
        panel.action.setAttribute("aria-hidden", String(!expanded));
      }
      position.textContent = (index + 1) + " / " + panels.length;
      previous.disabled = index === 0;
      next.disabled = index === panels.length - 1;
      updateVideo();
      reveal(index);
    }

    previous.addEventListener("click", () => select(currentEntry - 1));
    next.addEventListener("click", () => select(currentEntry + 1));
    viewport.addEventListener("scroll", updateEdge, {passive: true});
    shell.addEventListener("wheel", event => {
      if (!event.cancelable || event.ctrlKey || event.metaKey || viewport.scrollWidth <= viewport.clientWidth) return;
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if (!delta) return;
      const scale = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 :
        event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? viewport.clientWidth : 1;
      event.preventDefault();
      viewport.scrollLeft += delta * scale;
    }, {passive: false});
    viewport.addEventListener("keydown", event => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const index = event.key === "Home" ? 0 : event.key === "End" ? panels.length - 1 :
        Math.max(0, Math.min(panels.length - 1, currentEntry + (event.key === "ArrowRight" ? 1 : -1)));
      select(index);
      panels[index].titleLink.focus({preventScroll: true});
    });

    viewport.addEventListener("pointerdown", event => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      suppressClickUntil = 0;
      pointer = {id: event.pointerId, x: event.clientX, scroll: viewport.scrollLeft, dragging: false};
    });
    viewport.addEventListener("pointermove", event => {
      if (pointer?.id === event.pointerId) {
        const delta = event.clientX - pointer.x;
        if (!pointer.dragging && Math.abs(delta) >= 7) {
          pointer.dragging = true;
          viewport.classList.add("is-dragging");
          viewport.setPointerCapture(event.pointerId);
        }
        if (pointer.dragging) {
          event.preventDefault();
          viewport.scrollLeft = pointer.scroll - delta;
        }
        return;
      }
      if (!hover.matches || event.pointerType !== "mouse" || event.buttons) return;
      const coordinates = event.clientX + ":" + event.clientY;
      if (coordinates === lastMousePosition) return;
      lastMousePosition = coordinates;
      // Layout can move a card beneath a stationary pointer. Switch only on mouse movement.
      const index = Number(event.target.closest("[data-feed-index]")?.dataset.feedIndex);
      if (Number.isInteger(index) && index !== currentEntry) select(index);
    });

    function endDrag(event) {
      if (!pointer || pointer.id !== event.pointerId) return;
      if (pointer.dragging) {
        suppressClickUntil = performance.now() + 220;
        viewport.classList.remove("is-dragging");
      }
      pointer = null;
    }

    viewport.addEventListener("pointerup", endDrag);
    viewport.addEventListener("pointercancel", endDrag);
    viewport.addEventListener("pointerleave", () => {
      if (!pointer?.dragging) pointer = null;
      lastMousePosition = "";
    });
    viewport.addEventListener("click", event => {
      if (event.detail && performance.now() < suppressClickUntil) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    }, true);
    viewport.addEventListener("click", event => {
      if (event.target.closest("button, a")) return;
      const index = Number(event.target.closest("[data-feed-index]")?.dataset.feedIndex);
      if (Number.isInteger(index) && index !== currentEntry) select(index);
    });

    select(currentEntry);
    railResize = new ResizeObserver(measure);
    railResize.observe(viewport);
    previewStates.set(shell, visible => {
      inView = visible;
      updateVideo();
    });
    onPreviewScreen.observe(shell);
    return shell;
  }

  function list(title, rows) {
    const group = element("section", "entry-list");
    const items = element("div", "index-list");
    const dateFormat = new Intl.DateTimeFormat(language === "en" ? "en" : "zh-CN", {
      year: "numeric", month: "short", day: "numeric", timeZone: "UTC"
    });
    for (const row of rows) {
      const item = link(row.url, "", "index-row");
      const copy = element("div", "row-main");
      const titleLine = element("div", "row-title-line");
      titleLine.append(element("strong", "row-title", pick(row.title)));
      if (row.published) {
        const date = element("time", "row-date", dateFormat.format(new Date(row.published)));
        date.dateTime = row.published;
        titleLine.append(date);
      }
      copy.append(titleLine, element("span", "row-desc", pick(row.desc)));
      const arrow = element("span", "row-arrow", "↗");
      arrow.setAttribute("aria-hidden", "true");
      item.append(copy, arrow);
      items.append(item);
    }
    group.append(element("h2", "", pick(title)), items);
    return group;
  }

  function renderDetail(entry) {
    const body = document.querySelector("#entry-body");
    const back = document.querySelector("#entry-back");
    const status = document.querySelector("#entry-status");
    const media = document.querySelector("#entry-media");
    const actions = document.querySelector("#entry-actions");
    const extras = document.querySelector("#entry-extras");
    body.dataset.entry = entry.id;
    document.querySelector("#entry-back-label").textContent = pick(tr("返回首页", "Back to home"));
    back.href = "index.html?focus=" + encodeURIComponent(entry.id) + "#content";
    document.querySelector(".brand").href = back.href;
    document.querySelector("#entry-title").textContent = pick(entry.title);
    document.querySelector("#entry-intro").textContent = pick(entry.desc);
    status.textContent = pick(entry.status);
    status.hidden = !status.textContent;
    media.replaceChildren();
    extras.replaceChildren();
    if (entry.id === "tutorials") {
      const video = element("video");
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.poster = "assets/works/h3-cats.webp";
      video.src = "assets/works/" + pick(portfolio.heroMedia);
      media.append(video);
      const videos = [...tutorials.videos[language]].sort((a, b) => b.published.localeCompare(a.published));
      extras.append(list(tr("视频列表", "Videos"), videos));
    } else {
      const thumbnail = artwork(entry);
      media.append(thumbnail);
      if (entry.kind === "compare") {
        const slider = element("input");
        slider.type = "range";
        slider.value = 51;
        slider.addEventListener("input", () => thumbnail.style.setProperty("--split", slider.value + "%"));
        const label = element("label", "entry-slider", pick(tr("拖动试试。示意使用同一张图的灰度和彩色版本。", "Drag to try the comparison. This sample uses grayscale and color versions of the same image.")));
        label.append(slider);
        extras.append(label);
      } else if (entry.kind === "plugins") {
        extras.append(list(tr("插件仓库", "Node repositories"), comfy.plugins.map(([title, desc]) => ({title, desc, url: portfolio.repo + title}))));
      }
    }
    actions.replaceChildren(...(entry.links ?? []).map(item =>
      link(item.url, item.label, "drive-btn")
    ));
    actions.hidden = !actions.childElementCount;
    extras.hidden = !extras.childElementCount;
    document.title = pick(entry.title) + " · SweetValberry";
  }

  function render() {
    document.querySelector("#feed-intro-start").textContent = pick(tr(
      "嗨，你好呀~~ 这里有我录的教程、制作的 ",
      "Hi there! Here are my video tutorials, the "
    ));
    document.querySelector("#feed-intro-end").textContent = pick(tr(
      " 整合包，还有一些折腾着折腾着就做出来的小工具。随便逛逛，说不定正好有你用得上的呢~",
      " bundle I put together, and a few little tools I made along the way. Have a look around. You might find something useful!"
    ));
    document.querySelector("#project-notes-title").textContent = pick(tr("近期随记", "Notebook"));
    feed.setAttribute("aria-label", pick(tr("内容", "Content")));
    if (detailEntry) {
      detail.hidden = false;
      renderDetail(detailEntry);
    } else {
      onPreviewScreen.disconnect();
      railResize?.disconnect();
      previewStates.clear();
      for (const video of feed.querySelectorAll("video")) video.pause();
      feed.replaceChildren(accordion(entries));
    }
  }

  render();
  new MutationObserver(render).observe(document.documentElement, {attributes: true, attributeFilter: ["lang"]});
})();
