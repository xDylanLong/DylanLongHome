export type Language = "en" | "zh";
export type Localized = { en: string; zh: string };

export const siteUrl = "https://www.whoisdylanlong.com";
export const dylanAvatar = { src: "/dylan-ip/avatar.webp", width: 512, height: 512 };
export const homeHeroImage = { src: "/dylan-ip/workbench-cover.webp", width: 1122, height: 1402 };

type ProjectDetails = { id: string; title: string; description: Localized; tone: "blue" | "orange" | "paper" | "ink" };
export type Project = ProjectDetails & (
  | { href: string; image: string }
  | { href?: never; image?: never }
);

export const socialLinks = [
  { key: "github", label: "GitHub", href: "https://github.com/xDylanLong", icon: "/social/github.svg" },
  { key: "x", label: "X", href: "https://x.com/xDylanLong", icon: "/social/x.svg" },
] as const;

export const coreAgents = [
  { id: "seo-super-agent", title: "SEO Super Agent", description: { en: "A 24/7 autonomous AI agent that audits websites, researches keywords, and runs authorized SEO improvements.", zh: "24 小时自主运行的 AI Agent，检查网站、研究关键词并执行已授权的 SEO 优化。" }, tone: "blue" },
  { id: "geo-super-agent", title: "GEO Super Agent", description: { en: "A 24/7 autonomous AI agent that tracks mentions and citations in AI search, then tests ways to improve them.", zh: "24 小时自主运行的 AI Agent，追踪 AI 搜索中的品牌提及和引用，并复测改进效果。" }, tone: "orange" },
] satisfies Project[];

export const videoProjects = [
  { id: "launchry", title: "Launchry", description: { en: "Make editable product launch and demo videos with your AI agent.", zh: "用 AI Agent 制作可编辑的产品发布视频和功能演示。" }, href: "https://launchry.dev/", image: "/project-media/launchry-logo.svg", tone: "paper" },
  { id: "loretry", title: "Loretry", description: { en: "Turn articles, notes, or scripts into animated explainer videos.", zh: "把文章、笔记或脚本做成动画讲解视频。" }, href: "https://loretry.dev/", image: "/project-media/loretry-logo.svg", tone: "blue" },
  { id: "scenry", title: "Scenry", description: { en: "Edit social videos from recordings and narration with your AI agent.", zh: "用 AI Agent 把录屏和旁白剪成社媒视频。" }, href: "https://scenry.dev/", image: "/project-media/scenry-logo.svg", tone: "orange" },
] satisfies Project[];

export const otherProjects: Project[] = [
  { id: "safeclaw-top", title: "SafeClaw", description: { en: "AI teammates that find leads, create content, and follow up.", zh: "让 AI 员工找线索、做内容、跟进客户。" }, href: "https://www.safeclaw.top/", image: "/project-media/safeclaw-dashboard.webp", tone: "blue" },
  { id: "dsh-snapmarketing", title: "dsh-SnapMarketing", description: { en: "Marketing plugins for DeepSeek Harness.", zh: "给 DeepSeek Harness 用的营销插件库。" }, href: "https://www.dsh-snapmarketing.com/", image: "/project-media/snapmarketing-product.webp", tone: "ink" },
  { id: "dsh-northstar", title: "dsh-northstar", description: { en: "Check whether an agent’s next action serves its goal.", zh: "检查 Agent 的下一步是否符合当前目标。" }, href: "https://github.com/xDylanLong/dsh-northstar", image: "/project-media/northstar-score.webp", tone: "paper" },
  { id: "x-pilot", title: "x-pilot", description: { en: "Find conversations worth joining on X and draft replies.", zh: "在 X 找到值得参与的讨论，生成回复草稿。" }, href: "https://landing.x-pilot.social/", image: "/project-media/x-pilot-logo.webp", tone: "blue" },
  { id: "snapseeker", title: "SnapSeeker", description: { en: "Research competitors and turn an idea into an MVP brief.", zh: "调研竞品，把想法整理成 MVP 需求简报。" }, href: "https://seeker.x-pilot.social/", image: "/project-media/snapseeker-home.webp", tone: "ink" },
  { id: "producthot", title: "ProductHot", description: { en: "Find product ideas across launch sites and developer communities.", zh: "从产品发布站和开发者社区发现产品机会。" }, href: "https://www.producthot.top/", image: "/project-media/producthot-logo.svg", tone: "paper" },
  { id: "prompttweets", title: "PromptTweets", description: { en: "Browse AI image prompts shared on X.", zh: "浏览 X 上分享的 AI 绘图提示词。" }, href: "https://prompt-tweets.x-pilot.social/", image: "/project-media/prompt-tweets-logo.webp", tone: "orange" },
  { id: "xiao-gecko", title: "Xiao Gecko Illustrations", description: { en: "Turn abstract ideas into illustrated scenes.", zh: "把抽象概念画成具体场景。" }, href: "https://github.com/xDylanLong/xiao-gecko-illustrations", image: "/project-media/xiao-gecko-logo.webp", tone: "orange" },
  { id: "dylan-video-to-srt", title: "Dylan Video to SRT", description: { en: "Transcribe Douyin videos locally into Chinese subtitles.", zh: "在本地把抖音视频转成中文字幕。" }, href: "https://github.com/xDylanLong/dylan-video-to-srt", image: "/project-media/dylan-video-to-srt-cover.webp", tone: "orange" },
  { id: "dylan-content-review", title: "Dylan Content Review", description: { en: "Review topics, titles, and scripts before publishing.", zh: "发布前检查选题、标题和脚本。" }, href: "https://github.com/xDylanLong/dylan-content-review", image: "/project-media/dylan-content-review-cover.webp", tone: "blue" },
  { id: "dylan-content-creation", title: "Dylan Content Creation", description: { en: "Turn technical ideas into clear articles and scripts.", zh: "把技术想法写成易读的文章和口播。" }, href: "https://github.com/xDylanLong/dylan-content-creation", image: "/project-media/dylan-content-creation-cover.webp", tone: "paper" },
  { id: "dylan-cover-generator", title: "Dylan Cover Generator", description: { en: "Make vertical covers for social posts.", zh: "制作社媒竖版封面。" }, href: "https://github.com/xDylanLong/dylan-cover-generator", image: "/project-media/dylan-cover-generator-cover.webp", tone: "orange" },
  { id: "dylan-image-cleaner", title: "Dylan Image Cleaner", description: { en: "Remove metadata from local images and videos.", zh: "清理本地图片和视频的元数据。" }, href: "https://github.com/xDylanLong/dylan-image-cleaner", image: "/project-media/dylan-image-cleaner-cover.webp", tone: "ink" },
  { id: "dylan-auto-publish", title: "Dylan Auto Publish", description: { en: "Automate repeatable steps in social publishing.", zh: "自动执行重复的社媒发布步骤。" }, href: "https://github.com/xDylanLong/dylan-auto-publish", image: "/project-media/dylan-auto-publish-cover.webp", tone: "blue" },
  { id: "dylan-countdown", title: "Dylan Countdown Video", description: { en: "Create countdown and focus videos.", zh: "制作倒计时和专注视频。" }, href: "https://github.com/xDylanLong/dylan-countdown-video", image: "/project-media/dylan-countdown-cover.webp", tone: "paper" },
  { id: "xiaomi-band", title: "Xiaomi Band Codex Notify", description: { en: "Send computer task notifications to a Xiaomi Band.", zh: "把电脑任务通知发到小米手环。" }, href: "https://github.com/xDylanLong/xiaomi-band-codex-notify", image: "/project-media/xiaomi-band-cover.webp", tone: "orange" },
];

export const siteCopy = {
  en: {
    nav: { home: "Home", projects: "Projects", contact: "Contact", navigation: "Primary navigation", skip: "Skip to content", language: "中文", switchLanguage: "切换到中文" },
    audio: { label: "Ocean ambience", error: "Audio could not play. Please try again." },
    home: {
      eyebrow: "Founder of SnapSnap",
      title: "I build AI products for real work.",
      intro: "I build tools for video, search, and everyday workflows.",
      viewWork: "Explore projects",
      socialLabel: "Find Dylan online",
      heroAlt: "Dylan arranging colorful prototype pieces at a workbench by the ocean",
      heroCaption: "From a real problem to a prototype people can try.",
      storyLabel: "About Dylan and SnapSnap",
      personalTitle: "7 years in AI",
      personalDescription: "My work spans hardware, software, and product. I build AI products from scratch and test them with users.",
      personalImageAlt: "Dylan pinning a prototype card to a board",
      hardwareImageAlt: "Dylan adjusting a camera prototype",
      creatorImageAlt: "Dylan recording a tutorial",
      experienceStats: [{ value: "7y", label: "AI" }, { value: "2y", label: "Hardware" }, { value: "5y", label: "Software" }, { value: "2y", label: "Product" }],
      roleLabel: "Dylan’s experience",
      roles: ["Frontend lead", "Product manager", "AI founder"],
      companyDescription: "We started with an AI camera, then explored research, social media automation, and customer acquisition.",
      companyPath: ["AI camera", "Market research", "Social media automation", "Customer acquisition"],
      companyImageAlt: "Dylan and the SnapSnap team reviewing a prototype",
      experimentImageAlt: "Dylan fitting a colorful part onto a small wheeled prototype",
      featuredTitle: "Selected projects",
      allProjects: "All projects",
      sceneTitle: "Build in public",
      sceneDescription: "I share how I build and test ideas on GitHub and X.",
      sceneAlt: "Dylan setting a colorful paper boat onto the sea",
    },
    projects: { title: "Projects", agents: "Autonomous AI agents", agentContact: "Interested in these agents? Email", video: "Video tools", products: "Other products", repos: "Open source", sections: "Project sections" },
    contact: { title: "Get in touch", emailLabel: "Email Dylan", socialTitle: "Online", copyEmail: "Copy email", copied: "Email copied.", copyError: "Couldn’t copy. You can select the email address or open it in your mail app." },
  },
  zh: {
    nav: { home: "首页", projects: "项目", contact: "联系", navigation: "主导航", skip: "跳到正文", language: "EN", switchLanguage: "Switch to English" },
    audio: { label: "海浪环境音", error: "音频未能播放，请重试。" },
    home: {
      eyebrow: "SnapSnap 创始人",
      title: "我做能用在真实工作里的 AI 产品。",
      intro: "目前在做视频制作、搜索优化和日常工作流工具。",
      viewWork: "看项目",
      socialLabel: "在社交平台找到 Dylan",
      heroAlt: "Dylan 在海边工作台上组装彩色原型",
      heroCaption: "从真实问题出发，做一版让人上手试的原型。",
      storyLabel: "关于 Dylan 和 SnapSnap",
      personalTitle: "7 年 AI 经验",
      personalDescription: "做过硬件、软件和产品，从零做过 AI 产品，也在国内外市场验证过。",
      personalImageAlt: "Dylan 把原型卡片钉到展板上",
      hardwareImageAlt: "Dylan 调试相机原型",
      creatorImageAlt: "Dylan 录制教程",
      experienceStats: [{ value: "7 年", label: "AI" }, { value: "2 年", label: "硬件" }, { value: "5 年", label: "软件" }, { value: "2 年", label: "产品" }],
      roleLabel: "Dylan 的工作经历",
      roles: ["前端负责人", "产品经理", "AI 公司创始人"],
      companyDescription: "我们从一台 AI 相机做起，后来尝试了市场调研、社媒自动化和自动获客。",
      companyPath: ["AI 相机", "市场调研", "社媒自动化", "自动获客"],
      companyImageAlt: "Dylan 和 SnapSnap 团队一起讨论原型",
      experimentImageAlt: "Dylan 给带轮子的原型装上彩色零件",
      featuredTitle: "核心项目",
      allProjects: "全部项目",
      sceneTitle: "公开记录做产品的过程",
      sceneDescription: "我在 GitHub 和 X 分享怎么把想法做出来，再交给用户试。",
      sceneAlt: "Dylan 把一艘彩色纸帆船放入海中",
    },
    projects: { title: "项目", agents: "自主运行的 AI Agent", agentContact: "对这两个 Agent 感兴趣？欢迎发邮件到", video: "视频工具", products: "其他产品", repos: "开源项目", sections: "项目分类" },
    contact: { title: "联系我", emailLabel: "给 Dylan 发邮件", socialTitle: "社交账号", copyEmail: "复制邮箱", copied: "已复制邮箱。", copyError: "复制失败。可以选中地址手动复制，或点开邮件应用。" },
  },
} as const;
