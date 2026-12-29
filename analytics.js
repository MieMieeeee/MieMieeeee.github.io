(() => {
  const websiteId = document.currentScript.dataset.websiteId;
  if (!websiteId || location.origin !== "https://miemieeeee.github.io") return;

  function classify(link) {
    const {hostname, pathname, searchParams} = new URL(link.href);
    const bili = hostname === "www.bilibili.com" && pathname.match(/^\/video\/(BV\w+)(?:\/|$)/);
    if (bili) return ["tutorial_click", {platform: "bilibili", video: bili[1]}];
    if (hostname === "www.youtube.com" && pathname === "/watch" && searchParams.get("v")) {
      return ["tutorial_click", {platform: "youtube", video: searchParams.get("v")}];
    }
    // Ignore other drives and Feishu documents, including model lists and setup help.
    if (link.closest("#bundle-files, .pack-download, .recipe-bundle")) {
      if (hostname === "pan.quark.cn") return ["comfyui_v9_click", {drive: "quark"}];
      if (hostname === "pan.baidu.com") return ["comfyui_v9_click", {drive: "baidu"}];
    }
    if (hostname.endsWith(".feishu.cn") && link.closest("#prompts")) {
      const label = link.querySelector("[data-copy]");
      if (label) return ["feishu_prompt_click", {article: label.dataset.copy, title: label.textContent.trim()}];
    }
  }

  const pending = [];
  function onClick(event) {
    const link = event.target.closest?.('a[href^="https://"]');
    const entry = link && classify(link);
    if (!entry) return;
    if (window.umami?.track) window.umami.track(...entry);
    else if (pending.length < 20) pending.push(entry);
  }
  document.addEventListener("click", onClick, true);

  const tracker = document.createElement("script");
  tracker.src = "https://cloud.umami.is/script.js";
  tracker.dataset.websiteId = websiteId;
  tracker.dataset.excludeHash = "true";
  tracker.onload = () => {
    for (const entry of pending.splice(0)) window.umami?.track?.(...entry);
  };
  tracker.onerror = () => document.removeEventListener("click", onClick, true);
  document.head.append(tracker);
})();
