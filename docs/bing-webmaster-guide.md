# Bing Webmaster Tools 配置与运维指南（jichangcn.click）

本文档说明 `https://jichangcn.click/` 上线后在 **Bing Webmaster Tools (BWT)** 中的完整配置、验证、监测与日常运维流程。涉及账号登录与授权的操作需要站长本人在浏览器中手动完成。

---

## 1. 网站添加与所有权验证（需人工操作）

1. 使用你的 Microsoft 账号登录 [Bing Webmaster Tools](https://www.bing.com/webmasters)。
2. 点击 **Add a site**，输入正式域名：`https://jichangcn.click`。
3. 推荐验证方式（任选其一）：
   - **DNS 验证（推荐）：** 在域名 DNS 服务商（如 Cloudflare DNS）添加 Bing 提供的 `CNAME` 或 `TXT` 验证记录（生效快、不修改页面源码）。
   - **XML 文件验证：** 下载 `BingSiteAuth.xml` 放置到仓库根目录（与 `index.html` 同级），运行 `npm run build` 并推送部署后点击验证。
   - **Google Search Console 导入：** 若同一域名已在 GSC 验证，可直接授权关联导入。

---

## 2. 提交 Sitemap

项目已自动生成规范化 Sitemap：
- 索引入口：`https://jichangcn.click/sitemap-index.xml`
- 正式 URL 列表：`https://jichangcn.click/sitemap.xml`（已自动排除 `404.html` 及 `noindex` 页面）
- `robots.txt` 已声明：`Sitemap: https://jichangcn.click/sitemap-index.xml`

**操作步骤（人工）：**
1. 进入 BWT 左侧菜单 **Sitemaps** -> **Submit sitemap**。
2. 填入：`https://jichangcn.click/sitemap-index.xml` 并提交。
3. 观察状态是否为 `Success`，确认发现的 URL 数量与当前正式页面数（187 个可索引页面）一致。

---

## 3. IndexNow 验证与增量提交

### 已部署文件与命令
- Key 文件：`8f4e2a9c7b1d4e6f903a5c8e1b2d7f4a.txt`（位于网站根目录，部署后可通过 `https://jichangcn.click/8f4e2a9c7b1d4e6f903a5c8e1b2d7f4a.txt` 访问）。
- 提交脚本：`scripts/indexnow.mjs`

### 使用方式
1. 网站正式部署上线后，先确认浏览器能打开 `https://jichangcn.click/8f4e2a9c7b1d4e6f903a5c8e1b2d7f4a.txt` 且内容为密钥字符串。
2. 仅提交**新增或变更页面**（严禁每次构建无差别提交全站）：
   ```bash
   npm run indexnow -- --changed --verify-remote
   ```
3. 手动提交单个或多个指定 URL：
   ```bash
   npm run indexnow -- --url https://jichangcn.click/recommend/budget/
   ```
4. 查看提交记录：脚本会将每次 HTTP 响应状态写入 `docs/indexnow-log.jsonl`，并在遇到 `429` 或 `5xx` 时自动指数退避重试。
5. 在 BWT 左侧 **IndexNow** 面板可查看 Bing 实际接收到的提交历史。

> **重要提醒：** IndexNow 返回 HTTP 200 或 202 仅代表“Bing 已成功接收通知”，**并不等同于页面已被收录或获得排名**。

---

## 4. URL Inspection（URL 检查）

上线首批核心落地页后，在 BWT **URL Inspection** 中输入以下高优先级页面进行人工抓取诊断：
- `https://jichangcn.click/`
- `https://jichangcn.click/ranking/overall/`
- `https://jichangcn.click/ranking/value/`
- `https://jichangcn.click/compare/`
- `https://jichangcn.click/recommend/budget/`

检查要点：
- **Canonical URL** 是否正确识别为 `https://jichangcn.click/...`
- **Live URL Test** 返回 HTTP 200，且页面文本、H1、结构化数据（JSON-LD）无渲染异常
- **robots.txt** 未拦截 CSS/JS/图片资源

---

## 5. Search Performance（搜索表现监测）

上线 2–4 周后，在 **Search Performance** 面板重点跟踪以下关键词簇的展示量（Impressions）、点击量（Clicks）与点击率（CTR）：
- 核心词：`机场推荐`、`机场节点`、`性价比机场`、`梯子推荐`
- VPN 词：`vpn`、`vpn机场`、`vpn节点`、`vpn推荐`
- 长尾/教程词：`性价比机场怎么选`、`Clash 分流规则`、`Windows 客户端教程`

若某个页面展示高但 CTR 低，优先结合用户实际搜索意图优化该页的 `<title>` 与 `<meta description>`，不要跨页堆砌同一组主关键词。

---

## 6. Index Coverage & Crawl Issues（索引覆盖率与抓取问题）

定期在 BWT 检查 **Site Explorer**、**Index Coverage** 与 **Crawl Control**：
1. 排查是否存在 `4xx` / `5xx` 抓取错误。
2. 确认 `404.html` 保持 `noindex, follow` 且未被收录。
3. 排查是否有 `Excluded`（已排除）页面，核对是否因内容过薄或重复标题导致。
4. 若发现失效内链，先运行本地 `npm run check:links` 定位并修复后再重新部署。
