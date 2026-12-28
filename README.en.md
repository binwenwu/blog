# Blog · Publish from GitHub Discussions

[简体中文](README.md) · [License scope](LICENSE) · [Sources and notices](THIRD_PARTY.md)

[binwenwu/blog](https://github.com/binwenwu/blog) is Binwen Wu’s earlier personal blog. Next.js 14 App Router and React Server Components export a static site styled with Tailwind CSS. Posts come from GitHub Discussions through [@discublog/api](https://github.com/discublog/api) and Octokit. The build renders trusted Markdown and MDX with GFM, syntax highlighting and a table of contents. Readers can switch fonts and themes and comment through giscus.

**Licensing is limited.** This codebase derives from ZHANGYU’s [zhangyu1818/blog](https://github.com/zhangyu1818/blog/tree/6f222f1b193583c9a866c142513fd4036f4bc7ab). No license covering that snapshot was found. Only original program contributions and technical documentation that Binwen Wu can independently license are covered by the [MIT text](LICENSES/MIT.txt). Keep its copyright and permission notices with copies or substantial portions, including commercial use. Obtain permission for upstream code before redistributing the application. Posts, comments, summaries, personal material, images, brands, fonts and third-party packages have separate rights. See [LICENSE](LICENSE) and [THIRD_PARTY.md](THIRD_PARTY.md) before reuse or publication.

## Preview

These screenshots show the content and settings of the [archived blog](https://blog.cd404.com/).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/home-dark.png">
  <img src="docs/screenshots/home-light.png" width="100%" alt="Blog homepage with a short bio, pinned projects on sticky notes, and a skills panel">
</picture>

<details>
<summary>View a desktop article and the mobile post list</summary>

<p align="center">
  <a href="docs/screenshots/article.png"><img src="docs/screenshots/article.png" width="75%" alt="Go Context article in dark mode with a table of contents and syntax-highlighted code"></a>
  <a href="docs/screenshots/mobile-posts.png"><img src="docs/screenshots/mobile-posts.png" width="23%" alt="Single-column mobile post list with titles, tags, and summaries"></a>
</p>

</details>

## Prepare the content source

1. Use a public repository owned by a GitHub **user**. The pinned projects query expects a user account. The code and content repositories can differ. [Enable Discussions](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/enabling-or-disabling-github-discussions-for-a-repository) under Settings → General → Features.
2. **Only build trusted content.** The app uses [MDX evaluate](https://mdxjs.com/packages/mdx/) on post bodies and the bio. This can run JavaScript with access to the build environment. Review existing topics and everyone who can create or edit them. Prefer a dedicated repository with **all** categories set to [announcements](https://docs.github.com/en/discussions/managing-discussions-for-your-community/managing-categories-for-discussions) and trusted maintainers. The app searches every category with no author or draft filter. Avoid builds from open submission sources or untrusted pull requests.
3. Keep at least one repository label such as `notes`. [Create a discussion](https://docs.github.com/en/discussions/quickstart) with a title, public body and that label. Wait for GitHub search to index it. Categories can organize languages, but do not filter or translate posts. Labels generate routes such as `/tags/notes`. Test special characters and spaces before relying on those URLs.

## Install and configure

Start with an authorized copy that includes this guide, [.env.example](.env.example) and [docs/setup.md](docs/setup.md). The remote default branch may lack these files. Download and extract the matching source archive or check out that revision with Git. Run these commands in a POSIX shell from the directory containing `package.json`. The tested versions on macOS were Node.js 22.24.0 and npm 10.9.4.

```sh
node --version
npm --version
npm ci --no-audit --no-fund
cp -n .env.example .env.local
```

Keep devDependencies for the build. This path uses `package-lock.json` with `@discublog/api@1.0.0`. The existing pnpm lock selects `0.0.0-test.11`. Avoid mixing installers or resolving `latest` again. You need npm, GitHub GraphQL and Google Fonts connectivity.

Fill in the local copy of [.env.example](.env.example). Shell variables take precedence. Restart after changes.

| Variable | Value |
| --- | --- |
| `REPO_OWNER` | Required GitHub username without `@`. |
| `REPO_NAME` | Required bare name of your Discussions repository. |
| `GITHUB_TOKEN` | Required server-side [fine-grained PAT](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens) with an expiry. Start with [read access to public repositories](https://docs.github.com/en/graphql/guides/forming-calls-with-graphql). No writes or admin permissions are needed. |
| `OPENAI_API_KEY` | Optional. Leave blank and unset in the shell to prevent paid requests, sending bodies to OpenAI and writing summaries during development. |

Keep secrets out of commits, logs, previews from untrusted branches and `NEXT_PUBLIC_` variables. The repository name and giscus settings are public.

**Before opening a page**, back up [summary.json](summary.json) in your own copy and use `{}` for a new repository to avoid showing unrelated summaries. Choose one comment setup.

- **Enable comments for your repository.** Keep the post detail page intact. Install the [giscus App](https://github.com/apps/giscus) on the public content repository named in your environment. Select **Specific discussion number** at [giscus.app](https://giscus.app/) and replace the upstream `repoId` in [the giscus component](src/components/giscus/index.tsx) with `data-repo-id`. Keep `mapping='number'` and the current number as the dynamic `term`. The page supplies `owner/name`. This mode uses existing discussions without creating threads or requiring a category ID. Readers authorize giscus separately through GitHub.
- **Disable comments.** Edit only `src/app/(article)/posts/[id]/page.tsx`. Remove the `GiscusScript` import and the entire `<GiscusScript … />` line. Delete the full `import { repoName, repoOwner } from '~/blog-config'` line and the blank line after it. Drop only `number` from the body destructuring so it reads `const { title, body, bodyText, labels, createdAt } = discussion!`. Keep `node.number` in `generateStaticParams` for post URLs.

## Run and preview

```sh
npm run dev -- --hostname 127.0.0.1
```

Visit [localhost](http://127.0.0.1:3000/). Stop development with Ctrl+C before building.

```sh
npm run lint
npx --no-install tsc --noEmit --incremental false
npm run build
npx --yes serve@14.2.4 out -l tcp://127.0.0.1:4173
```

Check the [static list](http://127.0.0.1:4173/posts/all), reload a detail page, and verify media and comments. The preview command downloads a pinned server on first use. [next.config.mjs](next.config.mjs) exports to `out/` with image optimization disabled. `npm run start` runs `next start`, which does not serve this export. Optional `npm run analyze` runs another build with bundle analysis.

## Customize and update

- **Data.** [src/service](src/service) reads the first 100 search results and up to 100 labels with no pagination. Each discussion returns up to five labels. The home grid shows the first five results without an explicit date sort. `/posts` highlights the post cards in the grid, `/posts/all` shows the list and `/posts/59` means Discussion 59. A label search can link to an older post missing from the export. An empty search or label set can trigger a misleading `generateStaticParams()` error.
- **Bio.** The optional bio reads `master:README.md` in `REPO_OWNER/blog_profile`. The `main` fallback query in `src/service/index.ts` is malformed. Missing content shows a placeholder. The usual username profile repository alone does not populate this block. Up to six pinned repositories come from the same user.
- **Summaries.** Set a number-to-text map such as `{"59":"My summary"}` for cards and page descriptions. Editing a post does not invalidate it. Only development cards with body text, no cached summary and a configured key can trigger [the summary service](src/service/summary.ts). It sends text to `gpt-3.5-turbo` for English output and writes the tracked JSON file. Model availability varies, multiple cards may trigger charges and concurrent writes can conflict. Review changes before sharing. Production builds only read this file.
- **Identity.** Set `site` in `blog-config.ts`. The personal domain is now `cd404.com`, while the old code still references `tankenqi.cn`. Update metadata, Google verification, language and fonts in `src/app/layout.tsx`, both wordmarks under `src/components/header/`, `src/app/resume/page.tsx` and social links in `src/components/blocks/`. Speed Insights is listed as a dependency but has no mounted component.
- **Media.** Replace `src/images/avatar.webp`, the unused PNG, skill logos and inline GitHub and Juejin SVGs with authorized assets. Check `src/app/favicon.ico`, `public/icon/` and `public/site.webmanifest`. Manifest icon paths currently omit `/icon/`. Post images retain their URLs. Files in `public/images/` are available under `/images/`.
- **Rebuild.** Edit the existing Discussion to retain its URL and comments. Wait for indexing, review summaries and rebuild without stale Next.js caches. Stop dev and move the previous `.next/` aside if necessary. Check `src/app/robots.txt` and `out/sitemap.xml` for old links. `src/app/sitemap.ts` currently emits some double slashes and capitalized tab paths. There is no repository workflow to publish Discussion edits automatically.

## Hosting and feedback

Review permissions, third-party notices and the [unsupported Next.js 14 release](https://nextjs.org/support-policy) before deployment. Publish only the complete [static export](https://nextjs.org/docs/14/app/building-your-application/deploying/static-exports) at the host root. Preserve `_next/`, page data, `licenses/` and 404s. Map extensionless requests to the corresponding HTML files.

For a static [Vercel build](https://vercel.com/docs/builds/configure-a-build), use your repository root, Other preset, Node 22.x, `npm ci --no-audit --no-fund`, `npm run build` and output `out`. Set [cleanUrls](https://vercel.com/docs/project-configuration/vercel-json#cleanurls) in your own `vercel.json`. Scope the three required variables to trusted builds. Omit the OpenAI key. Redeploy after content or environment changes. Check platform version requirements and upgrade separately if necessary.

For bugs, include versions and sanitized reproduction steps in [Issues](https://github.com/binwenwu/blog/issues). Run the checks above before contributing, preserve credits and document new assets. Report security issues privately to the maintainer. Revoke exposed tokens immediately.
