# 部署与上线指南（GitHub + Cloudflare Pages）

本项目采用纯静态 HTML5 + 原生 CSS + 零依赖原生 JS 架构，支持两种使用场景：
1. **本地直接双击打开：** 仓库内全部链接与静态资源均采用标准相对路径，双击根目录 `index.html`（`file://` 协议）即可完整浏览与跳转、使用站内搜索与横向对比工具。
2. **线上部署（Cloudflare Pages）：** 正式域名 `https://jichangcn.click/`。

---

## 1. 本地构建与验收命令

在本地项目根目录执行：

```bash
# 生成最新 sitemap.xml / sitemap-index.xml 并打包纯静态产物至 dist/
npm run build

# 运行全站 SEO 审计、相对路径与断链检查、数据完整性校验
npm run qa
```

本站点 **无任何外部重型 JS 框架或 `node_modules` 依赖**，Node.js 20+ 可直接秒级执行全部脚本。

---

## 2. Cloudflare Pages 部署配置（需人工在控制台关联）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**。
2. 选择 GitHub 仓库：`tangtang856/jichangcn.click`。
3. 填写构建配置：
   - **Production branch:** `main`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. 点击 **Save and Deploy** 完成首次发布。

---

## 3. 绑定正式域名 `jichangcn.click`

1. 部署成功后，进入该项目 **Custom domains** -> **Set up a custom domain**。
2. 输入 `jichangcn.click`（如需将 `www.jichangcn.click` 301 重定向至主域名，可同时配置 Cloudflare Redirect Rule）。
3. 确认 SSL/TLS 模式为 **Full (strict)** 并开启 **Always Use HTTPS**。
4. 上线后访问以下 URL 验证可用性：
   - `https://jichangcn.click/`
   - `https://jichangcn.click/robots.txt`
   - `https://jichangcn.click/sitemap-index.xml`
   - `https://jichangcn.click/8f4e2a9c7b1d4e6f903a5c8e1b2d7f4a.txt`

---

## 4. 后续数据扩充与维护流程

1. 若实测补充真实机场或 VPN 数据，仅需维护统一数据源 `js/airports-data.js`，并将已核验页面的内容同步更新；严禁将未实测的估算数值写为实测成绩。
2. 每次修改内容后运行：
   ```bash
   npm run build
   npm run qa
   ```
3. 提交并推送至 GitHub `main` 分支触发 Cloudflare Pages 自动部署，部署生效后再执行：
   ```bash
   npm run indexnow -- --changed --verify-remote
   ```
