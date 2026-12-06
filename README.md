# 我的个人博客

纯手写 HTML + CSS + JavaScript 的静态博客，无框架、无构建步骤，推送到 `main` 即由 GitHub Pages 自动发布。

**在线访问**：https://fushanguang.github.io/blog/

## 页面

| 页面 | 内容 |
|---|---|
| `index.html` | 首页：个人介绍、资料分享、背景视频 |
| `html-notes.html` | HTML 学习笔记 |
| `css-layout.html` | CSS 布局笔记 |
| `js-practice.html` | JavaScript 练习 |

## 结构

```
blog/
├── index.html        首页
├── html-notes.html   HTML 笔记
├── css-layout.html   CSS 布局笔记
├── js-practice.html  JS 练习
├── style.css         全站样式
├── script.js         交互脚本
└── img/              配图与视频
```

## 本地预览

直接双击 `index.html`，或起一个本地服务：

```bash
python -m http.server 8000
```

## 更新方式

修改页面或新增文章后：

```bash
git add -A
git commit -m "新增文章：xxx"
git push
```

推送后约 30–60 秒，线上站点自动更新。
