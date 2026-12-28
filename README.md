# Blog · 用 GitHub Discussions 写博客

[English guide](README.en.md) · [换站与部署](docs/setup.md) · [授权与来源](THIRD_PARTY.md)

这是 Binwen Wu 的旧博客 [binwenwu/blog](https://github.com/binwenwu/blog)。你可以在 GitHub 写 Discussion，用 Next.js 14 的 App Router 和 React Server Components 把文章、标签、简介和置顶项目导出为静态网页。访问者通过 giscus 在原讨论下评论。当前个人主域为 `cd404.com`，源码仍含计划停用的 `tankenqi.cn`，请自行配置站点地址。

**授权范围有限。** 本项目基于 ZHANGYU 的 [zhangyu1818/blog](https://github.com/zhangyu1818/blog/tree/6f222f1b193583c9a866c142513fd4036f4bc7ab)。尚未查到覆盖这份上游代码的许可。仅 Binwen Wu 有权授权的独立原创程序贡献和技术文档适用 MIT，见 [LICENSE](LICENSE)。整站再发布、商用和素材复用仍须分别确认授权。以下是有权使用本项目时的配置说明。

## 界面预览

截图来自[旧博客归档站](https://blog.cd404.com/)，展示的是本站的内容和配置。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/home-dark.png">
  <img src="docs/screenshots/home-light.png" width="100%" alt="博客首页的个人简介、置顶项目便签和技能卡片">
</picture>

<details>
<summary>查看桌面端文章页和手机端文章列表</summary>

<p align="center">
  <a href="docs/screenshots/article.png"><img src="docs/screenshots/article.png" width="75%" alt="深色模式下的 Go Context 文章，正文旁有章节目录，代码带语法高亮"></a>
  <a href="docs/screenshots/mobile-posts.png"><img src="docs/screenshots/mobile-posts.png" width="23%" alt="手机上的单列文章列表，包含标题、标签和摘要"></a>
</p>

</details>

## 1. 准备可信的内容源

正文和简介会在开发机或构建机上经 `rsc-mdx` 调用 [MDX evaluate](https://mdxjs.com/packages/mdx/)，能执行 JavaScript。**不要直接连接任何人都能发主题的仓库。** 程序会搜索全部分类，无作者白名单、草稿或审核开关。

1. 使用个人 GitHub 账号名下的公开仓库。在 Settings → General → Features [启用 Discussions](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/enabling-or-disabling-github-discussions-for-a-repository)。内容仓库可与代码仓库分开。首页用 `user(login:)` 读取置顶项目，不适用于组织账号。
2. 先检查已有主题和写入权限。建议用专门的内容仓库，把**所有**可发主题的分类设为仅可信维护者可发起的 [Announcement 类型](https://docs.github.com/en/discussions/managing-discussions-for-your-community/managing-categories-for-discussions)，再检查管理员、维护者和能编辑正文的人员名单。只新建一个公告分类仍会读到其他分类。无法控制输入时不要运行或自动构建。
3. 至少保留一个仓库标签，如 `notes`。在 Discussions → [New discussion](https://docs.github.com/en/discussions/quickstart) 发一篇可公开的测试文章，选分类、填标题和正文、加上标签。等 GitHub 搜索能找到它再构建。欢迎帖也可能出现在文章中。
4. 可用 `中文`、`English` 等分类组织文章。应用不按语言筛选或自动翻译，标签才生成 `/tags/notes` 这样的页面。标签优先用简单英文短名，含空格、斜杠、`#` 或非 ASCII 的名称需实测链接和编码。

## 2. 安装并配置

先取得包含本版 README、[.env.example](.env.example) 和 [docs/setup.md](docs/setup.md) 的源码。远端默认分支可能还没有这些文件。下载对应版本的源码压缩包并解压，或用 Git 检出该版本。进入含 `package.json` 的根目录后再执行下面的命令。

以下为 macOS/Linux shell 命令。实测 Node.js 22.24.0、npm 10.9.4 和 [package-lock.json](package-lock.json)。需要访问 npm、GitHub GraphQL 和 Google Fonts。保留开发依赖，构建也会用到它们。

```sh
node --version
npm --version
npm ci --no-audit --no-fund
cp -n .env.example .env.local
```

仓库也保留 `pnpm-lock.yaml`，其中 `@discublog/api` 为 `0.0.0-test.11`，npm 锁定的是 `1.0.0`。本指南只验证 npm。请勿混装或用 `npm install` 重算锁文件，尤其是声明为 `latest` 的包。

打开刚从[配置示例](.env.example)复制的根目录文件 `.env.local`。只填等号右侧，不要提交这个文件。

| 变量 | 用途 |
| --- | --- |
| `REPO_OWNER` | 必填，内容仓库所有者的 GitHub 用户名，不含 `@`。 |
| `REPO_NAME` | 必填，仅仓库名，不带所有者、网址或 `.git`。 |
| `GITHUB_TOKEN` | 必填，服务端查询用的[细粒度个人访问令牌](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens)。设置有效期。对于上述公开数据，先用 Public repositories 的只读访问，无需写入或管理权限。[GitHub GraphQL 的授权说明](https://docs.github.com/en/graphql/guides/forming-calls-with-graphql) |
| `OPENAI_API_KEY` | 可选。留空并确保启动 shell 也未设置它，避免开发时外发正文、产生费用和改写摘要。 |

**打开页面前先核对摘要，再选择评论方式。** 换了内容仓库，请在自己的副本中备份后把 [summary.json](summary.json) 设为 `{}`，或只保留你审核过的编号与摘要。同号会直接复用旧摘要。

- **使用自己的评论仓库**时保留文章详情页代码。按[评论设置](docs/setup.md#comments)为同一个内容仓库安装 giscus，并在 [giscus 组件](src/components/giscus/index.tsx)中替换上游的 `repoId`。仅改环境变量不会更新它。
- **禁用评论**时只编辑 `src/app/(article)/posts/[id]/page.tsx`。删除 `GiscusScript` 导入和整行 `<GiscusScript … />`，删除 `import { repoName, repoOwner } from '~/blog-config'` 整行及其后的空行，再将正文页的解构改为 `const { title, body, bodyText, labels, createdAt } = discussion!`。保留 `generateStaticParams` 中的 `node.number`，文章链接仍依赖它。

仓库名和评论配置对访客可见。密钥只用于可信服务端，勿加 `NEXT_PUBLIC_` 前缀，勿放进源码、截图、日志、公开预览或来自不可信分支的构建。[Next.js 环境变量规则](https://nextjs.org/docs/14/app/building-your-application/configuring/environment-variables)中 shell 变量优先于本地文件。改完需重启开发服务器。

## 3. 本地开发、检查与静态预览

```sh
npm run dev -- --hostname 127.0.0.1
```

打开 [本地首页](http://127.0.0.1:3000/)，检查文章列表、详情、标签、配图及主题和字体切换。按 Ctrl+C 停止，再运行下列命令，避免开发与构建共用 `.next/`。

```sh
npm run lint
npx --no-install tsc --noEmit --incremental false
npm run build
npx --yes serve@14.2.4 out -l tcp://127.0.0.1:4173
```

打开 [静态列表](http://127.0.0.1:4173/posts/all)，点进文章并刷新。首次预览由 npx 下载指定版本的静态服务器。只托管 `out/`，保留 `_next/`、页面数据和许可文件。[next.config.mjs](next.config.mjs) 已设置 `output: 'export'` 和未优化图片，`npm run start` 对应的 `next start` 不适用。可选的 `npm run analyze` 会在 POSIX 环境设置 `ANALYZE=true` 并再构建一次。

## 4. 更新文章

编辑原 Discussion 可保留 `/posts/<number>` 和原评论。例如编号 59 对应 `/posts/59`。重建主题或换仓库不会迁移编号和评论。检查摘要后，在干净构建环境重新执行 `npm run build`，再替换静态文件。此仓库没有监听 Discussions 的发布工作流。评论独立加载。

| 路径 | 数据流与边界 |
| --- | --- |
| [src/service](src/service) | Octokit 和 [@discublog/api](https://github.com/discublog/api) 查询 GitHub，使用 `unstable_cache`。公开简介取自同一用户的 `blog_profile` 仓库，详见[个人资料](docs/setup.md#profile)。 |
| [src/app](src/app) · [src/components/blocks](src/components/blocks) | 首页取搜索前 5 项，`/posts` 突出首页的文章区，`/posts/all` 是列表。npm 锁定版单次搜索和标签清单各最多 100 项，每篇取前 5 个标签，未翻页或指定按创建时间排序。标签搜索可能列出尚未导出详情的旧帖。 |
| [src/markdown](src/markdown) | 文章详情按编号取正文。[MDX](https://github.com/mdx-js/mdx)、GFM、Shiki 和目录组件渲染正文、代码和标题，页面样式使用 [Tailwind CSS](https://tailwindcss.com/)。远程配图仍使用原 URL。 |
| [src/components/post](src/components/post) · [摘要服务](src/service/summary.ts) | 按编号读取摘要，供卡片和详情描述使用。缺失时仍可构建。可手写，或选择[开发时生成](docs/setup.md#summaries)。 |

发布前请看[替换清单、Vercel 与静态托管、排错](docs/setup.md)和[第三方说明](THIRD_PARTY.md)。[Next.js 14 已停止支持](https://nextjs.org/support-policy)，公开部署前另行评估升级与平台限制。

## 反馈与贡献

普通问题可在 [Issues](https://github.com/binwenwu/blog/issues) 提供版本、命令、脱敏报错和最小复现。提交改动前运行上述检查，说明影响和新增素材来源，保留署名，不夹带密钥、个人内容或无关锁文件变动。安全问题请通过维护者公开资料中可用的私密渠道报告，若仓库启用了私密漏洞报告可优先使用。不要在公开 Issue 或 Discussion 贴凭证或敏感细节，已泄露的令牌应立即撤销并轮换。
