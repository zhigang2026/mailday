# MailDay

每天学习 3 个邮件英语新词，覆盖 Gmail 界面、邮件字段、邮件操作、商务表达等场景。

## 功能

- 每天 3 个新词，按学习日依次发放
- 英文发音、音标、例句与中文释义
- 随堂小测与错词重练
- 复习巩固、全部词库、我的收藏
- 学习进度、连续打卡和朗读语速设置
- 纯前端实现，无需后端或数据库

## 本地运行

直接用浏览器打开 `index.html` 即可。

也可以在项目目录启动一个本地静态服务器：

```bash
python -m http.server 8000
```

然后访问：

```text
http://localhost:8000
```

## 在线访问

```text
https://zhigang2026.github.io/mailday/
```

## 技术说明

- HTML
- CSS
- 原生 JavaScript
- 无第三方依赖

学习进度和收藏保存在当前浏览器的 `localStorage` 中，不会跨浏览器或设备同步；清除网站数据后会重置。

## 部署

项目使用 GitHub Pages 部署，发布源为 `main` 分支根目录。
