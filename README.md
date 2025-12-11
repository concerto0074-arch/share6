# 共享储物柜前端 Demo

纯前端展示项目（B/S 架构，无真实后端）：

## 文件结构
- `index.html` 登录页（随便输入即可进入，含“扫码登录”按钮）
- `dashboard.html` 后台主页（数据卡片、用户租借记录、故障报修、地图示意）
- `fridge-list.html` 储物柜管理（列表、行 hover、详情弹窗）
- `fakeData.js` 全部假数据（指标、储物柜、租借、报修、详情）
- `assets/` 占位素材（LOGO、地图示意 SVG）

## 运行
直接双击各 HTML 文件或在任意静态服务器下访问即可（不依赖打包工具）。

## 技术栈
- Bootstrap 5 + Font Awesome（CDN）
- 无框架：原生 HTML/CSS/JavaScript

## 交互
- 登录表单与扫码按钮点击时显示“加载中...”动画，随后跳转主页
- 表格行 hover 变灰
- 储物柜详情以 Bootstrap Modal 展示
