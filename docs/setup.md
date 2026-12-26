# 换成自己的站点

[中文首页](../README.md) · [English](../README.en.md) · [授权清单](../THIRD_PARTY.md)

先确认源码包含本版 [README](../README.md)、[.env.example](../.env.example) 和本指南。远端默认分支可能缺少这些文件。以下路径均相对仓库根目录。按 README 配置可信内容源，在首次本地预览前选择评论方式、核对摘要。准备分发时，先取得程序和素材授权，再检查输出。

<a id="comments"></a>

## 评论与文章编号

下面两种方式任选一种。项目没有评论开关环境变量。

### 使用自己的仓库并保留评论

保留文章详情页的导入、编号和组件调用。评论与正文共用同一仓库。

1. 在 [giscus 配置页](https://giscus.app/) 填入与你的 `REPO_OWNER/REPO_NAME` 一致的公开仓库。启用 Discussions，将 [giscus GitHub App](https://github.com/apps/giscus) 安装到该仓库，确认检查通过。只授权需要评论的仓库。
2. 选择 **Specific discussion number**，取生成代码中的 `data-repo-id`，写入 `src/components/giscus/index.tsx` 的 `repoId`。不要把示例编号写死。原值对应上游仓库，环境变量不会自动替换它。
3. 保持 `mapping='number'`，让 `term` 取当前编号的字符串形式。详情页 `src/app/(article)/posts/[id]/page.tsx` 从环境配置拼出 `repo`，把 Discussion 的 `number` 传给组件。此模式加载现有主题，不自动建帖，无需配置评论分类 ID。打开自己的文章，核对评论区指向的仓库和编号即可，不必留言。
4. 访客通过 giscus 登录 GitHub 并授权互动。网页能看到仓库、ID 和编号，不能给它构建用的令牌。

### 完全禁用评论

只改 `src/app/(article)/posts/[id]/page.tsx`。无需安装 giscus App，也无需修改依赖或检查规则。

1. 删除 `import { repoName, repoOwner } from '~/blog-config'` 整行及其后的空行。
2. 删除 `import { GiscusScript } from '@/components/giscus'`。保留第三方导入与 `import { Markdown } from '@/markdown'` 之间的一个空行。
3. 在 `Page` 中只从 `discussion!` 的正文解构移除 `number`，改为 `const { title, body, bodyText, labels, createdAt } = discussion!`。
4. 删除 `<Markdown source={body!} />` 下方整行 `<GiscusScript … />`，保留正文。不要全局替换 `number`，`generateStaticParams` 仍需用 `node.number` 生成原编号链接。

按 README 重新运行 Lint、类型检查和构建。打开已有编号的文章并刷新，确认正文和链接仍可用，页面不再加载评论组件。

<a id="profile"></a>

## 个人资料、外观与服务

| 要改的内容 | 文件与操作 |
| --- | --- |
| 个人简介和项目 | `src/service/index.ts` 的 `queryProfileREADME` 读取 `<REPO_OWNER>/blog_profile` 的 `master:README.md`，只放可信、可公开的 MDX。当前 `main` 备用查询的仓库名引号和 `texts` 字段有误。没有可读内容时显示提示，创建 GitHub [同名 Profile 仓库](https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme) 本身不会生效。要用其他仓库或分支，在这里同步调整查询及 `file` 表达式。置顶卡片读取该用户最多 6 个公开可见的置顶仓库，请使用只读公开数据的令牌。 |
| 站名和验证 | `blog-config.ts` 的 `site` 换成自己的 HTTPS 根地址，末尾不加斜杠。它用于站点地图。另改 `src/app/layout.tsx` 的标题模板、描述、关键词、作者、应用名、创建者、发布者、`lang` 和 Google 验证值，未验证则去掉该字段。验证值是公开元数据。 |
| 导航与履历 | 替换 `src/components/header/logo.tsx`、`src/components/header/article/index.tsx` 的字标，`src/app/resume/page.tsx` 的个人信息、项目、联系方式和链接。检查 `src/components/blocks/resume/`、`github.tsx`、`juejin.tsx`。GitHub 链接用 `REPO_OWNER`，掘金链接另行硬编码。 |
| 头像与品牌 | `src/components/blocks/avatar/image.tsx` 导入 `src/images/avatar.webp`，另有未引用的 `avatar.png`。用有权分发的资源替换两者。技能图标在 `src/images/logo/`，同步改 `src/components/blocks/skills/index.tsx` 的导入和数组，检查 GitHub 与掘金内联 SVG。 |
| 浏览器图标 | 更换 `src/app/favicon.ico`、`public/icon/` 全部 PNG、`src/app/layout.tsx` 图标声明及 `public/site.webmanifest` 名称和图标。当前 manifest 的 Android 图标地址遗漏 `/icon/`，请在副本中核对实际路径。 |
| 文章插图 | 现有 URL 不会搬运到本地。将自己的文件放在 `public/images/` 后可写 `![说明](/images/example.webp)`，也可使用稳定、可公开读取且有授权的 HTTPS 地址。检查外链、相对路径和防盗链限制。 |
| 搜索引擎 | `src/app/robots.txt` 当前未限制抓取。核对 `src/app/sitemap.ts` 与 `src/app/static-page.ts`。原实现会生成大写选项卡路径和 `//posts/...`、`//tags/...`，实际选项卡路径为小写。更换域名后仍要逐项比对 `out/sitemap.xml` 与实际路由。 |
| 语言、字体与统计 | 文档语言在 `src/app/layout.tsx`，giscus 语言在评论组件，React Aria 区域在 `src/provider/index.tsx` 和 `next.config.mjs`。默认界面为英文。布局通过 [next/font/google](https://nextjs.org/docs/14/app/building-your-application/optimizing/fonts) 在构建时下载字体并随站点提供。源码未挂载 [Speed Insights](https://vercel.com/docs/speed-insights/quickstart) 组件，依赖包和 Google 验证字段不代表统计已开启。另查托管平台的统计设置和外部脚本。 |

<a id="summaries"></a>

## 摘要与缓存

建议先手写根目录的 `summary.json`。键是当前仓库的主题编号，值是纯文本。没有摘要可用 `{}`。读取或解析失败时，程序按空对象处理。

```json
{
  "59": "替换为自己第 59 号主题的摘要"
}
```

- `src/components/post/index.tsx` 仅在开发模式、现有摘要缺失、卡片有 `bodyText` 且 `OPENAI_API_KEY` 非空时调用 `src/service/summary.ts`。首页和全部列表可能一次触发多篇，标签查询未请求正文，详情页仅读取摘要。
- 如确定可外发内容并接受费用，才在本地设置自己的 [OpenAI API key](https://help.openai.com/en/articles/4936850-where-do-i-find-my-openai-api-key)。当前代码将正文纯文本发给 `gpt-3.5-turbo` 生成英文摘要，模型可用性取决于服务和账号。开发进程会回写受版本控制的文件，可能并发覆盖，刷新后再看。生成前备份，生成后复核差异并清空密钥。生产构建不会补写摘要。
- 修改正文不会使旧摘要失效。更新对应键即可，不必删除整个文件。检查文件不含私人内容，再决定是否随自己的源码分发。
- [Next.js 缓存](https://nextjs.org/docs/14/app/api-reference/functions/unstable_cache)没有在此项目中设置定时失效。停掉开发服务，在本地将旧的 `.next/` 移到空闲备份路径后重新启动或构建。换仓库尤其要清掉旧缓存。在托管平台重新部署时关闭复用旧构建缓存的选项。还应等待 GitHub 搜索索引更新。

## 静态托管与 Vercel

完成[本地构建](../README.md)后，检查 `out/index.html`、`out/posts/all.html`、`out/posts/<编号>.html`、`out/tags/<标签>.html` 及同名 `.txt` 数据。构建机需要令牌，静态服务器不需要。不要发布源码根目录、`.env*`、`.next/` 或构建日志。

- **普通静态托管**按 [Next.js 静态导出指南](https://nextjs.org/docs/14/app/building-your-application/deploying/static-exports) 发布完整 `out/` 到站点根目录。请求 `/posts/59` 应能读到 `/posts/59.html`。保留 `_next/`、许可、图标、路由数据和 `404.html`。避免将所有未知地址重写到首页。项目没有为子路径配置 `basePath`。
- **Vercel** 在有权发布后导入自己的代码仓库，项目根目录选含 `package.json` 的目录。若按纯静态站配置，在[构建设置](https://vercel.com/docs/builds/configure-a-build)选择 Other、[Node.js 22.x](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)，显式指定安装命令 `npm ci --no-audit --no-fund`、构建命令 `npm run build` 和输出目录 `out`，避免双锁文件自动选错工具。为无扩展名路径在自己的根 `vercel.json` 设置 [`{"cleanUrls": true}`](https://vercel.com/docs/project-configuration/vercel-json#cleanurls)。现仓库没有该文件。若已有 Next.js 集成，按其预设核对导出和路由，不要混用两套输出设置。
- 在[环境变量设置](https://vercel.com/docs/environment-variables)添加三个必填变量，仅给受信任的构建环境，省略 OpenAI 密钥。重新构建后检查深链接、图片和评论对应关系，再绑定自己的域名。若平台拒绝不受支持的 Next.js 版本，应先评估升级。未配置 Discussion 发布触发器时，改文、换令牌或调整域名均需主动重新构建并发布。

## 排错与发布前检查

| 现象 | 排查顺序 |
| --- | --- |
| `Please call auth() first`、401、403、GraphQL 空结果 | 检查 owner、仓库名、令牌有效期、权限、可见性及速率限制。公开数据先用细粒度只读令牌。若受策略限制，按报错逐项核对 Discussions 读取、标签读取和简介仓库的 Contents 读取权限，以及公开用户资料的可见性。不要为评论给构建令牌增加写权限，也不要带入不打算公开的私有内容。 |
| 提示缺少 `generateStaticParams()` | 已定义该函数，但 Next.js 14 导出时空数组也可能触发此错误。检查主题已进入搜索结果、至少有一个仓库标签、缓存已刷新。标签存在但没有文章时可显示空列表提示。 |
| 首页简介是占位文字 | 检查 `blog_profile`、分支、文件大小写和权限，注意上面的 `main` 查询问题。 |
| 字体下载失败或 MDX 编译出错 | 检查构建机能访问 `fonts.googleapis.com` 和 `fonts.gstatic.com`。核对可信文章与简介中的 JSX、花括号及代码围栏。 |
| 直达文章 404 或评论不对应 | 先检查 `out/posts/` 是否有该编号，再查搜索条数上限、主机的 `.html` 映射、giscus App 安装位置、`repoId` 和编号。 |

发布前在全新副本重跑检查和构建。抽查首页、列表、详情、空标签、配图、手机图标、404、站点地图及评论链接，搜索旧人名、域名、验证值和第三方地址，确认浏览器文件不含密钥或未授权内容。检查依赖支持状态，随发布物保留必要的版权和许可声明。
