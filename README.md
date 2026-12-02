WmView程序的文档

http://www.wmview.xyz/doc/

使用vitepress开发

中文文档在 `src/`，英文文档在 `en/`（英文页使用英文文件名）。中英文页面通过 `.vitepress/theme/i18n-routes.ts` 中的映射表互相对应，新增或改名页面时要同步维护这张表，否则切换语言会退回对应语言的首页

本地使用`npm run docs:build`构建项目

wsl使用`npm run upload`上传构建的项目
