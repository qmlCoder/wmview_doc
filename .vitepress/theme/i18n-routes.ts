// 中英文页面不是同名文件：中文页沿用原中文文件名，英文页用英文文件名。
// VitePress 内置的语言切换只替换 locale 前缀，会导致 404，所以这里维护
// 中英文页面的对应关系，供自定义的语言切换组件使用。
//
// 新增页面时记得同步这里的映射，否则切换语言会退回对应语言的首页。

const zhToEn: Record<string, string> = {
  "index.md": "en/index.md",
  "src/index.md": "en/src/index.md",
  "src/程序界面.md": "en/src/interface.md",
  "src/程序设置.md": "en/src/settings.md",
  "src/文件信息.md": "en/src/file-info.md",
  "src/场景管理.md": "en/src/scene.md",
  "src/分子建模.md": "en/src/modeling.md",
  "src/运行脚本.md": "en/src/scripting.md",
  "src/插件市场.md": "en/src/plugin-market.md",
  "src/聊天助手.md": "en/src/chat-assistant.md",
  "src/波函数分析/介绍.md": "en/src/wavefunction/index.md",
  "src/波函数分析/原子性质.md": "en/src/wavefunction/atomic-properties.md",
  "src/波函数分析/键の性质.md": "en/src/wavefunction/bond-properties.md",
  "src/波函数分析/空间函数.md": "en/src/wavefunction/spatial-functions.md",
  "src/波函数分析/表现形式.md": "en/src/wavefunction/visualization.md",
  "src/波函数分析/方法原理.md": "en/src/wavefunction/methods.md",
  "src/常见错误.md": "en/src/common-errors.md",
  "src/引用文献.md": "en/src/references.md",
};

const enToZh: Record<string, string> = Object.fromEntries(
  Object.entries(zhToEn).map(([zh, en]) => [en, zh]),
);

function toUrl(relativePath: string, cleanUrls: boolean): string {
  let url =
    "/" + relativePath.replace(/\.md$/, "").replace(/(^|\/)index$/, "$1");
  if (!cleanUrls && url !== "/" && !url.endsWith("/")) url += ".html";
  return url;
}

/**
 * 计算切换到目标语言时应该跳转的链接。
 * 找不到对应页面时退回目标语言的首页，避免 404。
 */
export function counterpartLink(
  currentRelativePath: string,
  targetLocaleKey: string,
  targetLocale: { link?: string },
  cleanUrls: boolean,
): string {
  const fallback =
    targetLocale.link ??
    (targetLocaleKey === "root" ? "/" : `/${targetLocaleKey}/`);

  const current = currentRelativePath.replace(/\\/g, "/");
  const fromEn = current.startsWith("en/");
  const toEn = targetLocaleKey !== "root";
  if (fromEn === toEn) return fallback;

  const mapped = fromEn ? enToZh[current] : zhToEn[current];
  return mapped ? toUrl(mapped, cleanUrls) : fallback;
}
