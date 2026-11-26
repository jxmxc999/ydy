# 静态网址引导页

参考提供的图片制作，包含主网址、四条备用入口和收藏提示，适配电脑和手机。纯 HTML / CSS / JavaScript，无需安装依赖或构建。

## 修改内容

编辑 `index.html`：

- 修改 `<title>`、描述和 `<h1>` 中的网站名称。
- 修改 `.primary-address` 的显示文字及 `href`，设置主网址。
- 修改四个 `.route` 的 `href` 和 `.route-address` 中的网址。显示文字和跳转链接要同时修改。
- 修改底部 `.notice` 的提示内容。

参考图中的域名已作为初始内容填入，请在发布前替换或确认它们属于你需要引导的网站。绿色“访问”是跳转按钮，不代表网站已通过可用性检测。所有网站链接均在新标签页打开。

编辑 `style.css` 的 `--blue` 可以修改主题色。`script.js` 负责显示适用于电脑或手机的收藏提示，浏览器要求用户自己操作添加收藏。

## 本地预览

直接用浏览器打开 `index.html` 即可使用，禁用 JavaScript 时仍可访问所有线路。

如果安装了 Python，也可以在本目录运行 `python -m http.server 8080`，访问 `http://localhost:8080`。

## 部署到 GitHub Pages

1. 在 GitHub 创建一个公开仓库。若要使用 `https://用户名.github.io/`，将仓库命名为 `用户名.github.io`；其他仓库名对应 `https://用户名.github.io/仓库名/`。
2. 将本目录的 `index.html`、`style.css`、`script.js` 和 `.nojekyll` 上传到仓库根目录并提交到 `main` 分支。网页文件应直接位于根目录，不要额外嵌套文件夹。
3. 打开仓库 **Settings → Pages**。
4. 在 **Build and deployment → Source** 中选择 **Deploy from a branch**。
5. 选择 **main** 分支和 **/ (root)** 目录，点击 **Save**。
6. 等待 Pages 部署完成，使用该页面给出的链接访问。

所有资源均使用相对路径，同时兼容个人站点和项目站点。无需自定义域名、后端服务或付费托管。
