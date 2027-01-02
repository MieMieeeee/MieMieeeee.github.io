// Recipe subtitles use the same model + method + result pattern in both languages.
function recipeIntro(model, zhAction, enAction) {
  return {
    zh: `使用 ${model} 模型，${zhAction}。`,
    en: `Use ${model} to ${enAction}.`
  };
}

const scailMemoryTips = [
  {
    label: { zh: "调低视频尺寸", en: "Reduce the video dimensions" },
    target: "video-size"
  },
  {
    model: "main",
    downloadLabel: { zh: "查看主模型目录", en: "Download default INT8 model" },
    label: {
      zh: "使用与工作流兼容、占用显存更小的量化模型。",
      en: "Use a compatible quantized model that needs less GPU memory."
    }
  }
];

const portfolio = {
  "labels": {
    "skip": {
      "zh": "跳到主要内容",
      "en": "Skip to content"
    },
    "resources": {
      "zh": "资源下载",
      "en": "Downloads"
    },
    "language": {
      "zh": "页面语言",
      "en": "Language"
    },
    "greeting": {
      "zh": "嗨，你好呀，我是",
      "en": "Hi, I’m"
    },
    "name": {
      "zh": "黎黎原上咩",
      "en": "SweetValberry"
    },
    "intro": {
      "zh": "我做中英文 AI 视频教程，也会把制作时遇到的问题做成工具。这里还有我做的 App。",
      "en": "I make bilingual AI video tutorials, build tools for my creative process, and develop independent apps."
    },
    "browse": {
      "zh": "看看我的项目",
      "en": "Explore my projects"
    },
    "heroKicker": {
      "zh": "教程成片 · MiniMax H3",
      "en": "Tutorial output · MiniMax H3"
    },
    "heroTitle": {
      "zh": "职场双猫",
      "en": "Office Cats"
    },
    "heroPlay": {
      "zh": "播放职场双猫片段",
      "en": "Play Office Cats"
    },
    "tutorialAction": {
      "zh": "B 站看教程",
      "en": "Watch on YouTube"
    },
    "projectsTitle": {
      "zh": "我的项目",
      "en": "Projects"
    },
    "categories": {
      "zh": "项目类目",
      "en": "Project categories"
    },
    "about": {
      "zh": "关于我",
      "en": "About"
    },
    "aboutCopy": {
      "zh": "这里收着我的教程、工具和还在继续做的小项目。也可以在这些地方找到我。",
      "en": "A home for my tutorials, tools, and projects in progress. You can also find me here."
    },
    "top": {
      "zh": "回到顶部",
      "en": "Back to top"
    },
    "close": {
      "zh": "关闭",
      "en": "Close"
    },
    "openTemplate": {
      "zh": "打开本机模板库",
      "en": "Open local template library"
    },
    "inputImage": {
      "zh": "参考图片",
      "en": "Reference image"
    },
    "inputVideo": {
      "zh": "参考视频",
      "en": "Reference video"
    },
    "output": {
      "zh": "复刻结果",
      "en": "Recreated output"
    },
    "layout": {
      "zh": "流程示意",
      "en": "Workflow sketch"
    },
    "compareKnob": {
      "zh": "拖动查看对比样例",
      "en": "Drag to try the sample comparison"
    }
  },
  "sections": [
    {
      "id": "tutorials",
      "videos": {
        "zh": [
          {
            "title": "ComfyUI Tela 插件更新",
            "desc": "多音频参考、实时预览和显存预算设置。",
            "published": "2026-12-08",
            "url": "https://www.bilibili.com/video/BV1tJCFzrEoU/"
          },
          {
            "title": "用 Tela 在 ComfyUI 跑 MiniMax H3",
            "desc": "实测生成速度和显存占用，6 GB 显存也可以试试。",
            "published": "2026-12-06",
            "url": "https://www.bilibili.com/video/BV1CDCgzcEHv/"
          },
          {
            "title": "OpenJutsu 多人视频换角",
            "desc": "基于 MiniMax H3，支持多人换角色和后处理。",
            "published": "2026-12-04",
            "url": "https://www.bilibili.com/video/BV1vZknzGELc/"
          },
          {
            "title": "MiniMax H3 长视频进阶 · 角色资产与声线锁定",
            "desc": "用角色库和场景库组织分镜，保持跨镜头的声音一致。",
            "published": "2026-10-19",
            "url": "https://www.bilibili.com/video/BV1s2nu6sEpD/"
          },
          {
            "title": "MiniMax H3 百科全书",
            "desc": "实测 MiniMax H3 的视频生成能力与 ComfyUI 用法。",
            "published": "2026-08-20",
            "url": "https://www.bilibili.com/video/BV19K8F6PEzN/"
          },
          {
            "title": "ComfyUI V9 整合包安装与使用",
            "desc": "介绍启动器、WebUI 工作台和不同版本的选择。",
            "published": "2026-08-03",
            "url": "https://www.bilibili.com/video/BV1TFM96HEQR/"
          }
        ],
        "en": [
          {
            "title": "ComfyUI Tela update",
            "desc": "Multiple audio references, live preview and VRAM budgets.",
            "published": "2026-12-09",
            "url": "https://www.youtube.com/watch?v=CyyQUMOqUro"
          },
          {
            "title": "Run MiniMax H3 in ComfyUI with Tela",
            "desc": "Test faster generation and try a workflow on 6 GB of VRAM.",
            "published": "2026-12-07",
            "url": "https://www.youtube.com/watch?v=NV93OD3LEsg"
          },
          {
            "title": "MiniMax H3 Image: A Guide to 4K Portraits",
            "desc": "Practical guidance for natural skin texture in 4K images.",
            "published": "2026-11-26",
            "url": "https://www.youtube.com/watch?v=61b_Es9ToqQ"
          },
          {
            "title": "Video Upscaling Showdown: RelayVSR",
            "desc": "Compare RelayVSR, RTX VSR, SeedVR2, and second-pass sampling.",
            "published": "2026-11-10",
            "url": "https://www.youtube.com/watch?v=jglJJOo88kc"
          },
          {
            "title": "MiniMax H3 part two · Character assets and consistent voices",
            "desc": "Reuse characters and scenes and keep voices consistent between shots.",
            "published": "2026-10-20",
            "url": "https://www.youtube.com/watch?v=xB5o3l-Arew"
          },
          {
            "title": "LTX 2.5 in Depth",
            "desc": "Explore the model's strengths and weaknesses and compare it with MiniMax H3.",
            "published": "2026-09-05",
            "url": "https://www.youtube.com/watch?v=f4cBpgGfWd0"
          },
          {
            "title": "MiniMax H3 Encyclopedia",
            "desc": "A hands-on guide to what MiniMax H3 can do for AI video production.",
            "published": "2026-08-22",
            "url": "https://www.youtube.com/watch?v=67XyWWkt0Bs"
          }
        ]
      },
      "title": {
        "zh": "视频教程",
        "en": "Video tutorials"
      },
      "caption": {
        "zh": "从实测工作流到成片。",
        "en": "From workflow tests to finished clips."
      },
      "short": {
        "zh": "实测与成片",
        "en": "Tests & results"
      },
      "jump": {
        "label": {
          "zh": "B 站频道",
          "en": "YouTube channel"
        },
        "url": {
          "zh": "https://space.bilibili.com/449342345/upload/video",
          "en": "https://www.youtube.com/@SweetValberry/videos"
        },
        "primary": false
      },
      "projects": [
        {
          "title": {
            "zh": "视频放大横评｜RelayVSR",
            "en": "Video upscaling · RelayVSR"
          },
          "desc": {
            "zh": "用真实片段对比视频放大方案，看看两倍放大后保住了哪些细节。",
            "en": "Compare upscaling approaches on real footage and inspect what survives at 2×."
          },
          "image": "relayvsr-2x.webp",
          "cover": {
            "zh": "https://www.bilibili.com/video/BV1sDWu6YEY3",
            "en": "https://www.youtube.com/watch?v=jglJJOo88kc"
          },
          "links": [
            {
              "label": {
                "zh": "B 站看完整教程",
                "en": "Watch on YouTube"
              },
              "url": {
                "zh": "https://www.bilibili.com/video/BV1sDWu6YEY3",
                "en": "https://www.youtube.com/watch?v=jglJJOo88kc"
              },
              "primary": false
            }
          ]
        },
        {
          "title": {
            "zh": "MiniMax H3 Image 百科",
            "en": "MiniMax H3 Image"
          },
          "desc": {
            "zh": "4K 人像、文字海报与多图参考",
            "en": "4K portraits, posters and multi-image references"
          },
          "image": "h3-rooftop.webp",
          "cover": {
            "zh": "https://www.bilibili.com/video/BV1xty6zHEtA",
            "en": "https://www.youtube.com/watch?v=61b_Es9ToqQ"
          },
          "links": [
            {
              "label": {
                "zh": "B 站看完整教程",
                "en": "Watch on YouTube"
              },
              "url": {
                "zh": "https://www.bilibili.com/video/BV1xty6zHEtA",
                "en": "https://www.youtube.com/watch?v=61b_Es9ToqQ"
              },
              "primary": false
            }
          ]
        }
      ]
    },
    {
      "id": "creative",
      "title": {
        "zh": "创作工具",
        "en": "Creative tools"
      },
      "caption": {
        "zh": "图片与视频的复刻、对比和导出。",
        "en": "Recreate, compare, and export images or video."
      },
      "short": {
        "zh": "复刻、对比与导出",
        "en": "Recreate & compare"
      },
      "gallery": true,
      "projects": [
        {
          "title": {
            "zh": "Follow This Image",
            "en": "Follow This Image"
          },
          "desc": {
            "zh": "我用左边的街头人像作参考，生成了右边这张新图。逆光和红色出租车都保留了下来，女孩把纸袋捧在了胸前。",
            "en": "I used the portrait on the left to generate the one on the right. The backlight and red taxi remain, but she now holds the bag close to her chest."
          },
          "status": {
            "zh": "自用中 · 暂未发布",
            "en": "Personal use · Unreleased"
          },
          "visual": "image-flow"
        },
        {
          "title": {
            "zh": "Follow This Video",
            "en": "Follow This Video"
          },
          "desc": {
            "zh": "我把原视频里的手势舞搬到了海边。同步播放两段视频，看看两位女孩抬手、眨眼的时机有多接近。",
            "en": "I recreated the hand dance on the beach. Play both clips together to compare when the dancers raise their hands and blink."
          },
          "status": {
            "zh": "自用中 · 暂未发布",
            "en": "Personal use · Unreleased"
          },
          "visual": "video-flow"
        },
        {
          "title": {
            "zh": "比一比",
            "en": "比一比 · Compare"
          },
          "desc": {
            "zh": "对比两张图片或两段视频，把结果导出成能用进教程的片段。",
            "en": "Compare two images or video clips and export the result for use in a tutorial."
          },
          "status": {
            "zh": "自用中 · 暂未发布",
            "en": "Personal use · Unreleased"
          },
          "visual": "compare"
        }
      ]
    },
    {
      "id": "comfyui",
      "title": {
        "zh": "ComfyUI 工具",
        "en": "ComfyUI tools"
      },
      "caption": {
        "zh": "启动器、整合包和插件。",
        "en": "Launcher, bundle, and custom nodes."
      },
      "short": {
        "zh": "启动、整合包、插件",
        "en": "Launcher, bundle & nodes"
      },
      "jump": {
        "label": {
          "zh": "全部 GitHub 仓库",
          "en": "All GitHub repositories"
        },
        "url": "https://github.com/MieMieeeee?tab=repositories",
        "primary": false
      },
      "feature": {
        "title": {
          "zh": "ComfyUI 启动器",
          "en": "ComfyUI Launcher"
        },
        "desc": {
          "zh": "在 Windows 上启动 ComfyUI，管理不同环境的插件和 Python 依赖，也可以让多个环境共用一套外置模型库。",
          "en": "Launch ComfyUI on Windows, manage custom nodes and Python packages per environment, and share an external model library across environments."
        },
        "status": {
          "zh": "开源",
          "en": "Open source"
        },
        "visual": "launcher",
        "links": [
          {
            "label": {
              "zh": "下载 Windows 启动器",
              "en": "Download for Windows"
            },
            "url": "https://github.com/MieMieeeee/ComfyUI-Mie-Package-Launcher/releases",
            "primary": true
          },
          {
            "label": {
              "zh": "查看 GitHub",
              "en": "View on GitHub"
            },
            "url": "https://github.com/MieMieeeee/ComfyUI-Mie-Package-Launcher",
            "primary": false
          }
        ]
      },
      "bundle": {
        "title": {
          "zh": "ComfyUI 整合包",
          "en": "ComfyUI bundle"
        },
        "desc": {
          "zh": "这是我平时在 Windows 上用的 ComfyUI 环境。我配好了 Python 依赖和常用插件，集成了自己开发的启动器，还按用途整理了工作流。",
          "en": "I packaged my everyday ComfyUI setup for Windows with Python, common custom nodes, my launcher and workflows organized by task."
        },
        "downloads": [
          {"label": {"zh": "夸克网盘", "en": "Quark Drive"}, "url": "https://pan.quark.cn/s/4b98f758d6d4", "primary": true},
          {"label": {"zh": "百度网盘", "en": "Baidu Netdisk"}, "url": "https://pan.baidu.com/s/1-shiphL-2RSt51RqyLBzGA?pwd=ukhx"}
        ],
        "setupVideo": {"zh": "https://www.bilibili.com/video/BV1TFM96HEQR/", "en": "https://www.youtube.com/watch?v=FapN4rPN0kA"},
        "modelList": "https://dcn8q5lcfe3s.feishu.cn/wiki/MadwwDudcidW3QkfLutc9ouxnte",
        "troubleshooting": "https://dcn8q5lcfe3s.feishu.cn/wiki/ELY2wwPgciIA56kS3eBciY4RnPd",
        "links": [
          {
            "label": {
              "zh": "去我的 ComfyUI 下载",
              "en": "Downloads and setup"
            },
            "url": "resources.html#downloads",
            "primary": true
          }
        ]
      },
      "workflowTools": [
        ["Comfyui-Workbench-Mie", {
          "zh": "用网页表单选择图像、视频或音频工作流，上传素材并查看结果。",
          "en": "Use web forms to run image, video and audio workflows and view their outputs."
        }],
        ["run_comfyui_workflow", {
          "zh": "用 Python 加载 API 格式的工作流，批量修改提示词、种子和尺寸。",
          "en": "Run workflows exported in API format from Python and adjust prompts, seeds and image sizes."
        }]
      ],
      "plugins": [
        [
          "ComfyUI-Mie-Tela",
          {
            "zh": "在 ComfyUI 里用 Tela 跑 MiniMax H3，支持多音频参考、实时预览和显存预算设置。",
            "en": "Run MiniMax H3 via Tela with multiple audio references, live previews and VRAM controls."
          }
        ],
        [
          "ComfyUI-Mie-H3-Engine",
          {
            "zh": "基于 Context Loop 的分支，负责长视频续接、音频连续性和多镜头合成。",
            "en": "A Context Loop fork for long videos, audio continuity and multi-shot assembly."
          }
        ],
        [
          "ComfyUI-MieNodes",
          {
            "zh": "处理循环和批量任务，也能为 MiniMax H3 生成分镜与循环计划。",
            "en": "Run loops and batches, or prepare shot lists and loop plans for MiniMax H3."
          }
        ],
        [
          "ComfyUI-Mie-Craft",
          {
            "zh": "用角色库、场景库和剧本组织分镜计划，检查连续性和对白节奏。",
            "en": "Build shot plans from characters, scenes and scripts, then check continuity and dialogue pacing."
          }
        ],
        [
          "ComfyUI-Mie-Prompt",
          {
            "zh": "集中管理 H3 与分镜提示词模板，也能加载外部提示词。",
            "en": "Manage H3 and storyboard templates and load prompts from external files."
          }
        ],
        [
          "ComfyUI-Mie-LLM",
          {
            "zh": "连接不同的大语言模型服务，为工作流设置共享调用预算。",
            "en": "Connect different language model providers and share a request budget across a workflow."
          }
        ],
        [
          "ComfyUI-CaptionThis",
          {
            "zh": "给单张图片或整个文件夹生成描述，整理 LoRA 训练集。",
            "en": "Caption one image or a whole folder to prepare a LoRA training set."
          }
        ],
        [
          "ComfyUI-MinioConnector",
          {
            "zh": "在工作流里连接 MinIO，上传或下载文件和文件夹。",
            "en": "Transfer files and folders between a ComfyUI workflow and MinIO."
          }
        ],
        [
          "ComfyUI-GithubProxyMonkeyPatch",
          {
            "zh": "为 ComfyUI Manager 访问 GitHub 和原始文件配置代理。",
            "en": "Configure a proxy for GitHub and raw file access in ComfyUI Manager."
          }
        ]
      ]
    },
    {
      "id": "skills",
      "title": {
        "zh": "Agent Skills",
        "en": "Agent Skills"
      },
      "caption": {
        "zh": "可以交给 AI Agent 的任务。",
        "en": "Give an agent a repeatable task."
      },
      "short": {
        "zh": "交给 Agent 的任务",
        "en": "Tasks for AI agents"
      },
      "projects": [
        {
          "title": {
            "zh": "ComfyUI Agent Skill",
            "en": "ComfyUI Agent Skill"
          },
          "desc": {
            "zh": "用自然语言交代需求，让 Agent 调用本地 ComfyUI 运行工作流并返回结果。",
            "en": "Describe what you want, then let the agent run a workflow in local ComfyUI and return the result."
          },
          "status": {
            "zh": "开源 Skill",
            "en": "Open-source skill"
          },
          "image": "agent-poster.webp",
          "cover": "https://www.youtube.com/watch?v=pc_e7jhFKWI",
          "layout": "horizontal",
          "links": [
            {
              "label": {
                "zh": "在 YouTube 观看",
                "en": "Watch on YouTube"
              },
              "url": "https://www.youtube.com/watch?v=pc_e7jhFKWI",
              "primary": false
            },
            {
              "label": {
                "zh": "PyPI 安装说明",
                "en": "Install via PyPI"
              },
              "url": "https://pypi.org/project/comfyui-agent-skill-mie/",
              "primary": false
            },
            {
              "label": {
                "zh": "GitHub 使用指南",
                "en": "GitHub guide"
              },
              "url": "https://github.com/MieMieeeee/comfyui-agent-skill",
              "primary": true
            }
          ],
          "demo": "agent-skill.mp4"
        }
      ]
    },
    {
      "id": "templates",
      "title": {
        "zh": "视频模板",
        "en": "Video templates"
      },
      "caption": {
        "zh": "按用途整理可反复使用的镜头。",
        "en": "Reusable shots organized by purpose."
      },
      "short": {
        "zh": "持续更新的镜头库",
        "en": "Reusable shots"
      },
      "projects": [
        {
          "title": {
            "zh": "视频模板库",
            "en": "Video template library"
          },
          "desc": {
            "zh": "我把教程里常用的片头转场、数据评测和对比镜头收进了这个本地模板库。剪片时，按用途筛选，再播放示例挑选合适的镜头。",
            "en": "I keep reusable intros, benchmarks and comparison shots in a local library. When editing a tutorial, I filter by purpose and preview the clips before choosing a shot."
          },
          "status": {
            "zh": "自用中 · 暂未发布",
            "en": "Personal use · Unreleased"
          },
          "image": "template-library.webp",
          "layout": "horizontal"
        }
      ]
    },
    {
      "id": "apps",
      "title": {
        "zh": "独立 App",
        "en": "Independent apps"
      },
      "caption": {
        "zh": "我做的一些小应用。",
        "en": "Small apps I build independently."
      },
      "short": {
        "zh": "上架产品与测试项目",
        "en": "Released & in testing"
      },
      "projects": [
        {
          "id": "miaoke",
          "title": {"zh": "喵刻", "en": "PurrTime"},
          "icon": "miaoke-icon.jpg",
          "screens": [
            {"zh": "miaoke-bird.jpg", "en": "miaoke-bird-en.jpg"},
            {"zh": "miaoke-focus.jpg", "en": "miaoke-focus-en.jpg", "lightPreview": true}
          ],
          "purpose": {"zh": "专注时钟", "en": "Focus timer"},
          "headline": {"zh": "你专注，小猫打盹。", "en": "You focus. Your cat naps."},
          "summary": {
            "zh": "从七只字符小动物里挑个伴，定好专注时间。听着雨声读书、写作，时间到了就一起休息。",
            "en": "Choose one of seven text-art companions, set a timer and settle in with the sound of rain. When time’s up, take a break together."
          },
          "links": [{"url": "https://apps.apple.com/cn/app/id6846309302", "primary": true}]
        },
        {
          "id": "app",
          "title": {
            "zh": "叫我起床",
            "en": "叫我起床 · Wake Me Up"
          },
          "desc": {
            "zh": "选好角色和台词，设置起床时间，闹钟响起时就能听到角色的声音。也可以设置重复提醒和倒计时。",
            "en": "Choose a character, a voice line and a wake-up time. The app plays your chosen line when the alarm rings. It also supports recurring alarms and countdowns."
          },
          "status": {
            "zh": "iOS · 已上架 App Store",
            "en": "iOS · Available on the App Store"
          },
          "image": "wake-character.webp",
          "icon": "wake-icon.webp",
          "screens": ["wake-alarms.jpg"],
          "purpose": {"zh": "语音闹钟", "en": "Voice alarm"},
          "headline": {"zh": "明早想听谁叫你起床？", "en": "Wake up to a favorite voice."},
          "summary": {
            "zh": "先试听角色的声音，挑一句喜欢的台词，再定好闹钟。工作日要早起，周末就让她晚点叫你。",
            "en": "Listen to the voices, pick a line and set your alarm. Choose which days it repeats so you can sleep in on weekends."
          },
          "layout": "horizontal",
          "lifetimeOffer": {
            "url": "https://apps.apple.com/redeem?ctx=offercodes&id=6824212892&code=MIEMIEMIE",
            "terms": {
              "zh": "兑换码无截止日期。App 目前仅在中国大陆 App Store 上架，兑换名额以 App Store 为准。",
              "en": "This code has no expiration date. The app is currently available only on the China mainland App Store. The App Store confirms availability."
            }
          },
          "links": [
            {
              "label": {
                "zh": "App Store",
                "en": "App Store (China)"
              },
              "url": "https://apps.apple.com/cn/app/id6824212892",
              "primary": true
            },
            {
              "label": {
                "zh": "产品官网",
                "en": "Product website"
              },
              "url": "https://sheepmiemie.top/",
              "primary": false
            },
            {
              "label": {
                "zh": "使用帮助",
                "en": "App support (Chinese)"
              },
              "url": "https://sheepmiemie.top/support.html"
            }
          ]
        }
      ]
    }
  ],
  "scailRecipe": {
    "id": "scail-2",
    "title": {
      "zh": "SCAIL-2 动作迁移复刻",
      "en": "Recreating SCAIL-2 motion transfer"
    },
    "desc": {
      "zh": "同一段驱动视频，换三张参考图，动作就迁给了猫、真人和动漫角色。三条成片各有一篇独立的复刻页，模型、插件、工作流和提示词都写清楚了。",
      "en": "One driving clip and three reference images put the same choreography on a cat, a live-action girl and an anime character. Each result has its own standalone recipe with every model, plugin, workflow file and prompt spelled out."
    },
    "status": {
      "zh": "SCAIL-2 · 动作迁移",
      "en": "SCAIL-2 · Motion transfer"
    },
    "duration": "9.37 s",
    "settings": "Seed 77 · Steps 6 · CFG 1 · Replace Mode = false",
    "spec": {
      "zh": "512×896 · 30fps · 281 帧",
      "en": "512×896 · 30fps · 281 frames"
    },
    "hub": {
      "action": {
        "zh": "复刻这条",
        "en": "Recreate this one"
      }
    },
    "drives": {
      "bundle": {
        "label": {
          "zh": "ComfyUI 整合包",
          "en": "ComfyUI bundle"
        },
        "quark": "https://pan.quark.cn/s/4b98f758d6d4",
        "baidu": "https://pan.baidu.com/s/1-shiphL-2RSt51RqyLBzGA?pwd=ukhx"
      },
      "models": {
        "label": {
          "zh": "模型库",
          "en": "Model library"
        },
        "quark": "https://pan.quark.cn/s/3be6eb0d7f65",
        "shareRoot": "【B站：黎黎原上咩】模型库/"
      },
      "workflows": {
        "label": {
          "zh": "工作流集",
          "en": "Workflow collection"
        },
        "quark": "https://pan.quark.cn/s/59bafd8bf39d",
        "gdrive": "https://drive.google.com/drive/folders/1TSMEgnqKDSbK4-tTjymQpPaQeQ_6N3iw?usp=sharing",
        "shareRoot": "【B站：黎黎原上咩】工作流集/"
      },
      "assets": {
        "label": {
          "zh": "Input 素材库",
          "en": "Input-assets library"
        },
        "quark": "https://pan.quark.cn/s/2190342dc841",
        "gdrive": "https://drive.google.com/drive/folders/1lE5E-j3GsK6WYuMmOn5fCrf1g5lYv-nu?usp=sharing"
      }
    },
    "drive": {
      "video": "recipe/scail-drive.mp4",
      "poster": "recipe/scail-drive.webp",
      "name": "scail-2_00074-audio.mp4",
      "videoMask": "the main person in the center"
    },
    "clips": [
      {
        "id": "cat",
        "pageId": "scail-cat",
        "showInWorks": false,
        "title": {
          "zh": "猫",
          "en": "Cat"
        },
        "subject": {
          "zh": "动物",
          "en": "Animal"
        },
        "pageTitle": {
          "zh": "猫 · SCAIL-2 动作迁移复刻",
          "en": "Cat · Recreating SCAIL-2 motion transfer"
        },
        "desc": {
          "zh": "参考图是一张站着的猫。配上舞蹈驱动视频，动作就迁到了猫身上。这条成片的完整复刻步骤都在这一页。",
          "en": "The reference is a standing cat. With a dance clip driving it, the choreography lands on the cat. This page is the complete recipe for that result."
        },
        "video": "recipe/scail-cat.mp4",
        "poster": "recipe/scail-cat.webp",
        "reference": "recipe/ref-cat.webp",
        "download": "recipe/orig/cat-stand.png",
        "referenceName": "cat-stand.png",
        "prompt": "the cat is dancing",
        "mask": "the main person in the center",
        "siblingNote": {
          "zh": "参考图换成一只站着的猫",
          "en": "With a standing cat as the reference"
        },
        "workTitle": {
          "zh": "猫咪跳舞",
          "en": "Dancing cat"
        },
        "workflow": "recipe/scail-cat.json",
        "shots": {
          "inputs": "recipe/guide/cat-map.webp",
          "workflow": "recipe/guide/cat-overview.webp"
        },
        "preview": "recipe/scail-cat-preview.mp4"
      },
      {
        "id": "girl",
        "pageId": "scail-girl",
        "showInWorks": true,
        "title": {
          "zh": "真人女孩",
          "en": "Live-action girl"
        },
        "subject": {
          "zh": "真人",
          "en": "Live action"
        },
        "pageTitle": {
          "zh": "真人女孩 · SCAIL-2 动作迁移复刻",
          "en": "Live-action girl · Recreating SCAIL-2 motion transfer"
        },
        "desc": {
          "zh": "参考图是一张白裙女孩的照片。配上舞蹈驱动视频，动作就迁到了她身上。这条成片的完整复刻步骤都在这一页。",
          "en": "The reference is a photo of a girl in a white dress. With a dance clip driving it, the choreography lands on her. This page is the complete recipe for that result."
        },
        "video": "recipe/scail-girl.mp4",
        "poster": "recipe/scail-girl.webp",
        "reference": "recipe/ref-girl.webp",
        "download": "recipe/orig/z-image-720x1280-20260419_104719_908435.png",
        "referenceName": "z-image-720x1280-20260419_104719_908435.png",
        "prompt": "the women is dancing",
        "mask": "the main person in the center",
        "siblingNote": {
          "zh": "参考图换成白裙女孩",
          "en": "With a girl in a white dress as the reference"
        },
        "workTitle": {
          "zh": "白裙女孩跳舞",
          "en": "Dancer in White"
        },
        "workflow": "recipe/scail-girl.json",
        "shots": {
          "inputs": "recipe/guide/girl-map.webp",
          "workflow": "recipe/guide/girl-overview.webp"
        },
        "preview": "recipe/scail-girl-portrait.mp4"
      },
      {
        "id": "anime",
        "pageId": "scail-anime",
        "showInWorks": false,
        "title": {
          "zh": "动漫女孩",
          "en": "Anime girl"
        },
        "subject": {
          "zh": "动漫角色",
          "en": "Anime"
        },
        "pageTitle": {
          "zh": "动漫女孩 · SCAIL-2 动作迁移复刻",
          "en": "Anime girl · Recreating SCAIL-2 motion transfer"
        },
        "desc": {
          "zh": "参考图是一张动漫女孩。配上舞蹈驱动视频，动作就迁到了她身上。这条成片的完整复刻步骤都在这一页。",
          "en": "The reference is an anime girl. With a dance clip driving it, the choreography lands on her. This page is the complete recipe for that result."
        },
        "video": "recipe/scail-anime.mp4",
        "poster": "recipe/scail-anime.webp",
        "reference": "recipe/ref-anime.webp",
        "download": "recipe/orig/Ernie-Image-Turbo_00030_.png",
        "referenceName": "Ernie-Image-Turbo_00030_.png",
        "prompt": "the women is dancing",
        "mask": "the main person in the center",
        "siblingNote": {
          "zh": "参考图换成动漫女孩",
          "en": "With an anime girl as the reference"
        },
        "workTitle": {
          "zh": "动漫女孩跳舞",
          "en": "Anime dancer"
        },
        "workflow": "recipe/scail-anime.json",
        "shots": {
          "inputs": "recipe/guide/anime-map.webp",
          "workflow": "recipe/guide/anime-overview.webp"
        },
        "preview": "recipe/scail-anime-preview.mp4"
      }
    ],
    "hero": {
      "result": {
        "zh": "成片",
        "en": "Result"
      },
      "reference": {
        "zh": "参考图",
        "en": "Reference"
      },
      "driving": {
        "zh": "驱动视频",
        "en": "Motion"
      },
      "hint": {
        "zh": "成片的样子来自参考图，动作来自驱动视频。",
        "en": "The look comes from the reference image; the motion comes from the driving video."
      }
    },
    "workflow": {
      "role": {
        "zh": "循环工作流",
        "en": "Loop workflow"
      },
      "name": "wan21_scail-2_loop.json",
      "sharePath": "B站视频：SCAIL-2/",
      "note": {
        "zh": "下载后拖进 ComfyUI 画布就能用。",
        "en": "Drag the downloaded file onto the ComfyUI canvas."
      }
    },
    "models": [
      {
        "role": {
          "zh": "主模型 · INT8",
          "en": "Main model · INT8"
        },
        "id": "main",
        "name": "wan2.1_14B_SCAIL_2_int8_convrot.safetensors",
        "sharePath": "models/diffusion_models/SCAIL-2/",
        "path": "models/diffusion_models",
        "size": {
          "zh": "15.5G",
          "en": "16.7 GB"
        },
        "source": "Comfy-Org/SCAIL-2",
        "url": "https://huggingface.co/Comfy-Org/SCAIL-2/resolve/main/diffusion_models/wan2.1_14B_SCAIL_2_int8_convrot.safetensors",
        "folderId": "198b9de79a9a4ba3a4ebf8c9813c967f",
        "bytes": 16654506256
      },
      {
        "role": {
          "zh": "质量 LoRA",
          "en": "Quality LoRA"
        },
        "name": "wan2.1_SCAIL_2_DPO_lora_bf16.safetensors",
        "sharePath": "models/loras/SCAIL-2/",
        "path": "models/loras",
        "size": {
          "zh": "1.1G",
          "en": "1.23 GB"
        },
        "source": "Comfy-Org/SCAIL-2",
        "url": "https://huggingface.co/Comfy-Org/SCAIL-2/resolve/main/loras/wan2.1_SCAIL_2_DPO_lora_bf16.safetensors",
        "folderId": "838a1964807449babb30cd209e11e032",
        "bytes": 1226936552
      },
      {
        "role": {
          "zh": "加速 LoRA",
          "en": "Speed LoRA"
        },
        "name": "lightx2v_I2V_14B_480p_cfg_step_distill_rank64_bf16.safetensors",
        "sharePath": "models/loras/Wan2.1/",
        "path": "models/loras",
        "size": {
          "zh": "703.8M",
          "en": "738 MB"
        },
        "source": "Kijai/WanVideo_comfy",
        "url": "https://huggingface.co/Kijai/WanVideo_comfy/resolve/main/Lightx2v/lightx2v_I2V_14B_480p_cfg_step_distill_rank64_bf16.safetensors",
        "folderId": "6a1552cc9bb1413f9f8f67594a55dd8f",
        "bytes": 738005744
      },
      {
        "role": {
          "zh": "文本编码器",
          "en": "Text encoder"
        },
        "name": "umt5_xxl_fp8_e4m3fn_scaled.safetensors",
        "sharePath": "models/text_encoders/",
        "path": "models/text_encoders",
        "size": {
          "zh": "6.3G",
          "en": "6.74 GB"
        },
        "source": "Comfy-Org/Wan_2.1_ComfyUI_repackaged",
        "url": "https://huggingface.co/Comfy-Org/Wan_2.1_ComfyUI_repackaged/resolve/main/split_files/text_encoders/umt5_xxl_fp8_e4m3fn_scaled.safetensors",
        "folderId": "ed32cbf2cefc4981ad4fee74e9c51989",
        "bytes": 6735906897
      },
      {
        "role": {
          "zh": "视觉编码器",
          "en": "Vision encoder"
        },
        "name": "clip_vision_h.safetensors",
        "sharePath": "models/clip_vision/",
        "path": "models/clip_vision",
        "size": {
          "zh": "1.2G",
          "en": "1.26 GB"
        },
        "source": "Comfy-Org/Wan_2.1_ComfyUI_repackaged",
        "url": "https://huggingface.co/Comfy-Org/Wan_2.1_ComfyUI_repackaged/resolve/main/split_files/clip_vision/clip_vision_h.safetensors",
        "folderId": "81b699b00308426c9d96ef3ebbef26dc",
        "bytes": 1264219396
      },
      {
        "role": {
          "zh": "VAE",
          "en": "VAE"
        },
        "name": "wan_2.1_vae.safetensors",
        "sharePath": "models/vae/Wan_2.1/",
        "path": "models/vae",
        "size": {
          "zh": "242.1M",
          "en": "254 MB"
        },
        "source": "Comfy-Org/Wan_2.1_ComfyUI_repackaged",
        "url": "https://huggingface.co/Comfy-Org/Wan_2.1_ComfyUI_repackaged/resolve/main/split_files/vae/wan_2.1_vae.safetensors",
        "folderId": "207bf67c68a841e4a6f66a48798d9bb1",
        "bytes": 253815318
      },
      {
        "role": {
          "zh": "分割模型",
          "en": "Segmentation model"
        },
        "name": "sam3.1_multiplex_fp16.safetensors",
        "sharePath": "models/checkpoints/",
        "path": "models/checkpoints",
        "size": {
          "zh": "1.6G",
          "en": "1.75 GB"
        },
        "source": "Comfy-Org/sam3.1",
        "url": "https://huggingface.co/Comfy-Org/sam3.1/resolve/main/checkpoints/sam3.1_multiplex_fp16.safetensors",
        "folderId": "4632869dc9f84205b89f67dfe64e5d86",
        "bytes": 1745546848
      }
    ],
    "plugins": [
      {
        "name": "ComfyUI-MieNodes",
        "url": "https://github.com/MieMieeeee/ComfyUI-MieNodes",
        "need": {
          "zh": "循环节点（MieLoop 系列）、缓存与文本节点",
          "en": "Loop nodes (MieLoop), caching and text nodes"
        }
      },
      {
        "name": "ComfyUI-KJNodes",
        "url": "https://github.com/kijai/ComfyUI-KJNodes",
        "need": {
          "zh": "图像缩放与批量取帧",
          "en": "Image resize and batch frame extraction"
        }
      },
      {
        "name": "ComfyUI-VideoHelperSuite",
        "url": "https://github.com/Kosinkadink/ComfyUI-VideoHelperSuite",
        "need": {
          "zh": "视频读写与帧数信息",
          "en": "Video loading, saving and frame info"
        }
      }
    ],
    "environment": [
      {
        "title": {
          "zh": "已有 ComfyUI",
          "en": "I have ComfyUI"
        },
        "id": "existing",
        "direct": true
      },
      {
        "title": {
          "zh": "在自己的电脑上安装",
          "en": "Install on my computer"
        },
        "guides": [
          {
            "title": {
              "zh": "怎么查看电脑配置？",
              "en": "Check your hardware"
            },
            "body": {
              "zh": "Windows 按 Ctrl + Shift + Esc 打开任务管理器，进入「性能」。点 GPU 查看显卡型号和专用 GPU 内存，再点「内存」查看系统内存总量。",
              "en": "On Windows, press Ctrl + Shift + Esc and open Performance. Select GPU to check the model and dedicated GPU memory, then Memory for system RAM."
            }
          }
        ],
        "id": "base",
        "summary": {
          "zh": "建议配置：NVIDIA 显卡，显存 12\u00a0GB 以上，系统内存 32\u00a0GB 以上。",
          "en": "Recommended: NVIDIA GPU with at least 12 GB of VRAM and at least 32 GB of system RAM."
        },
        "bundle": {
          "url": "https://pan.quark.cn/s/4b98f758d6d4#/list/share/0810bad523ed4ab789b737ff6313b0c6",
          "versions": [
            {
              "gpu": {
                "zh": "GTX 16、RTX 20 系、30 系、40 系及 50 系",
                "en": "GTX 16 or RTX 20, 30, 40 and 50 series"
              },
              "version": "CU130"
            },
            {
              "gpu": {
                "zh": "更早的显卡",
                "en": "Older GPUs"
              },
              "version": "CU126"
            }
          ],
          "note": {
            "zh": "整合包已含本工作流使用的插件，模型需另行下载。",
            "en": "The bundle includes the plugins for this workflow. Download the models separately."
          },
          "demo": {
            "label": {
              "zh": "看安装演示",
              "en": "Watch setup"
            },
            "url": {
              "zh": "https://www.bilibili.com/video/BV1TFM96HEQR/",
              "en": "https://www.youtube.com/watch?v=FapN4rPN0kA"
            }
          },
          "executable": "ComfyUI启动器.exe"
        }
      },
      {
        "title": {
          "zh": "用云端运行",
          "en": "Run in the cloud"
        },
        "text": {
          "zh": "使用青椒云「黎黎原上咩ComfyUI定制」镜像。",
          "en": "Use the 黎黎原上咩ComfyUI定制 image on Qingjiao Cloud."
        },
        "actions": [
          {
            "label": {
              "zh": "前往青椒云",
              "en": "Qingjiao Cloud"
            },
            "url": "https://account.qingjiaocloud.com/signin?inviteCode=LOGA5PQW"
          },
          {
            "target": "run-start",
            "label": {
              "zh": "查看运行步骤 ↓",
              "en": "Jump to Run ↓"
            }
          }
        ],
        "id": "cloud",
        "shot": "mirror",
        "caption": { "zh": "青椒云镜像示例", "en": "Qingjiao Cloud image" },
        "summary": {
          "zh": "已含工作流、素材、模型和插件，可直接运行。",
          "en": "Workflows, inputs, models and plugins are ready to run."
        }
      }
    ],
    "shotCrops": {
      "mirror": [0, 0, 100, 70]
    },
    "steps": [
      {
        "title": {
          "zh": "拖入工作流",
          "en": "Open the workflow"
        },
        "body": {
          "zh": "将下载的 JSON 拖入 ComfyUI 画布。素材、提示词和参数都已配好，第一次不用改节点。",
          "en": "Drag the JSON onto the ComfyUI canvas. Inputs, prompts and settings are preset. Leave the nodes unchanged on your first run."
        },
        "kind": "preset",
        "warnings": {
          "title": {
            "zh": "出现红框或右上角警告怎么办？",
            "en": "Red outlines or a warning in the top corner?"
          },
          "intro": {
            "zh": "点警告里的「查看详情」（View details），按提示处理。红框也可能表示缺素材或模型。",
            "en": "Click View details and check the issue type. Red outlines can also indicate missing inputs or models."
          },
          "shot": "issues",
          "caption": {
            "zh": "报红节点与右上角警告",
            "en": "Red nodes on the left, View details at the top right"
          },
          "items": [
            {
              "code": "Missing Inputs",
              "target": "downloads",
              "label": {
                "zh": "检查素材",
                "en": "Check inputs"
              },
              "body": {
                "zh": "把参考图和驱动视频放到 ComfyUI\\input，保留原文件名，去掉重复下载产生的 (1)。",
                "en": "Place both inputs in ComfyUI\\input with the original names. Remove any (1) suffix."
              },
              "title": {
                "zh": "缺少素材",
                "en": "Missing Inputs"
              }
            },
            {
              "code": "Missing Models",
              "target": "models",
              "label": {
                "zh": "核对模型",
                "en": "Check models"
              },
              "body": {
                "zh": "先在报红的加载节点里重新选择已有模型。列表里没有，再核对模型目录和文件名。",
                "en": "Reselect the model in the red loader node first. If it is missing from the list, check its folder and filename."
              },
              "title": {
                "zh": "缺少模型",
                "en": "Missing Models"
              }
            },
            {
              "code": "Missing Nodes",
              "target": "plugins",
              "label": {
                "zh": "安装插件",
                "en": "Install plugins"
              },
              "body": {
                "zh": "MieLoop → MieNodes，VHS → VideoHelperSuite，ImageResizeKJv2、GetImageRangeFromBatch、INTConstant → KJNodes。补装后重启并刷新画布。",
                "en": "MieLoop → MieNodes, VHS → VideoHelperSuite, ImageResizeKJv2, GetImageRangeFromBatch or INTConstant → KJNodes. Restart and refresh after installation."
              },
              "title": {
                "zh": "缺少插件",
                "en": "Missing Nodes"
              }
            }
          ]
        },
        "shot": "workflow",
        "caption": {
          "zh": "工作流全貌",
          "en": "Full workflow"
        }
      },
      {
        "title": {
          "zh": "点击运行",
          "en": "Click Run"
        },
        "body": {
          "zh": "点击右上角「运行」，首次加载模型需要一些时间。\n这是循环工作流，视频会分段生成。进度条多次从头开始属于正常现象，无需重复点击。",
          "en": "Click Run at the top right. The models may take a while to load the first time.\nThis workflow loops to generate the video in segments. The progress bar resets for each segment. You only need to click Run once."
        },
        "anchor": "run-start",
        "kind": "settings",
        "shot": "run",
        "caption": {
          "zh": "右上角运行，右侧预览输出",
          "en": "Run at the top right, preview on the right"
        }
      },
      {
        "kind": "output",
        "title": {
          "zh": "找到成片",
          "en": "Find the finished clip"
        },
        "body": {
          "zh": "成片保存在 SCAIL-2 子文件夹中，选择文件名带 audio 的 MP4。",
          "en": "In the SCAIL-2 subfolder, choose the MP4 with audio in its name."
        }
      }
    ],
    "prompts": {
      "positive": {
        "zh": "正向提示词（text 节点）· 写动作",
        "en": "Positive prompt (text node) · the action"
      },
      "imageSubject": {
        "zh": "参考图里的主体（Image Mask / 图片蒙版）",
        "en": "Subject in the reference image (Image Mask)"
      },
      "videoSubject": {
        "zh": "驱动视频里的主体（Video Mask / 视频蒙版）",
        "en": "Subject in the driving video (Video Mask)"
      }
    },
    "nodeAreas": {
      "30":  [3.8, 49.7, 14, 27.3],
      "469": [18.9, 6.8, 11.5, 19.4],
      "543": [42.5, 7.1, 12.2, 19.4],
      "509": [33.7, 86.3, 9.2, 7],
      "510": [44.7, 86.3, 9.2, 7],
      "545": [60.2, 86.3, 18.9, 10],
      "342": [3, 7.1, 11.8, 8.4],
      "343": [3, 28.5, 11.8, 8.4]
    },
    "tweaks": [
      {
        "name": {
          "zh": "换成自己的角色",
          "en": "Character"
        },
        "shot": "inputs",
        "focusNodes": [
          [
            30
          ],
          [
            510
          ],
          [
            545
          ]
        ],
        "actions": [
          {
            "task": {
              "zh": "在 `Load Image` 节点里上传全身清晰、四周留白的角色图。",
              "en": "Upload a clear full-body image in `Load Image`. Leave space around the character."
            }
          },
          {
            "task": {
              "zh": "在 `Image Mask` 节点里描述角色，例如 the dog in the center。",
              "en": "Describe the character in `Image Mask`, e.g. the dog in the center."
            }
          },
          {
            "task": {
              "zh": "在 `text` 节点里写角色和动作，例如 the dog is dancing。",
              "en": "Describe the action in `text`, e.g. the dog is dancing."
            }
          }
        ]
      },
      {
        "name": {
          "zh": "换一段舞蹈",
          "en": "Motion"
        },
        "shot": "inputs",
        "focusNodes": [
          [
            469,
            543
          ],
          [
            509
          ],
          [
            545
          ]
        ],
        "actions": [
          {
            "task": {
              "zh": "在两个 `Load Video` 节点里选择同一段视频。",
              "en": "Select the same clip in both `Load Video` nodes."
            }
          },
          {
            "task": {
              "zh": "在 `Video Mask` 节点里指明舞者，例如 the woman on the left。",
              "en": "Identify the dancer in `Video Mask`, e.g. the woman on the left."
            }
          },
          {
            "task": {
              "zh": "在 `text` 节点里写角色和动作。",
              "en": "Describe the character and action in `text`."
            }
          }
        ]
      },
      {
        "name": {
          "zh": "修改视频尺寸和时长",
          "en": "Change dimensions and duration"
        },
        "shot": "inputs",
        "focusNodes": [
          [
            342,
            343
          ],
          [
            469,
            543
          ]
        ],
        "anchor": "video-size",
        "actions": [
          {
            "task": {
              "zh": "在 `Int (Width)` 和 `Int (Height)` 节点里修改宽高。竖屏用 512 × 896，横屏可试 896 × 512。数值向下取整到 32 的倍数，记得检查裁剪。",
              "en": "Set the dimensions in `Int (Width)` and `Int (Height)`. Try 512 × 896 for portrait or 896 × 512 for landscape. Check the crop after rounding down to multiples of 32."
            }
          },
          {
            "task": {
              "zh": "将驱动视频剪到需要的长度，在两个 `Load Video` 节点里替换。分段拼接时，结尾可能因帧数对齐而略有变化。",
              "en": "Trim the clip and replace it in both `Load Video` nodes. Joining segments can change the last few frames."
            }
          }
        ]
      }
    ],
    "faq": [
      {
        "title": {
          "zh": "为什么一运行，右上角就显示重连？",
          "en": "Why does “Reconnecting” appear as soon as I click Run?"
        },
        "body": {
          "zh": "运行时显示「重连中」，可能是显存不足导致 ComfyUI 中断。如果日志中出现 CUDA out of memory（OOM），可以尝试以下方法。",
          "en": "Reconnecting can mean ComfyUI stopped because it ran out of GPU memory. If the log shows CUDA out of memory (OOM), try these steps."
        },
        "shot": "reconnect",
        "caption": {
          "zh": "右上角的重连提示",
          "en": "Reconnecting notification"
        },
        "solutions": [
          {
            "label": {
              "zh": "关闭其他占用显存的程序。",
              "en": "Close other applications using GPU memory."
            }
          },
          ...scailMemoryTips
        ]
      },
      {
        "title": {
          "zh": "为什么这么慢？",
          "en": "Why is generation so slow?"
        },
        "body": {
          "zh": "如果进度条还在走，但生成特别慢，可能是显存占满了。数据在显存和系统内存之间频繁传输，会拖慢生成速度。",
          "en": "If the progress bar is moving but generation is unusually slow, your GPU memory may be full. Frequently moving data between GPU memory and system RAM slows generation down."
        },
        "solutions": scailMemoryTips
      },
      {
        "title": {
          "zh": "角色没动，或跟错了人？",
          "en": "Wrong dancer or little motion?"
        },
        "body": {
          "zh": "检查 Replace Mode 是否关闭，再看两张蒙版预览。Image Mask 要选中参考图里的角色，Video Mask 要跟住视频里的舞者。遮挡太多时，先换一段单人全身舞试试。",
          "en": "Turn Replace Mode off and inspect both masks. Image Mask should select your character and Video Mask should track the dancer. Try one unobstructed full-body dancer."
        }
      },
      {
        "title": {
          "zh": "动作对不上或成片没声音？",
          "en": "Out of sync or no sound?"
        },
        "body": {
          "zh": "确认两个 Load Video 选择了同一个文件，保留原工作流的分段参数。检查源视频是否有音轨，并打开文件名带 audio 的输出。",
          "en": "Choose the same file in both Load Video nodes and keep the saved segment settings. Check the source audio and open the output marked audio."
        }
      }
    ],
    "tutorial": {
      "chapters": {
        "models": {
          "zh": "02:22",
          "en": "02:26"
        },
        "setup": {
          "zh": "04:35",
          "en": "04:49"
        },
        "motion": {
          "zh": "07:44",
          "en": "08:05"
        },
        "loop": {
          "zh": "25:09",
          "en": "26:21"
        }
      },
      "title": {
        "zh": "跟着视频练习",
        "en": "Watch the walkthrough"
      },
      "heading": {
        "zh": "SCAIL-2：动作迁移与角色替换的开源天花板，能转绘分钟级的跳舞、打戏和剧情名场面",
        "en": "SCAIL-2: motion transfer & character replacement — built for minute-long video re-rendering"
      },
      "cover": {
        "zh": "tutorials/BV1eGM36VEKd.jpg",
        "en": "tutorials/Ir4pcDIuXWQ.jpg"
      },
      "url": {
        "zh": "https://www.bilibili.com/video/BV1eGM36VEKd/",
        "en": "https://www.youtube.com/watch?v=Ir4pcDIuXWQ"
      },
      "chapterLabels": {
        "models": {
          "zh": "看下载演示",
          "en": "Downloads"
        },
        "setup": {
          "zh": "环境准备",
          "en": "Setup"
        },
        "loop": {
          "zh": "看运行演示",
          "en": "Watch run"
        },
        "motion": {
          "zh": "看操作演示",
          "en": "Demo"
        }
      }
    },
    "intro": recipeIntro("SCAIL-2", "让图片中的角色跟着参考视频跳舞",
      "make the character in your image dance along to a reference video"),
    "output": "ComfyUI\\output",
    "shots": {
      "run": "recipe/guide/scail-run.png",
      "mirror": "recipe/guide/mirror.png",
      "manager": "recipe/guide/manager.webp",
      "launcher": "recipe/guide/launcher.webp",
      "missing": "recipe/guide/missing.webp",
      "issues": "recipe/guide/node-warning.png",
      "reconnect": "recipe/guide/reconnect.png"
    },
    "switchLabel": {
      "zh": "换参考图",
      "en": "Swap"
    },
    "installGroup": {
      "zh": "还没有 ComfyUI",
      "en": "I don’t have ComfyUI yet"
    },
    "runTitle": {
      "zh": "生成视频",
      "en": "Generate the video"
    }
  },
  "cats": {
    "zh": "https://www.bilibili.com/video/BV1YKhb6SEqt/",
    "en": "https://www.youtube.com/watch?v=jBM7JPZhyqQ"
  },
  "channels": {
    "zh": "https://space.bilibili.com/449342345/upload/video",
    "en": "https://www.youtube.com/@SweetValberry/videos"
  },
  "heroMedia": {
    "zh": "h3-cats-zh.mp4",
    "en": "h3-cats-en.mp4"
  },
  "gallery": {
    "zh": "https://miemieeeee.github.io/#showcase",
    "en": "https://miemieeeee.github.io/#showcase"
  },
  "repo": "https://github.com/MieMieeeee/",
  "resources": "https://miemieeeee.github.io/resources.html",
  "worksPage": {
    "id": "works",
    "title": {
      "zh": "我的作品",
      "en": "My work"
    },
    "desc": {
      "zh": "点开任意作品，下载工作流和素材，跟着步骤复刻。",
      "en": "Open any work for its workflow, inputs and step-by-step guide."
    }
  }
};

// Each family shares setup, dependencies and guidance across its works.
portfolio.scailRecipe.highlights = {
  launcher: [[1.6,34,16.4,3.9,1], [68.4,4.8,6.4,3.3,2]],
  issues: [[91,28,7.5,6.5],[7,38,47,5]],
  manager: [[42, 3, 7.8, 5], [39.9, 25, 20.2, 4.6]]
};
for (const clip of portfolio.scailRecipe.clips) {
  const { hero, drive } = portfolio.scailRecipe;
  clip.files = [
    {label: {zh:"工作流", en:"Workflow"}, locationLabel:{zh:"建议保存至", en:"Suggested folder"}, location:"ComfyUI\\user\\default\\workflows", path:clip.workflow, url:clip.workflowUrl, filename:clip.pageId + ".json"},
    {location:"ComfyUI\\input", label:hero.reference, preview:clip.reference, path:clip.download, url:clip.downloadUrl, filename:clip.referenceName},
    {location:"ComfyUI\\input", label:hero.driving, preview:drive.poster, path:drive.video, url:drive.downloadUrl, filename:drive.name}
  ];
}
portfolio.recipeSets = [portfolio.scailRecipe];

// Newest first. The first episode in each language also supplies the home preview.
const tutorialEditions = {
  "zh": [
    {
      "id": "BV1VJUUzeEUK",
      "shortTitle": "Tela V4 · 角色复用与换角",
      "published": 1798016400,
      "title": "ComfyUI Tela 海量更新：RefMod、潜空间数据存储、Plato Key小编码器、Viggle ReMake换角色、RelayVSR 等多款视频放大",
      "url": "https://www.bilibili.com/video/BV1VJUUzeEUK/",
      "cover": "tutorials/BV1VJUUzeEUK.webp",
      "demo": "demos/tela-refmod",
      "caption": "ComfyUI Tela · 用 RefMod 复用角色",
      "topics": [
        "tools",
        "video"
      ]
    },
    {
      "id": "BV16wUAzEEkV",
      "shortTitle": "Tela V3 · 原生放大与视频续接",
      "published": 1797306318,
      "title": "ComfyUI Tela 插件大升级：原生放大、视频续接、模型常驻，支持 H3 Image 图像",
      "url": "https://www.bilibili.com/video/BV16wUAzEEkV/",
      "cover": "tutorials/BV16wUAzEEkV.webp",
      "topics": [
        "tools",
        "video"
      ]
    },
    {
      "id": "BV1tJCFzrEoU",
      "shortTitle": "Tela V2 · 多音频参考与实时预览",
      "published": 1796731592,
      "title": "我更新了ComfyUI Tela插件，适配最新版本，支持多音频参考、实时预览、灵活显存预算设置",
      "url": "https://www.bilibili.com/video/BV1tJCFzrEoU/",
      "cover": "tutorials/BV1tJCFzrEoU.webp",
      "topics": [
        "tools",
        "video"
      ]
    },
    {
      "id": "BV1CDCgzcEHv",
      "shortTitle": "Tela · 低显存运行 MiniMax H3",
      "published": 1796560690,
      "title": "我把 Tela 接进 ComfyUI 跑 MiniMax H3，速度更快，显存门槛大幅降低，6G 也可以试试",
      "url": "https://www.bilibili.com/video/BV1CDCgzcEHv/",
      "cover": "tutorials/BV1CDCgzcEHv.webp",
      "topics": [
        "tools",
        "video"
      ]
    },
    {
      "id": "BV1vZknzGELc",
      "shortTitle": "OpenJutsu · 多人视频换角",
      "published": 1796365800,
      "title": "OpenJutsu：基于 MiniMax H3 复杂工作流的开源视频换角色服务，带后处理，多人也能换｜附整合包",
      "url": "https://www.bilibili.com/video/BV1vZknzGELc/",
      "cover": "tutorials/BV1vZknzGELc.webp",
      "topics": [
        "video",
        "practice",
        "tools"
      ]
    },
    {
      "id": "BV1xty6zHEtA",
      "shortTitle": "MiniMax H3 Image 百科",
      "published": 1795598970,
      "title": "MiniMax H3 Image 百科全书：如何不踩坑的生成一张 4K 超清、人像皮肤真实的高质感大图？",
      "url": "https://www.bilibili.com/video/BV1xty6zHEtA",
      "cover": "tutorials/BV1xty6zHEtA.webp",
      "topics": [
        "image"
      ]
    },
    {
      "id": "BV1sDWu6YEY3",
      "shortTitle": "RelayVSR 视频放大横评",
      "published": 1794301500,
      "title": "怎么放大一个视频？新出的 RelayVSR 值得试试吗，对比 RTX VSR、SeedVR2，以及 H3 和 LTX 的二次采样",
      "url": "https://www.bilibili.com/video/BV1sDWu6YEY3",
      "cover": "tutorials/BV1sDWu6YEY3.webp",
      "topics": [
        "video"
      ]
    },
    {
      "id": "BV1AsxD6JEJJ",
      "shortTitle": "Pika 6 步加速实测",
      "published": 1793772900,
      "title": "MiniMax H3 加速方案大横评：推荐 Pika 6 步 或 FastH3 Omni 做一阶段采样，TaoMate 3 步做二阶段放大",
      "url": "https://www.bilibili.com/video/BV1AsxD6JEJJ",
      "cover": "tutorials/BV1AsxD6JEJJ.webp",
      "topics": [
        "video"
      ]
    },
    {
      "id": "BV1ncnZ6nEvZ",
      "shortTitle": "FLUX.3 Klein 百科",
      "published": 1793074500,
      "title": "Flux3 Klein 百科全书：与 Qwen Image 2.1 同赛道的性价比生图和编辑模型，到底应该选谁？",
      "url": "https://www.bilibili.com/video/BV1ncnZ6nEvZ",
      "cover": "tutorials/BV1ncnZ6nEvZ.webp",
      "topics": [
        "image"
      ]
    },
    {
      "id": "BV1s2nu6sEpD",
      "shortTitle": "MiniMax H3 · 角色资产与声线一致性",
      "published": 1792383300,
      "title": "MiniMax H3 从想法到落地视频流程 v2.0：创建数字资产方便一键换角，锁定声线跨场景不出戏",
      "url": "https://www.bilibili.com/video/BV1s2nu6sEpD/",
      "cover": "tutorials/BV1s2nu6sEpD.webp",
      "topics": [
        "video",
        "practice"
      ]
    },
    {
      "id": "BV1shaz6TEQh",
      "shortTitle": "Qwen Image 2.1 百科",
      "published": 1790838310,
      "title": "Qwen Image 2.1 百科全书：同时支持生图和编辑，效果不错，显存需求低，运行速度快，值得一用！",
      "url": "https://www.bilibili.com/video/BV1shaz6TEQh",
      "cover": "tutorials/BV1shaz6TEQh.webp",
      "topics": [
        "image"
      ]
    },
    {
      "id": "BV1YKhb6SEqt",
      "shortTitle": "MiniMax H3 长视频制作",
      "published": 1790154000,
      "title": "MiniMax H3 从想法到落地视频流程 v1.0：一个想法  =>  一行文字  =>  一段完整视频",
      "url": "https://www.bilibili.com/video/BV1YKhb6SEqt/",
      "cover": "tutorials/BV1YKhb6SEqt.webp",
      "topics": [
        "video",
        "practice"
      ]
    },
    {
      "id": "BV1w4tJ6eEW9",
      "shortTitle": "LTX 2.5 生成与实测",
      "published": 1788339741,
      "title": "LTX 2.5 百科全书：四十分钟全面了解模型的优缺点，对比 MiniMax H3 理解视频生成真正需求",
      "url": "https://www.bilibili.com/video/BV1w4tJ6eEW9/",
      "cover": "tutorials/BV1w4tJ6eEW9.webp",
      "topics": [
        "video"
      ]
    },
    {
      "id": "BV19K8F6PEzN",
      "shortTitle": "MiniMax H3 百科全书",
      "published": 1787220000,
      "title": "MiniMax H3 百科全书：强大的模型往往只需要最朴素的标题",
      "url": "https://www.bilibili.com/video/BV19K8F6PEzN/",
      "cover": "tutorials/BV19K8F6PEzN.webp",
      "topics": [
        "video",
        "start"
      ]
    },
    {
      "id": "BV1TFM96HEQR",
      "shortTitle": "ComfyUI V9 整合包安装与使用",
      "published": 1785753300,
      "title": "全新的V9版本自用ComfyUI整合包来啦！有启动器和WebUI工作台，支持龙虾Codex，可选预置模型的完整版或支持老显卡的兼容版。解压即可用，新手入门首选",
      "url": "https://www.bilibili.com/video/BV1TFM96HEQR/",
      "cover": "tutorials/BV1TFM96HEQR.webp",
      "topics": [
        "start",
        "tools"
      ]
    },
    {
      "id": "BV1Y8g161E2D",
      "shortTitle": "Krea-2 百科",
      "published": 1784780100,
      "title": "Krea-2 百科全书：三十分钟了解这个速度快、\"AI味\"淡、生态繁荣的生图模型",
      "url": "https://www.bilibili.com/video/BV1Y8g161E2D/",
      "cover": "tutorials/BV1Y8g161E2D.webp",
      "topics": ["image"]
    },
    {
      "id": "BV1eGM36VEKd",
      "shortTitle": "SCAIL-2 动作迁移",
      "published": 1783504794,
      "title": "SCAIL-2：动作迁移与角色替换的开源天花板，能转绘分钟级的跳舞、打戏和剧情名场面",
      "url": "https://www.bilibili.com/video/BV1eGM36VEKd/",
      "cover": "tutorials/BV1eGM36VEKd.webp",
      "topics": [
        "video",
        "practice"
      ]
    },
    {
      "id": "BV14UdPBaErY",
      "shortTitle": "Agent Skill · 用自然语言运行 ComfyUI",
      "published": 1778157844,
      "title": "让OpenClaw使用本地ComfyUI：只需聊天就能生成图片、视频、语音等，还支持导入自定义工作流",
      "url": "https://www.bilibili.com/video/BV14UdPBaErY/",
      "cover": "tutorials/BV14UdPBaErY.webp",
      "topics": [
        "tools",
        "practice"
      ]
    },
    {
      "id": "BV1QsoLB6EfU",
      "shortTitle": "MieNodes · 一键生成换装舞蹈",
      "published": 1777011869,
      "title": "ComfyUI：使用循环节点一键生成连续换装的跳舞视频",
      "url": "https://www.bilibili.com/video/BV1QsoLB6EfU/",
      "cover": "tutorials/BV1QsoLB6EfU.webp",
      "topics": [
        "video",
        "practice",
        "tools"
      ]
    },
    {
      "id": "BV15Um7B8EXa",
      "shortTitle": "Z-Image-Turbo · 新手生图入门",
      "published": 1766203200,
      "title": "Z-Image-Turbo百科全书：二十分钟了解这个最适合新手入门的生图模型",
      "url": "https://www.bilibili.com/video/BV15Um7B8EXa/",
      "cover": "tutorials/BV15Um7B8EXa.webp",
      "topics": [
        "image",
        "start"
      ]
    },
    {
      "id": "BV14tyYBEErT",
      "shortTitle": "从口播到多人对话短剧",
      "published": 1761821759,
      "title": "在ComfyUI中使用InfiniteTalk+Wan生成对话类视频，单人口播、冷笑话、多人短剧都行，一分钟以上也没问题",
      "url": "https://www.bilibili.com/video/BV14tyYBEErT/",
      "cover": "tutorials/BV14tyYBEErT.webp",
      "topics": [
        "video",
        "practice"
      ]
    }
  ],
  "en": [
    {
      "id": "_NK0Ny_sjD0",
      "shortTitle": "Tela V4 · Reuse and swap characters",
      "published": 1798120009,
      "title": "ComfyUI Tela — RefMod, Saving Latents, Plato Key, Viggle Remake, RelayVSR, SeedVR2, RefVSR",
      "url": "https://www.youtube.com/watch?v=_NK0Ny_sjD0",
      "cover": "tutorials/_NK0Ny_sjD0.webp",
      "demo": "demos/tela-refmod-en",
      "caption": "ComfyUI Tela · Reuse characters with RefMod",
      "topics": [
        "tools",
        "video"
      ]
    },
    {
      "id": "pDAgbCgXZ3w",
      "shortTitle": "Tela V3 · Upscale and extend videos",
      "published": 1797411629,
      "title": "ComfyUI-Mie-Tela: A Big Upgrade with Native Upscaling, Video Continuation, Model Residency",
      "url": "https://www.youtube.com/watch?v=pDAgbCgXZ3w",
      "cover": "tutorials/pDAgbCgXZ3w.webp",
      "topics": [
        "tools",
        "video"
      ]
    },
    {
      "id": "CyyQUMOqUro",
      "shortTitle": "Tela V2 · Audio refs and live preview",
      "published": 1796818282,
      "title": "I Updated the ComfyUI-Mie-Tela: Multiple Audio References, Live Preview, and Flexible VRAM Budget",
      "url": "https://www.youtube.com/watch?v=CyyQUMOqUro",
      "cover": "tutorials/CyyQUMOqUro.webp",
      "topics": [
        "tools",
        "video"
      ]
    },
    {
      "id": "NV93OD3LEsg",
      "shortTitle": "Tela · Run MiniMax H3 on 6 GB of VRAM",
      "published": 1796633897,
      "title": "I Plugged Tela into ComfyUI to Run MiniMax H3: Faster, VRAM Low Enough for a 6 GB Try",
      "url": "https://www.youtube.com/watch?v=NV93OD3LEsg",
      "cover": "tutorials/NV93OD3LEsg.webp",
      "topics": [
        "tools",
        "video"
      ]
    },
    {
      "id": "Y2vetpfCKlA",
      "shortTitle": "OpenJutsu · Swap multiple characters",
      "published": 1796365822,
      "title": "OpenJutsu：基于 MiniMax H3 复杂工作流的开源视频换角色服务，带后处理，多人也能换｜附整合包",
      "url": "https://www.youtube.com/watch?v=Y2vetpfCKlA",
      "cover": "tutorials/Y2vetpfCKlA.webp",
      "topics": [
        "video",
        "practice",
        "tools"
      ]
    },
    {
      "id": "61b_Es9ToqQ",
      "shortTitle": "MiniMax H3 Image guide",
      "published": 1795699053,
      "title": "MiniMax H3 Image: Generate a 4K Ultra-Clear, Lifelike-Skin Image Without Stepping on Any Landmines",
      "url": "https://www.youtube.com/watch?v=61b_Es9ToqQ",
      "cover": "tutorials/61b_Es9ToqQ.webp",
      "topics": [
        "image"
      ]
    },
    {
      "id": "jglJJOo88kc",
      "shortTitle": "RelayVSR video upscaling",
      "published": 1794323848,
      "title": "How to Upscale a Video? Is the RelayVSR Worth Trying? vs RTX VSR, SeedVR2, and Second-Pass Sampling",
      "url": "https://www.youtube.com/watch?v=jglJJOo88kc",
      "cover": "tutorials/jglJJOo88kc.webp",
      "topics": [
        "video"
      ]
    },
    {
      "id": "NgwWu4gIXeo",
      "shortTitle": "Pika 6-step LoRA test",
      "published": 1793784423,
      "title": "MiniMax H3 Speed-Up Showdown: Sampling Down to One-Fifth of the Original Time",
      "url": "https://www.youtube.com/watch?v=NgwWu4gIXeo",
      "cover": "tutorials/NgwWu4gIXeo.webp",
      "topics": [
        "video"
      ]
    },
    {
      "id": "mmKyhpA_3kA",
      "shortTitle": "FLUX.3 Klein guide",
      "published": 1793103436,
      "title": "FLUX3 Image Klein: A Cost-Effective Text-to-Image & Editing Model in the Same Lane as Qwen Image 2.1",
      "url": "https://www.youtube.com/watch?v=mmKyhpA_3kA",
      "cover": "tutorials/mmKyhpA_3kA.webp",
      "topics": [
        "image"
      ]
    },
    {
      "id": "xB5o3l-Arew",
      "shortTitle": "MiniMax H3 · Consistent voices and roles",
      "published": 1792499075,
      "title": "MiniMax H3 From Idea to Shippable Video V2: One-Click Character Swaps with Voice Locking",
      "url": "https://www.youtube.com/watch?v=xB5o3l-Arew",
      "cover": "tutorials/xB5o3l-Arew.webp",
      "topics": [
        "video",
        "practice"
      ]
    },
    {
      "id": "ZJp6h5nKSy0",
      "shortTitle": "Qwen Image 2.1 guide",
      "published": 1791034876,
      "title": "Qwen Image 2.1: Handles Both Generation and Editing, Solid Results, Low VRAM, Fast Sampling",
      "url": "https://www.youtube.com/watch?v=ZJp6h5nKSy0",
      "cover": "tutorials/ZJp6h5nKSy0.webp",
      "topics": [
        "image"
      ]
    },
    {
      "id": "jBM7JPZhyqQ",
      "shortTitle": "Long videos with MiniMax H3",
      "published": 1790606778,
      "title": "(Fixed)MiniMax H3 From Idea to Shippable Video v1: One Idea Becomes a Prompt, Then a Complete Video",
      "url": "https://www.youtube.com/watch?v=jBM7JPZhyqQ",
      "cover": "tutorials/jBM7JPZhyqQ.webp",
      "topics": [
        "video",
        "practice"
      ]
    },
    {
      "id": "f4cBpgGfWd0",
      "shortTitle": "LTX 2.5 · Video generation tests",
      "published": 1788597670,
      "title": "LTX 2.5: deep dive into the model, its strengths and weaknesses, and what video generation needs",
      "url": "https://www.youtube.com/watch?v=f4cBpgGfWd0",
      "cover": "tutorials/f4cBpgGfWd0.webp",
      "topics": [
        "video"
      ]
    },
    {
      "id": "67XyWWkt0Bs",
      "shortTitle": "MiniMax H3 encyclopedia",
      "published": 1787370723,
      "title": "Minimax H3 Encyclopedia: Powerful Models Often Need Only the Plainest Titles",
      "url": "https://www.youtube.com/watch?v=67XyWWkt0Bs",
      "cover": "tutorials/67XyWWkt0Bs.webp",
      "topics": [
        "video",
        "start"
      ]
    },
    {
      "id": "FapN4rPN0kA",
      "shortTitle": "ComfyUI V9 bundle setup",
      "published": 1785753304,
      "title": "全新的V9版本自用ComfyUI整合包来啦！有启动器和WebUI工作台，支持龙虾Codex，可选预置模型的完整版或支持老显卡的兼容版。解压即可用，新手入门首选",
      "url": "https://www.youtube.com/watch?v=FapN4rPN0kA",
      "cover": "tutorials/FapN4rPN0kA.webp",
      "topics": [
        "start",
        "tools"
      ]
    },
    {
      "id": "kLy15YYnunk",
      "shortTitle": "Krea-2 guide",
      "title": "Krea-2 Encyclopedia: 30 Min to Understand This Fast, Subtle, Ecosystem-Rich Image Generation Model",
      "url": "https://www.youtube.com/watch?v=kLy15YYnunk",
      "cover": "tutorials/kLy15YYnunk.webp",
      "topics": ["image"]
    },
    {
      "id": "Ir4pcDIuXWQ",
      "shortTitle": "Motion transfer with SCAIL-2",
      "published": 1783608899,
      "title": "SCAIL-2: motion transfer & character replacement — built for minute-long video re-rendering",
      "url": "https://www.youtube.com/watch?v=Ir4pcDIuXWQ",
      "cover": "tutorials/Ir4pcDIuXWQ.webp",
      "topics": [
        "video",
        "practice"
      ]
    },
    {
      "id": "ZX2JWyPJV98",
      "shortTitle": "Agent Skill · Run ComfyUI with OpenClaw",
      "published": 1778158630,
      "title": "让OpenClaw使用本地ComfyUI：只需聊天就能生成图片、视频、语音等，还支持导入自定义工作流",
      "url": "https://www.youtube.com/watch?v=ZX2JWyPJV98",
      "cover": "tutorials/ZX2JWyPJV98.webp",
      "topics": [
        "tools",
        "practice"
      ]
    },
    {
      "id": "Icq6ZyZ_ivs",
      "shortTitle": "MieNodes · Outfit swaps in dance videos",
      "published": 1777194644,
      "title": "ComfyUI: Generating Continuous Outfit-Swap Dance Videos in One Click with Loop Nodes",
      "url": "https://www.youtube.com/watch?v=Icq6ZyZ_ivs",
      "cover": "tutorials/Icq6ZyZ_ivs.webp",
      "topics": [
        "video",
        "practice",
        "tools"
      ]
    },
    {
      "id": "zOXCJEkK3hc",
      "shortTitle": "Z-Image-Turbo for beginners",
      "published": 1766743573,
      "title": "Z-Image-Turbo Encyclopedia: Understand This Beginner-Friendly Image Generation Model in 20 Minutes",
      "url": "https://www.youtube.com/watch?v=zOXCJEkK3hc",
      "cover": "tutorials/zOXCJEkK3hc.webp",
      "topics": [
        "image",
        "start"
      ]
    },
    {
      "id": "zC8CPZL3W_g",
      "shortTitle": "Lip sync for dialogue scenes",
      "published": 1761831168,
      "title": "利用开源对口型模型创作口播、冷笑话、多人短剧，对比InfiniteTalk、Humo、Ovi、Sonic等",
      "url": "https://www.youtube.com/watch?v=zC8CPZL3W_g",
      "cover": "tutorials/zC8CPZL3W_g.webp",
      "topics": [
        "video",
        "practice"
      ]
    }
  ]
};
