import { defineConfig } from "vitepress";

// 把 import.meta.url 得到的 file:// URL 转成本地文件路径。
// 不引入 node:url，避免项目没有安装 @types/node 时编辑器报“找不到模块”的类型错误。
function toFilePath(url: URL): string {
  const path = decodeURIComponent(url.pathname);
  return /^\/[A-Za-z]:\//.test(path) ? path.slice(1) : path;
}

const zhSidebar = [
  {
    text: "简介",
    items: [
      { text: "什么是 WmView", link: "/src/index.md" },
      { text: "界面介绍", link: "/src/程序界面.md" },
      { text: "程序设置", link: "/src/程序设置.md" },
    ],
  },
  {
    text: "功能区",
    items: [
      { text: "文件信息", link: "/src/文件信息.md" },
      { text: "场景管理", link: "/src/场景管理.md" },
      { text: "分子建模", link: "/src/分子建模.md" },
      { text: "运行脚本", link: "/src/运行脚本.md" },
      { text: "插件市场", link: "/src/插件市场.md" },
      { text: "聊天助手", link: "/src/聊天助手.md" },
      {
        text: "波函数分析",
        items: [
          { text: "介绍", link: "/src/波函数分析/介绍.md" },
          {
            text: "原子性质",
            link: "/src/波函数分析/原子性质.md",
          },
          {
            text: "键の性质",
            link: "/src/波函数分析/键の性质.md",
          },
          {
            text: "空间函数",
            link: "/src/波函数分析/空间函数.md",
          },
          {
            text: "表现形式",
            link: "/src/波函数分析/表现形式.md",
          },
        ],
      },
    ],
  },
  { text: "常见错误", link: "/src/常见错误.md" },
  { text: "引用文献", link: "/src/引用文献.md" },
];

const enSidebar = [
  {
    text: "Introduction",
    items: [
      { text: "What is WmView", link: "/en/src/index.md" },
      { text: "Interface", link: "/en/src/interface.md" },
      { text: "Program settings", link: "/en/src/settings.md" },
    ],
  },
  {
    text: "Features",
    items: [
      { text: "File information", link: "/en/src/file-info.md" },
      { text: "Scene management", link: "/en/src/scene.md" },
      { text: "Molecular modeling", link: "/en/src/modeling.md" },
      { text: "Running scripts", link: "/en/src/scripting.md" },
      { text: "Plugin marketplace", link: "/en/src/plugin-market.md" },
      { text: "Chat assistant", link: "/en/src/chat-assistant.md" },
      {
        text: "Wavefunction analysis",
        items: [
          { text: "Introduction", link: "/en/src/wavefunction/index.md" },
          {
            text: "Atomic properties",
            link: "/en/src/wavefunction/atomic-properties.md",
          },
          {
            text: "Bond properties",
            link: "/en/src/wavefunction/bond-properties.md",
          },
          {
            text: "Spatial functions",
            link: "/en/src/wavefunction/spatial-functions.md",
          },
          {
            text: "Visualization",
            link: "/en/src/wavefunction/visualization.md",
          },
        ],
      },
    ],
  },
  { text: "Common errors", link: "/en/src/common-errors.md" },
  { text: "References", link: "/en/src/references.md" },
];

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base: "/doc/",
  title: "WmView",
  description: "WmView 文档",
  srcExclude: ["README.md", "AGENTS.md"],
  head: [["link", { rel: "icon", href: "/docs/favicon.ico" }]],
  locales: {
    root: {
      label: "简体中文",
      lang: "zh-CN",
      description: "WmView 文档",
      themeConfig: {
        nav: [
          { text: "首页", link: "/" },
          { text: "文档", link: "/src/index.md" },
        ],
        sidebar: zhSidebar,
        outline: {
          level: "deep",
          label: "页面导航",
        },
      },
    },
    en: {
      label: "English",
      lang: "en-US",
      description: "WmView documentation",
      themeConfig: {
        nav: [
          { text: "Home", link: "/en/" },
          { text: "Docs", link: "/en/src/index.md" },
        ],
        sidebar: enSidebar,
        outline: {
          level: "deep",
          label: "On this page",
        },
      },
    },
  },
  themeConfig: {
    socialLinks: [
      { icon: "github", link: "https://github.com/qmlCoder" },
    ],
  },
  markdown: {
    math: true,
  },
  vite: {
    plugins: [
      // 中英文文件名不同，浏览器端的 VitePress 语言切换只会替换 locale 前缀，
      // 会得到 404。这里把默认主题的三个语言切换入口（宽屏导航、紧凑菜单、
      // 移动端菜单）换成 .vitepress/theme 下的实现，按页面映射表计算目标地址。
      {
        name: "wmview:locale-switcher",
        enforce: "pre" as const,
        resolveId(source: string, importer?: string) {
          if (!importer) return;
          const from = importer.replace(/\\/g, "/").replace(/\?.*$/, "");
          if (!from.includes("/theme-default/components/")) return;

          if (
            source === "./VPNavBarTranslations.vue" &&
            from.endsWith("/components/VPNavBar.vue")
          ) {
            return toFilePath(
              new URL("./theme/VPNavBarTranslations.vue", import.meta.url),
            );
          }

          if (
            source === "./VPNavScreenTranslations.vue" &&
            from.endsWith("/components/VPNavScreen.vue")
          ) {
            return toFilePath(
              new URL("./theme/VPNavScreenTranslations.vue", import.meta.url),
            );
          }

          if (
            source === "./VPNavBarExtra.vue" &&
            from.endsWith("/components/VPNavBar.vue")
          ) {
            return toFilePath(
              new URL("./theme/VPNavBarExtra.vue", import.meta.url),
            );
          }
        },
      },
    ],
  },
});
