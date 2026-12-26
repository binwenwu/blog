# 授权范围与第三方来源

[中文首页](README.md) · [English guide](README.en.md) · [License scope](LICENSE)

## 源码与文档

感谢 **ZHANGYU** 的 [zhangyu1818/blog](https://github.com/zhangyu1818/blog)（[zhangyu.dev](https://zhangyu.dev/)）。本项目沿用了该博客的页面、组件、数据服务、构建配置、原使用说明和部分静态资源。

- [本仓库初始版本](https://github.com/binwenwu/blog/tree/714d22f183f83b4ad0fb300603c096612789f620) 的 109 个文件与 [上游 next14 于 2024-05-26 的版本](https://github.com/zhangyu1818/blog/tree/6f222f1b193583c9a866c142513fd4036f4bc7ab) 路径和 Git blob 均一致。上游另有一个工作流，本仓库未包含。可对照[上游文件树](https://api.github.com/repos/zhangyu1818/blog/git/trees/6f222f1b193583c9a866c142513fd4036f4bc7ab?recursive=1)及[原 README](https://github.com/zhangyu1818/blog/blob/6f222f1b193583c9a866c142513fd4036f4bc7ab/README.md)。
- **个人 Fork 与定制。** ZHANGYU 在 [Discussion #132](https://github.com/zhangyu1818/blog/discussions/132) 中引导读者查看部署和 Fork 教程。2024 年 5 月 28 日，他在 [PR #134 的回复](https://github.com/zhangyu1818/blog/pull/134#issuecomment-2135337542)中明确欢迎该贡献者在自己的 Fork 里按个人偏好调整样式和功能。
- **整站分发。** 上述交流支持个人定制。对应快照中未找到项目许可文件、适用的版权头或 `package.json` 许可声明，也未从这些公开回复中确认对整套改版的公开再分发、再许可及商用授权。[GitHub 的仓库许可指南](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository)说明了平台上的查看、Fork 权利与开源许可的区别。公开发布整套源码或站点前，请取得覆盖所用版本、改动、分发和预期商用范围的许可，或独立替换相关实现。署名和本页说明不能代替授权。
- [LICENSE](LICENSE) 界定本仓库的授权范围。[MIT 英文全文](LICENSES/MIT.txt)仅适用于 Binwen Wu 有权许可的独立原创程序贡献和技术文档，包括新撰写的配置说明与示例。对这些部分可使用、修改、分发或商用，复制或分发全部或实质部分时须保留版权及许可声明，软件按原样提供。不能因某文件被修改过就将整份文件视作 MIT。若无法分离上游部分，先取得相应许可。参见 [SPDX MIT](https://spdx.org/licenses/MIT.html)。
- npm 的 `private: true` 防止误发布包。`SEE LICENSE IN LICENSE` 指向范围说明。没有适用于整个应用的单一开源许可证。

## 内容与随仓库提供的文件

下表各项不在上述 MIT 授权范围内。引用、复制或转载应另查权利人与使用条件，未确认前请换成有权使用的内容。替换页面引用后仍应检查准备分发的源码里是否保留旧文件。

| 范围 | 来源、状态与替换 |
| --- | --- |
| 文章、评论、个人资料和摘要 | 文章和评论来自对应 GitHub Discussions 的作者，另有 `blog_profile` 的 README、置顶项目资料、履历和站名。仓库包含 `summary.json`，按编号保存摘要，来源和生成方式不能仅凭程序推定。没有统一的 CC 或转载许可。改用自己的内容仓库、个人资料和摘要，检查导出 HTML、页面数据及历史副本。 |
| 文章配图与头像 | 文章中的外链图片由各自来源提供，随网页引用不等于获准复制。仓内 `src/images/avatar.png` 和 `avatar.webp` 是本地后续加入或替换的个人图像，未确认独立分发许可。用自己的头像和授权图片替换，调整 `src/components/blocks/avatar/image.tsx`。 |
| 站点图标 | `src/app/favicon.ico` 与 `public/icon/*.png` 来自上述上游快照，未查到单独图像许可。全套换新并同步 `public/site.webmanifest` 和根布局。 |
| 技能与品牌 | `src/images/logo/` 下 20 个 SVG 中，`golang.svg`、`hadoop.svg`、`linux.svg`、`spark.svg` 为本地后加，另 16 个沿用上游。`src/components/blocks/github.tsx` 和 `juejin.tsx` 还有内联图形。未确认这些具体文件的原作者或再分发许可。核对各品牌图形与商标规则，必要时换成自制图形或文字，同步更新 `skills/index.tsx` 导入和列表。代码许可不授予商标、肖像或背书权。 |

## 字体和依赖

- `src/app/layout.tsx` 使用 Google Fonts 的 [Nunito](https://github.com/google/fonts/blob/main/ofl/nunito/OFL.txt)、[Sorts Mill Goudy](https://github.com/google/fonts/blob/main/ofl/sortsmillgoudy/OFL.txt) 和 [Handlee](https://github.com/google/fonts/blob/main/ofl/handlee/OFL.txt)。源码不含字体二进制，构建会把字体放进 `out/_next/static/media/`。请保留[版权声明与 SIL OFL 1.1 全文](public/licenses/google-fonts.txt)。本次构建的 Handlee 1.001 内嵌 Admix Designs 署名，Google Fonts 的 OFL 文件署名为 Joe Prince、Vissol Ltd.，两份均予保留。字体下载版本可能变化，发布前请按实际文件核对声明，修改字体时注意保留字体名称条款。
- [giscus React 组件](https://github.com/giscus/giscus-component/blob/ad31fa6d684f6f032adbb8f7a0ec33ba3ebe96ed/LICENSE)和 [giscus Web Component](https://github.com/giscus/giscus-component/blob/4249359532f6807f96d5ac4dc43ffe7cc841ef9d/LICENSE) 的锁定版本对应同一份 [MIT 声明](public/licenses/giscus.txt)。评论服务和 GitHub 账号授权另受各自服务条款约束。
- [@discublog/api](https://github.com/discublog/api) 的 npm 包含 MIT 声明，不能据此推断博客模板的许可。`rsc-mdx@0.0.0-beta.1` 的安装包缺少许可文本，其 [gitHead](https://github.com/zhangyu1818/rsc-mdx/tree/c74a9674718af6bf4ee27026c102e2d64998e40a) 之后的[下一次提交](https://github.com/zhangyu1818/rsc-mdx/commit/d24a732172677c020ec2e51da8fba8b36bf0ae2d) 加入了 [MIT 声明](LICENSES/rsc-mdx.txt)，`index.tsx` 内容未变。

## 随静态站分发的代码

[libraries.txt](public/licenses/libraries.txt) 按组件列出署名，相同的许可条款合并展示。核对依据是 [npm 锁文件](package-lock.json)、安装包的 LICENSE、源码头和导出文件。部分组件已打包进另一依赖，实际版本可能与顶层安装版本不同。图标库的许可与图形所代表的品牌权利应分开核对。

| 导出内容 | 来源与声明 |
| --- | --- |
| 动画和物理模拟 | `motion-wave@0.0.5` 经 [from-to.js@0.0.1](https://registry.npmjs.org/from-to.js/0.0.1) 引入 [bezier-easing@2.1.0](https://github.com/gre/bezier-easing/blob/v2.1.0/LICENSE)。前两包均附 2023 ZHANGYU 的 MIT 声明，后者保留 Gaëtan Renaudeau 的 2014 版权及源码头。另按 `p2-es/dist/p2-es.js` 保留向量代码的 BSD 两条款、PolyK 的 MIT 声明和 [Union-Find 来源](https://github.com/juzerali/unionfind)。后者的具体改编版本未标明。 |
| Next.js 浏览器兼容脚本 | 导出的 `polyfills-*.js` 与 `next/dist/build/polyfills/polyfill-nomodule.js` 字节一致。[Next.js 14.2.3 的版本表](https://github.com/vercel/next.js/blob/v14.2.3/packages/next-polyfill-nomodule/package.json)和[入口](https://github.com/vercel/next.js/blob/v14.2.3/packages/next-polyfill-nomodule/src/index.js)对应 [core-js 3.6.5](https://github.com/zloirock/core-js/blob/v3.6.5/LICENSE)、[whatwg-fetch 3.0.0](https://registry.npmjs.org/whatwg-fetch/3.0.0) 和 [object-assign 4.1.1](https://registry.npmjs.org/object-assign/4.1.1)。三者使用 MIT。保留脚本内的 2020 标记，并附 Denis Pushkarev 的完整 2014–2020 署名。 |
| Next.js 模块版兼容代码 | [入口](https://github.com/vercel/next.js/blob/v14.2.3/packages/next-polyfill-module/src/index.js)注明了 developit、TC39 提案和 fromentries 来源。developit 的 [flat 与 flatMap](https://gist.github.com/developit/50364079cf0390a73e745e513fa912d9) 标有 Apache-2.0，另一个 [Promise.finally 原始片段](https://gist.github.com/developit/e96097d9b657f2a2f3e588ffde433437)未见单独许可，已分别列出。 |
| 框架与工具 | `use-sync-external-store@1.2.2` 与安装的 React 18.3.1 共用 Facebook 的 MIT 声明。`lodash.throttle@4.1.1` 与 `lodash.upperfirst@4.3.1` 包内许可相同。Next.js 另含 [React 预编译版本和 webpack](https://github.com/vercel/next.js/blob/v14.2.3/package.json)及 [web-vitals 3.0.0](https://github.com/vercel/next.js/blob/v14.2.3/packages/next/package.json)，分别保留 Meta、JS Foundation 和 Google 声明。React Aria、React Stately、SWC helpers 等共用 Apache 2.0 条款，各自署名单列。 |
| 评论与样式 | `@giscus/react@3.0.0` 的浏览器脚本内含 `lit-html@3.1.2`、`lit-element@4.0.4` 和 `@lit/reactive-element@2.0.4`。已按内嵌版本及原始 BSD 三条款核对，另列锁文件中的 Lit 版本。移除评论后构建仍会复制 `public/licenses/` 中的静态文件。Tailwind CSS 及相关插件按 npm 版本另列。 |

### 如何复核

1. 在可信输入下运行 `npm ci --no-audit --no-fund` 和 `npm run build`。核对 `public/licenses/` 与 `out/licenses/`，检查预览站的 `/licenses/libraries.txt`、`/licenses/giscus.txt` 和 `/licenses/google-fonts.txt` 均返回原文。发布时保留这些文件和脚本内嵌声明。
2. 在同版本的另一份副本运行 `npm run analyze`，查看 `.next/analyze/client.html`，与 `out/_next/static/` 下的实际脚本和样式比对。单独核对 `polyfills-*.js`、预编译包和动态加载的脚本。检查包内 LICENSE、NOTICE、版权头及其指向的原始版本。
3. 这些声明覆盖已核对的构建样本。`tw-styled@1.0.0` 仅按 [npm 元数据](https://registry.npmjs.org/tw-styled/1.0.0) 列出作者和 MIT 标识，安装包未附许可文件。未确认所有内嵌片段的精确修订或所有内容组合的分发范围。更换依赖、字体、内容或构建选项后应重新检查。根目录的 `LICENSE` 和 `LICENSES/` 不会自动导出，若分发物包含受相应许可约束的实质部分，还需随附适用的范围说明与许可文本。
